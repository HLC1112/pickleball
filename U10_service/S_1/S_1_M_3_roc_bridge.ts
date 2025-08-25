/*
 * ===================================================================
 * 文件: src/U10_service/S_1/S_1_M_3_roc_bridge.ts
 * BOK编码: APP.L3.ADAPTER.RocBridge#ADP003@v2.2-trace-audio
 * 职责:
 *  - 监听 BLE 事件(连接/断开/通知) 以及 FSM 下发的 CMD
 *  - 统一调用后端 API (/ROC/Init, /Check, /Connect, /Disconnect, /Forget, /EventProcess, /Colors, /UpdateColor)
 *  - 统一处理接口返回中的 playAudio：有就播放、空就不播
 *    抛 EVT 时带回 traceId/traceKey，保证 CMD→API→EVT 可视化为同一条 trace
 * ===================================================================
*/
import { eventBus } from '../../U15_event_bus/event_bus';
import { ColorOption, useBluetoothStore } from '../../U4_stores/Y_3';
import { bleControl } from './S_1_M_1_control';
import { CICDReporter } from '@/U7_utils/cicd_reporter';
import {
  rocCheck, rocConnect, rocDisconnect, rocForget, rocEventProcess, rocUpdateColor, rocGetColors, rocInit
} from '../../U3_api/ROC_api';
import { uploadScore } from '../../U3_api/P_7_api';
import { resolveAudioPaths } from '@/U7_utils/audio_resolver';
import { getCurrentModuleFromPage } from '../../U7_utils/page_context';
import { reportError } from '@/U7_utils/errorReporter';
import type {
  RocConnectRequestDTO, RocDisconnectRequestDTO, RocEventProcessRequestDTO} from '../../U13_dto/ROC_DTO';
import { useP_7_store_3Store } from '../../U4_stores/Y_7';
import { UploadScoreDTO } from '../../U13_dto/P_7_DTO';
import { useUserStore } from '../../U4_stores/Y_1';
// ------- 内部状态 -------
const _notifyEnabledByDevice = new Map<string, boolean>();
const _notifSeqByDevice = new Map<string, number>();
const _skipDisconnectApiFor = new Set<string>();
const _audioCooldown = new Map<string, number>();
const AUDIO_COOLDOWN_MS = 60_000;

/* ================= Sticky binding（槽位偏好） ================= */
const PREFERRED_KEY = 'rocPreferredSlots_v1';

// 允许的映射：按需增补你们设备实际码；只保留 1/2/3/300
const RAW_TO_INPUT: Record<string, '1' | '2' | '3' | '300'> = {
  // 常见：主键/次键/功能键
  '01': '1',
  '1': '1',
  '02': '2',
  '2': '2',
  '03': '3',
  '3': '3',

  // 某些固件可能会送“0300”或“300”代表特定长按/功能
  '0300': '300',
  '300': '300',
};

// ★★★ 2. 新增一个辅助函数来构建 uploadScore 的 DTO ★★★
function buildUploadScoreDto(gameStore: ReturnType<typeof useP_7_store_3Store>): UploadScoreDTO {
    const state = gameStore.$state;
    const getPlayerIdAtUiPos = (uiPos: 1 | 2 | 3 | 4): number | null => { const positionIndex = state[`pos${uiPos}` as 'pos1' | 'pos2' | 'pos3' | 'pos4']; return state.playerIdByPositionIndex[positionIndex] || null; };

    return {
		 appID: '2154411f-a9a1-451e-9b92-d8db15037faf',
        // 【新增】这些字段以匹配 API 文档中的 schema
        gameNumber: 0, // 假设 gameNumber 为 0 或需要从别处获取
        funTimeID: useUserStore().userId || '0',

        eventID: 0,
        matchID: state.gameID, // 确保 matchID 属性存在
        rocGameID: state.gameID,
        funTimeID1: getPlayerIdAtUiPos(1)?.toString() || null,
        funTimeID2: getPlayerIdAtUiPos(2)?.toString() || null,
        funTimeID3: getPlayerIdAtUiPos(3)?.toString() || null,
        funTimeID4: getPlayerIdAtUiPos(4)?.toString() || null,
        score12: state.score12.toString(),
        score34: state.score34.toString(),
        startTime: new Date().toISOString(),
        endTime: new Date().toISOString(),
        gpsLat: "0",
        gpsLng: "0",
        gameSequence: ""
    };
}

// 简单去抖（本地）
const _lastSubmitAt = new Map<string, number>();
const DEBOUNCE_MS = 350;

function passDebounce(deviceId: string): boolean {
  const now = Date.now();
  const last = _lastSubmitAt.get(deviceId) || 0;
  if (now - last < DEBOUNCE_MS) return false;
  _lastSubmitAt.set(deviceId, now);
  return true;
}

// 定义解析结果的类型，以区分不同种类的事件
type Parsed =
  | { type: 'score'; input: '1' | '2' | '3' | '300' }
  | { type: 'battery'; level: number }
  | { type: 'unknown' };

/**
 * 解析来自硬件的原始 HEX 信号。
 * @param rawHex - 原始信号字符串.
 * @returns ParsedInput 对象，包含事件类型和值，或在无法识别时返回 null.
 */
// 总是返回：score / battery / unknown 三种之一
function parseRawSignalAlways(rawHex: string): Parsed {
  const r = String(rawHex || '').trim().toLowerCase();
  if (!r) return { type: 'unknown' };

  // 1) 电池/信息帧：0x04 开头（每分钟设备发一次）
  if (r.startsWith('04')) {
    try {
      if (r.length >= 4) {
        // 假设第 2/3 两位为电量百分比（十六进制 00..64），例：0425 -> 37%
        const batteryHex = r.substring(2, 4);
        const batteryLevel = parseInt(batteryHex, 16);
        if (!Number.isNaN(batteryLevel) && batteryLevel >= 0 && batteryLevel <= 100) {
          return { type: 'battery', level: batteryLevel };
        }
      }
    } catch { /* ignore */ }
    // 解析失败也不上报为 error，交给后台处理 rawHex
    return { type: 'unknown' };
  }

  // 2) 记分帧：映射到 1/2/3/300
  const norm = r.replace(/^0+/, '') || '0';
  if (RAW_TO_INPUT[norm]) return { type: 'score', input: RAW_TO_INPUT[norm] };
  const head2 = norm.slice(0, 2);
  if (RAW_TO_INPUT[head2]) return { type: 'score', input: RAW_TO_INPUT[head2] };

  // 3) 其他未知帧
  return { type: 'unknown' };
}

/* （槽位偏好）*/
function loadPreferred(): Map<string, 1 | 2> {
  try {
    const raw = uni.getStorageSync(PREFERRED_KEY);
    if (!raw) return new Map();
    const obj = typeof raw === 'string' ? JSON.parse(raw) : raw;
    return new Map<string, 1 | 2>(Object.entries(obj).map(([k, v]) => [k, Number(v) as 1 | 2]));
  } catch { return new Map(); }
}
function savePreferred(map: Map<string, 1 | 2>) {
  const obj: Record<string, 1 | 2> = {};
  map.forEach((v, k) => obj[k] = v);
  uni.setStorageSync(PREFERRED_KEY, obj);
}
const _preferredSlotByMac = loadPreferred();

/** 从 Store 获取“真实槽位”：1=左, 2=右，null=不在任一槽 */
function canonicalPositionOf(deviceId: string): 1 | 2 | null {
  const store = useBluetoothStore();
  if (store.leftDevice.deviceId === deviceId) return 1;
  if (store.rightDevice.deviceId === deviceId) return 2;
  return null;
}

/** 根据偏好与当前 store 决定左右位置（1:左, 2:右） */
function pickPosition(deviceId: string): 1 | 2 {
  const store = useBluetoothStore();
  const pref = _preferredSlotByMac.get(deviceId);
  
  // 1. 如果有偏好设置，且该槽位是空的，或者就是当前设备，则优先使用偏好
  if (pref === 1 && (!store.leftDevice.deviceId || store.leftDevice.deviceId === deviceId)) {
      return 1;
  }
  if (pref === 2 && (!store.rightDevice.deviceId || store.rightDevice.deviceId === deviceId)) {
      return 2;
  }

  // 2. 如果没有偏好，或者偏好槽位已被其他设备占用，则选择第一个可用的空槽
  if (!store.leftDevice.deviceId) return 1;
  if (!store.rightDevice.deviceId) return 2;

  // 3. 如果两个槽都满了（理论上不应该在分配新槽时发生），则回退到偏好或默认值1
  return pref || 1;
}

/** 把 ArrayBuffer 转 hex（上报 EventProcess 用） */
function toHex(value: ArrayBuffer): string {
  if (!value) return '';
  return Array.from(new Uint8Array(value)).map(b => b.toString(16).padStart(2, '0')).join('');
}

/** 连接后为所有可通知的特征开关 notify（容错、打印日志） */
async function enableAllNotifyFor(deviceId: string): Promise<void> {
  if (!deviceId) return;
  if (_notifyEnabledByDevice.get(deviceId)) return;

  const services: UniApp.BLEPeripheralService[] = await new Promise((resolve, reject) => {
    uni.getBLEDeviceServices({
      deviceId,
      success: r => resolve((r.services || []) as unknown as UniApp.BLEPeripheralService[]),
      fail: reject
    });
  });

  for (const svc of services) {
    const serviceId = (svc as any).uuid || (svc as any).serviceId;
    if (!serviceId) continue;

    const chars: UniApp.BLECharacteristic[] = await new Promise((resolve) => {
      uni.getBLEDeviceCharacteristics({
        deviceId,
        serviceId,
        success: r => resolve((r.characteristics || []) as UniApp.BLECharacteristic[]),
        fail: err => {
          console.warn('[ROC Bridge] getBLEDeviceCharacteristics 失败:', serviceId, err);
          resolve([]);
        }
      });
    });

    for (const ch of chars) {
      const props = (ch as any).properties || {};
      const characteristicId = (ch as any).uuid || (ch as any).characteristicId;
      if (props.notify && serviceId && characteristicId) {
        await new Promise<void>((resolve) => {
          uni.notifyBLECharacteristicValueChange({
            deviceId,
            serviceId,
            characteristicId,
            state: true,
            success: () => {
              console.log('[ROC Bridge] 通知已启用:', { deviceId, serviceId, characteristicId });
              resolve();
            },
            fail: (err) => {
              console.warn('[ROC Bridge] 通知启用失败:', { deviceId, serviceId, characteristicId, err });
              resolve();
            }
          });
        });
      }
    }
  }

  _notifyEnabledByDevice.set(deviceId, true);
}

/* ------------------------------------------------------------------
 * 统一的“播放音频”处理：有就播、空就不播
 * ------------------------------------------------------------------ */

// 解析 playAudio 字段为“文件名列表”（不含路径）
function handleAudioFromResponse(res: any): void {
    const gameStore = useP_7_store_3Store();
    const rawPlayAudio = (res?.playAudio ?? res?.data?.playAudio) as any;
    
    // 调用中央工具函数来解析和构建路径
    const absPaths = resolveAudioPaths(rawPlayAudio, gameStore.currentVoice);

    if (absPaths.length > 0) {
        const now = Date.now();
        const filtered = absPaths.filter(p => {
            const name = p.split('/').pop() || p;
            if (name.toLowerCase() === 'batterylow.mp3') {
                const last = _audioCooldown.get(name) || 0;
                if (now - last < AUDIO_COOLDOWN_MS) return false;
                _audioCooldown.set(name, now);
            }
            return true;
        });

        if (filtered.length > 0) {
            console.log('[ROC Bridge] Enqueuing resolved audio paths:', filtered);
            gameStore.appendAudioSequence(filtered);
        }
    }
}

/* ------------------------------------------------------------------
 *  Forget 404 兜底：优先按 Store 槽位，若后端返回“not found”，自动尝试另一槽
 * ------------------------------------------------------------------ */
function isNotFoundUnlink(resOrErr: any): boolean {
  const msg = String(resOrErr?.message ?? resOrErr?.data?.message ?? '').toLowerCase();
  const status = Number(resOrErr?.status ?? resOrErr?.data?.status ?? NaN);
  return msg.includes('not found') || msg.includes('unlink') || status === -1;
}

async function callForgetOnce(deviceId: string, position: number, traceId: string): Promise<any> {
  const res = await rocForget({
    position, rocId: deviceId,
    _traceId: traceId, _traceKey: 'post_roc_forget',
    _origin: { module: 'src/U10_service/S_1/S_1_M_3_roc_bridge.ts', fn: 'callForgetOnce' }
  } as any);
  const status = Number((res as any)?.data?.status ?? (res as any)?.status ?? 0);
  if (status !== 0) {
    const err = new Error((res as any)?.data?.message ?? (res as any)?.message ?? 'Forget failed');
    (err as any).status = status;
    (err as any).positionTried = position;
    throw err;
  }
  return res;
}

async function forgetWithFallback(deviceId: string, hintedPos: number | null | undefined, traceId: string): Promise<{ res: any; finalPos: number }> {
  const canonical = canonicalPositionOf(deviceId);
  const first = (canonical ?? hintedPos ?? _preferredSlotByMac.get(deviceId) ?? 1) as 1 | 2;
  try {
    const res = await callForgetOnce(deviceId, first, traceId);
    return { res, finalPos: first };
  } catch (e) {
    if (!isNotFoundUnlink(e)) throw e;
    const alt = first === 1 ? 2 : 1;
    const res = await callForgetOnce(deviceId, alt, traceId);
    return { res, finalPos: alt };
  }
}

/* ----------------------------- Trace 工具 ----------------------------- */
function ensureTraceId(traceKey: string, given?: string): string {
  // 给定优先；否则按 key 复用/生成
  return given || CICDReporter.getTrace(traceKey);
}
function metaOrigin(fn: string) {
  //  仅保留完整文件路径，不使用 cls 别名
  return { module: 'src/U10_service/S_1/S_1_M_3_roc_bridge.ts', fn };
}
/* -------------------- [ErrorReporting] 统一错误上报工具 -------------------- */
function reportRocBridgeError(context: string, err: any, extras?: Record<string, any>) {
  const message = `[${context}] ${err?.message || String(err)}${extras ? ` | extras=${safeJSONStringify(extras)}` : ''}`;
  void reportError({
    module: 'src/U10_service/S_1/S_1_M_3_roc_bridge.ts',
    errorMessage: message,
    stackTrace: err?.stack,
  });
}
function safeJSONStringify(obj: any) {
  try { return JSON.stringify(obj); } catch { return '[Unserializable Extras]'; }
}


/* ------------------------------------------------------------------
 * Bridge 初始化与事件绑定（带 trace）
 * ------------------------------------------------------------------ */
export function initializeRocBridge() {
  console.log('[RocBridge] initialize...');

  // 仅示例：手动扫描启动一条可复用 trace
  eventBus.on('CMD:MANUAL_SCAN', () => {
    CICDReporter.newTrace('manual_scan'); // 之后相同 traceKey 会复用
  });

  /* ------------------------------ *
   *  A. 从 FSM 接管：Init / Check / Forget
   * ------------------------------ */
  // Init：FSM 触发 -> /ROC (GET)  —— 直接用 apiClient.get 以便传 meta
  eventBus.on('CMD:ROC_INIT', async (payload?: { traceId?: string }) => {
    const traceKey = 'roc_init';
    const traceId = ensureTraceId(traceKey, payload?.traceId);
    try {
      console.log('[RocBridge] CMD:ROC_INIT received');
      
      // 构造包含跟踪信息的 payload
      const tracePayload = {
        _traceId: traceId,
        _traceKey: 'get_roc_init',
        _origin: metaOrigin('CMD:ROC_INIT')
      };

      // 调用中心化的 rocInit 函数并传递 payload
      const res = await rocInit(tracePayload);

      handleAudioFromResponse(res);
      eventBus.emit('EVT:ROC_INIT_DONE', { traceId, traceKey });
    } catch (err: any) {
      console.error('[RocBridge] ROC init failed:', err);
      reportRocBridgeError('CMD:ROC_INIT', err, { traceKey, traceId });
      eventBus.emit('EVT:ROC_INIT_FAILED', { error: err?.message || String(err), traceId, traceKey });
    }
  });

  // Check：FSM 触发 -> /ROC/Check -> EVT（统一 meta）
  eventBus.on('CMD:CHECK_DEVICE', async ({ device, traceId: t }: { device: UniApp.BluetoothDevice; traceId?: string }) => {
    const traceKey = 'roc_check';
    const traceId = ensureTraceId(traceKey, t);
    try {
      if (!device?.deviceId) throw new Error('CMD:CHECK_DEVICE missing device.deviceId');

      const posCanonical = canonicalPositionOf(device.deviceId);
      const position = (posCanonical ?? pickPosition(device.deviceId));

      const res = await rocCheck({
        rocId: device.deviceId,
        position,
        _traceId: traceId,
        _traceKey: 'post_roc_check',
        _origin: metaOrigin('CMD:CHECK_DEVICE')
      } as any);

      handleAudioFromResponse(res);
      eventBus.emit('EVT:DEVICE_CHECK_SUCCESS', { ...(res as any), position, traceId, traceKey });
    } catch (err: any) {
      console.error('[RocBridge] Check failed:', err);
	  reportRocBridgeError('CMD:CHECK_DEVICE', err, { traceKey, traceId, deviceId: device?.deviceId });
      eventBus.emit('EVT:DEVICE_CHECK_FAILED', { error: err?.message || String(err), traceId, traceKey });
    }
  });

  // Forget：FSM 触发 -> /ROC/Forget 成功 -> 物理断开 -> 清槽 -> EVT（统一 meta）
  eventBus.on('CMD:FORGET_ROC', async ({ deviceId, position, traceId: t }: { deviceId: string; position: number; traceId?: string }) => {
    const traceKey = 'roc_forget';
    const traceId = ensureTraceId(traceKey, t);
    try {
      if (!deviceId) throw new Error('CMD:FORGET_ROC 缺少 deviceId');

      const { res, finalPos } = await forgetWithFallback(deviceId, position, traceId);
      handleAudioFromResponse(res);

      _skipDisconnectApiFor.add(deviceId);
      await bleControl.disconnect(deviceId);

      const store = useBluetoothStore();
      store.clearDeviceSlot(deviceId);
      eventBus.emit('EVT:FORGET_DONE', { deviceId, position: finalPos, traceId, traceKey });
    } catch (err: any) {
      console.error('[RocBridge] 忘记设备失败:', err);
	  reportRocBridgeError('CMD:FORGET_ROC', err, { traceKey, traceId, deviceId, position });
      eventBus.emit('EVT:FORGET_FAILED', { deviceId, position, error: err?.message || String(err), traceId, traceKey });
    }
  });

  /* ------------------------------ *
   *  B. 连接/断开/通知联动
   * ------------------------------ */

  // 连接成功：启用 Notify + /ROC/Connect（统一 meta）
  eventBus.on('EVT:DEVICE_CONNECTED', async ({ deviceId, traceId: t }: { deviceId: string; traceId?: string }) => {
    const traceKey = 'roc_connect';
    const traceId = ensureTraceId(traceKey, t);
    try {
      console.log('[RocBridge] DEVICE_CONNECTED:', deviceId);
      await enableAllNotifyFor(deviceId);

      const posCanonical = canonicalPositionOf(deviceId);
      const position = (posCanonical ?? pickPosition(deviceId));
      const payload: RocConnectRequestDTO = { position, rocId: deviceId } as any;
      const res = await rocConnect({
        ...payload,
        _traceId: traceId,
        _traceKey: 'post_roc_connect',
        _origin: metaOrigin('EVT:DEVICE_CONNECTED')
      } as any);

      handleAudioFromResponse(res);
	  
	    // ★ 把后端返回的颜色 & 队名写回
	      const data = (res as any)?.data || res || {};
	      const serverPos = Number(data.position ?? position) as 1 | 2;
	      const codeFromSrv = String(data.colorCode ?? data.teamName ?? '').replace(/\s+Team$/i, '').trim();
	      const teamFromSrv = String(data.teamName ?? `${codeFromSrv} Team`);
	      const store = useBluetoothStore();
	      if (serverPos === 1) {
	        store.setDeviceColor(1, codeFromSrv);
	        store.selectLeftTeam(teamFromSrv);
	      } else if (serverPos === 2) {
	        store.setDeviceColor(2, codeFromSrv);
	        store.selectRightTeam(teamFromSrv);
	      }
	      console.log(`[RocBridge] Sync color from connect: pos=${serverPos}, colorCode=${codeFromSrv}`);
	  
	      _preferredSlotByMac.set(deviceId, serverPos);
	      savePreferred(_preferredSlotByMac);
	    } catch (err) {
	      console.error('[RocBridge] Connect flow failed:', err);
	      reportRocBridgeError('EVT:DEVICE_CONNECTED', err, { traceKey, traceId, deviceId });
	    }
	  });

  // 断开：/ROC/Disconnect（非 Forget 场景；统一 meta）
  eventBus.on('EVT:DEVICE_DISCONNECTED', async ({ deviceId, traceId: t }: { deviceId: string; traceId?: string }) => {
    const traceKey = 'roc_disconnect';
    const traceId = ensureTraceId(traceKey, t);
    try {
      console.log('[RocBridge] DEVICE_DISCONNECTED:', deviceId);

      if (_skipDisconnectApiFor.has(deviceId)) {
        _skipDisconnectApiFor.delete(deviceId);
        _notifyEnabledByDevice.delete(deviceId);
        _notifSeqByDevice.delete(deviceId);
        return;
      }

      const posCanonical = canonicalPositionOf(deviceId);
      const position = (posCanonical ?? _preferredSlotByMac.get(deviceId) ?? 1);

      const payload: RocDisconnectRequestDTO = { position, rocId: deviceId } as any;
      const res = await rocDisconnect({
        ...payload,
        _traceId: traceId,
        _traceKey: 'post_roc_disconnect',
        _origin: metaOrigin('EVT:DEVICE_DISCONNECTED')
      } as any);

      handleAudioFromResponse(res);
      _notifyEnabledByDevice.delete(deviceId);
      _notifSeqByDevice.delete(deviceId);
    } catch (err) {
      console.error('[RocBridge] 断开流程失败:', err);
	  reportRocBridgeError('EVT:DEVICE_DISCONNECTED', err, { traceKey, traceId, deviceId });
    }
  });

  // ★★★ 核心：通知 → 任何 BLE 帧都原样上报（并保留 1/2/3 分边 + 电池帧上报）
  eventBus.on('CMD:PROCESS_BLE_NOTIFICATION', async ({ deviceId, value, traceId }) => {
    const gameStore = useP_7_store_3Store();

    try {
      const rawHex = toHex(value);
      if (!rawHex) return;

      // 解析（总是返回三类之一）
      const parsed = parseRawSignalAlways(rawHex);

      // 仍然优先按 Store 槽位分边；若未绑定则回退 pickPosition，保证 index 总存在
      let pos = canonicalPositionOf(deviceId);
      if (!pos) {
        pos = pickPosition(deviceId);
        console.warn(`[RocBridge] Device ${deviceId} not assigned yet, fallback pickPosition => index=${pos}`);
      }

      // 组装公共字段（后台全量处理的需要）
      const gid = (gameStore.gameID == null ? 0 : gameStore.gameID);
      const base: any = {
        fromModule: getCurrentModuleFromPage(),
        gameID: gid,
        inputCount: 0,
        index: pos,
        deviceId,     // 原样带上
        rawHex,       // 原样带上
      };

      // —— 1) 电池帧：直接上报 + 本地更新（不去抖）
      if (parsed.type === 'battery') {
        const payload: RocEventProcessRequestDTO = {
          ...base,
          eventType: 'battery',
          input: '',           // 规范化输入对电池无意义，置空
          battery: parsed.level
        } as any;

        console.log('[RocBridge] (BATTERY) ▶ POST /ROC/EventProcess payload =', payload);
        const res = await rocEventProcess({ ...payload, _traceId: traceId, _traceKey: 'post_roc_eventprocess', _origin: metaOrigin('CMD:PROCESS_BLE_NOTIFICATION') } as any);
        console.log('[RocBridge] (BATTERY) ◀ Response =', res);

        // 本地电量 UI 仍然更新（左/右）
        if (pos === 1) gameStore.mergeLocalState({ team1BatteryLevel: parsed.level });
        else gameStore.mergeLocalState({ team2BatteryLevel: parsed.level });

        handleAudioFromResponse(res);
        const biz = (res as any) ?? {};
        const updateItem: string = String(biz.UpdateItem ?? biz.updateItem ?? '').toLowerCase();
        if (updateItem === 'roc') {
          const r = biz.roC_Update ?? biz.roc_Update ?? biz.roc_update ?? biz.roc;
          if (r && typeof r.index === 'number' && typeof r.battery === 'number') {
            if (r.index === 1) gameStore.mergeLocalState({ team1BatteryLevel: r.battery });
            else if (r.index === 2) gameStore.mergeLocalState({ team2BatteryLevel: r.battery });
          }
        }
        return; // 电池帧完成
      }

      // —— 2) 记分帧：先去抖，再上报；input 放规范化（1/2/3/300）
      if (parsed.type === 'score') {
        if (!passDebounce(deviceId)) return;

        const payload: RocEventProcessRequestDTO = {
          ...base,
          eventType: 'score',
          input: parsed.input
        } as any;

        console.log('[RocBridge] (SCORE) ▶ POST /ROC/EventProcess payload =', payload);
        const res = await rocEventProcess({ ...payload, _traceId: traceId, _traceKey: 'post_roc_eventprocess', _origin: metaOrigin('CMD:PROCESS_BLE_NOTIFICATION') } as any);
        console.log('[RocBridge] (SCORE) ◀ Response =', res);

        handleAudioFromResponse(res);
        const biz = (res as any) ?? {};
        const updateItem: string = String(biz.UpdateItem ?? biz.updateItem ?? '').toLowerCase();
        if (updateItem === 'game') {
          const g = biz.game_Update ?? biz.game_update ?? biz.game;
          if (g) {
            gameStore.updateGameState(g);
            if (g.gameID && g.gameID > 0) {
              const uploadDto = buildUploadScoreDto(gameStore);
              try {
                const uploadResponse = await uploadScore(uploadDto);
                console.log('[RocBridge] Score uploaded successfully, server response:', uploadResponse);
              } catch (e) {
                console.error('[RocBridge] Failed to upload score:', e);
              }
            }
          }
        } else if (updateItem === 'roc') {
          const r = biz.roC_Update ?? biz.roc_Update ?? biz.roc_update ?? biz.roc;
          if (r && typeof r.index === 'number' && typeof r.battery === 'number') {
            if (r.index === 1) gameStore.mergeLocalState({ team1BatteryLevel: r.battery });
            else if (r.index === 2) gameStore.mergeLocalState({ team2BatteryLevel: r.battery });
          }
        }
        return;
      }

      // —— 3) 未知帧：仍然“原样上报”，input 置空，后台自解析
      const payload: RocEventProcessRequestDTO = {
        ...base,
        eventType: 'unknown',
        input: '' // 未知帧不提供规范化输入
      } as any;

      console.log('[RocBridge] (UNKNOWN) ▶ POST /ROC/EventProcess payload =', payload);
      const res = await rocEventProcess({ ...payload, _traceId: traceId, _traceKey: 'post_roc_eventprocess', _origin: metaOrigin('CMD:PROCESS_BLE_NOTIFICATION') } as any);
      console.log('[RocBridge] (UNKNOWN) ◀ Response =', res);

      handleAudioFromResponse(res);
      const biz = (res as any) ?? {};
      const updateItem: string = String(biz.UpdateItem ?? biz.updateItem ?? '').toLowerCase();
      if (updateItem === 'game') {
        const g = biz.game_Update ?? biz.game_update ?? biz.game;
        if (g) gameStore.updateGameState(g);
      } else if (updateItem === 'roc') {
        const r = biz.roC_Update ?? biz.roc_Update ?? biz.roc_update ?? biz.roc;
        if (r && typeof r.index === 'number' && typeof r.battery === 'number') {
          if (r.index === 1) gameStore.mergeLocalState({ team1BatteryLevel: r.battery });
          else if (r.index === 2) gameStore.mergeLocalState({ team2BatteryLevel: r.battery });
        }
      }
    } catch (err) {
      console.error('[RocBridge] Error processing BLE notification:', err);
      reportRocBridgeError('CMD:PROCESS_BLE_NOTIFICATION', err, { deviceId, traceId });
    }
  });

  /* ------------------------------ *
   *  C. 颜色配置管理（统一 meta）
   * ------------------------------ */
  // 获取颜色配置：直接 apiClient.get 以传 meta
  eventBus.on('CMD:FETCH_COLOR_CONFIG', async (p?: { traceId?: string }) => {
    const traceKey = 'roc_colors';
    const traceId = ensureTraceId(traceKey, p?.traceId);
    try {
      console.log('[RocBridge] CMD:FETCH_COLOR_CONFIG received');
	    const payload = {
        _traceId: traceId,
        _traceKey: 'get_roc_colors',
        _origin: metaOrigin('CMD:FETCH_COLOR_CONFIG')
      };
       const response = await rocGetColors(payload);
	   console.log('[RocBridge] Color:', response);
	   
      const businessData = (response as any)?.data ? (response as any).data : response;
      if (businessData && businessData.status === 0) {
        const availableColorsRaw = Array.isArray(businessData.colors) ? businessData.colors : [];
        const formattedColors: ColorOption[] = availableColorsRaw
          .map((c: any) => ({
            colorId: c.color_ID ?? c.colorId ?? c.id,
            colorCode: c.colorCode ?? c.code,
            colorName: c.colorName ?? c.name
          }))
          .filter(c => c.colorId && c.colorCode && c.colorName);
        const store = useBluetoothStore();
        store.setAvailableColors(formattedColors);
        eventBus.emit('EVT:COLOR_CONFIG_FETCHED', { colors: store.availableColors, traceId, traceKey });
        console.log('[RocBridge] Available colors fetched and store updated.');
      } else {
        const errorMessage = businessData?.message || 'Failed to fetch color config from API';
        throw new Error(errorMessage);
      }
    } catch (err: any) {
      console.error('[RocBridge] Fetching color config failed:', err);
	  reportRocBridgeError('CMD:FETCH_COLOR_CONFIG', err, { traceKey, traceId });
      eventBus.emit('EVT:COLOR_CONFIG_FETCHED', { colors: [], traceId, traceKey });
    }
  });

  // 更新团队颜色：/ROC/UpdateColor（统一 meta）
  eventBus.on('CMD:UPDATE_TEAM_COLOR', async ({ position, colorCode, traceId: t }: { position: 1 | 2; colorCode: string; traceId?: string }) => {
    const traceKey = 'roc_color_update';
    const traceId = ensureTraceId(traceKey, t);
    try {
	  const clean = String(colorCode).replace(/\s+Team$/i, '').trim();
      const res = await rocUpdateColor({
        position, colorCode,
        _traceId: traceId,
        _traceKey: 'post_roc_updatecolor',
        _origin: metaOrigin('CMD:UPDATE_TEAM_COLOR')
      } as any);
         const biz = (res as any)?.data ?? res;
            const status = Number(biz?.status ?? -1);
            const message = biz?.message ?? 'Update color failed on backend';
            if (status !== 0) throw new Error(message);

                  // 服务端按约定回传 position & colorCode（名称），若没有则用本次入参
            const serverPos = Number(biz?.position ?? position) as 1 | 2;
                const serverCode = String(biz?.colorCode ?? clean).replace(/\s+Team$/i, '').trim();
            
                // ★ 写回 store（统一语义：colorCode=名称）
                const store = useBluetoothStore();
                const teamName = `${serverCode} Team`;
            
                if (serverPos === 1) {
                  store.setDeviceColor(1, serverCode);
                  store.selectLeftTeam(teamName);
                } else {
                  store.setDeviceColor(2, serverCode);
                  store.selectRightTeam(teamName);
                }
            
                console.log(`[RocBridge] Color updated OK: pos=${serverPos}, colorCode=${serverCode}`);
                handleAudioFromResponse(res);
                eventBus.emit('EVT:COLOR_UPDATE_SUCCESS', { position: serverPos, colorCode: serverCode, traceId, traceKey });
              } catch (err: any) {
                console.error(`[RocBridge] Updating color for position ${position} failed:`, err);
                reportRocBridgeError('CMD:UPDATE_TEAM_COLOR', err, { traceKey, traceId, position, colorCode });
                eventBus.emit('EVT:COLOR_UPDATE_FAILED', { position, error: err.message || String(err), traceId, traceKey });
              }
            });

  console.log('[RocBridge] ready.');
}
