/*
 * ===================================================================
 * 文件: U14_FSM/bleMachine.ts
 * BOK编码: APP.L3.FSM.Bluetooth#FSM002@v2.1
 * 职责: 只负责编排（不直接调后端），API 调用统一交由 RocBridge 处理
 * ===================================================================
*/
import { createMachine, assign, createActor, fromPromise, type ActorRefFrom } from 'xstate';
import { eventBus } from '../U15_event_bus/event_bus';
import { bleControl } from '../U10_service/S_1/S_1_M_1_control';
import { useBluetoothStore } from '../U4_stores/Y_3';

// ★ 标记“用户主动忘记”的设备，直到真正收到 DEVICE_DISCONNECTED 再清除
const userForgetInProgress = new Set<string>();

// ★ 标记“用户手动断开”的设备（直到收到 DEVICE_DISCONNECTED 再清）
const userManualDisconnectInProgress = new Set<string>();

// 扫描超时（毫秒）
const MANUAL_SCAN_TIMEOUT_MS = 5000;   // 手动扫描：1s（按钮尽快可点）
const AUTOFILL_SCAN_TIMEOUT_MS = 4000; // 自动补槽：4s
const AUTOFILL_DELAY_MS = 200;         // 连接成功后延时再决定是否补扫

let _scanTimer: number | null = null;
type ScanMode = 'manual' | 'auto';

// 忘记后的“抑制窗口”，该窗口内禁止任何扫描（★ 包括手动）
let _forgetSuppressUntil = 0;

// ★ 手动断开后的全局抑制开关：true 时禁止任何扫描（直到抑制解除）
let _manualDisconnectSuppress = false;

// 小工具：是否有空槽
function hasEmptySlot(): boolean {
  const store = useBluetoothStore();
  return !store.leftDevice?.deviceId || !store.rightDevice?.deviceId;
}

interface BleContext {
  error: string | null;
  discoveredDevices: Record<string, UniApp.BluetoothDevice>;
  lastScannedDevice: UniApp.BluetoothDevice | null;
  selectedDeviceId: string | null;
}

export const bleMachine = createMachine({
  id: 'bluetooth',
  types: {} as { context: BleContext },
  initial: 'idle',
  context: {
    error: null,
    discoveredDevices: {},
    lastScannedDevice: null,
    selectedDeviceId: null,
  },

  // 顶层事件（全局可用）
  on: {
    // ★ 忘记/手动断开抑制窗口内，吞掉任何扫描（包括手动）
    MANUAL_SCAN: [
      { guard: 'isScanSuppressed', actions: 'logScanSuppressed' },
      { target: '.scanning' },
    ],

    DEVICE_CONNECTED: '.connected',

    // ★ 全局可用：任意时刻都能 Forget（即使不在 connected）
    FORGET: {
      actions: 'requestForgetAction',
    },

    // ★ 全局可用：任意时刻都能 Disconnect（即使不在 connected）
    DISCONNECT: {
      actions: 'requestDisconnectAction',
    },

    // ★ 全局接收后端 Forget 结果：不依赖当前状态
    FORGET_DONE: {
      actions: 'logForgetDoneStayIdle',
    },
    FORGET_FAILED: {
      target: '.error',
      actions: 'assignForgetError',
    },

    // ★ 断开分流：
    //   - 忘记触发的断开：保持 idle，不自动扫描
    //   - 手动断开触发的断开：保持 idle，不自动扫描
    //   - 其它情况：回 scanning 自动回连补槽
    DEVICE_DISCONNECTED: [
      {
        target: '.idle',
        guard: 'disconnectedByUserForget',
        actions: ['clearUserForgetFlagFromEvent', 'logDisconnectedStayIdle'],
      },
      {
        target: '.idle',
        guard: 'disconnectedByUserManual',
        actions: ['clearUserManualFlagFromEvent', 'logManualDisconnectedStayIdle'],
      },
      // 非手动断开：允许进入 scanning（此处不再额外判断抑制，因为抑制仅由“忘记/手动断开”产生，上面两条已拦截）
      { target: '.scanning' },
    ],
  },

  states: {
    idle: {
      entry: 'stopScanAction',
      on: { START_AUTO_CONNECT: 'initializing' },
    },

    initializing: {
      entry: 'requestInitAction',
      // 5s 超时后，若仍在抑制期则留在 idle，否则进入扫描
      after: {
        5000: [
          { guard: 'isScanSuppressed', actions: 'logScanSuppressed', target: 'idle' },
          { target: 'scanning' },
        ],
      },
      on: {
        // 初始化正常返回：同样遵守抑制
        ROC_INIT_DONE: [
          { guard: 'isScanSuppressed', actions: 'logScanSuppressed', target: 'idle' },
          { target: 'scanning' },
        ],
        ROC_INIT_FAILED: { target: 'scanning', actions: 'assignInitError' },
      },
    },

    // --- 嵌套扫描状态（active/checking），带 SCAN_TIMEOUT ---
    scanning: {
      initial: 'active',
      states: {
        active: {
          entry: 'startScanAction',
          exit: 'stopScanAction',
          on: {
            DEVICE_DISCOVERED: { actions: 'addDiscoveredDeviceAction', target: 'checking' },
            CONNECT: {
              target: 'checking',
              guard: 'canConnect',
              actions: assign({
                selectedDeviceId: ({ event, context }) =>
                  (event as any)?.data?.deviceId ?? context.lastScannedDevice?.deviceId ?? null,
                  // 同时更新 lastScannedDevice，因为 checking 状态依赖它
                  lastScannedDevice: ({ event, context }) => {
                      const deviceId = (event as any)?.data?.deviceId;
                      return context.discoveredDevices[deviceId] || context.lastScannedDevice;
                  }
              }),
            },
            SCAN_TIMEOUT: '#bluetooth.idle',
          },
        },

        checking: {
          entry: 'requestDeviceCheckAction',
          on: {
            DEVICE_DISCOVERED: { actions: 'addDiscoveredDeviceAction' },
            DEVICE_CHECK_SUCCESS: {
              target: '#bluetooth.connecting',
              guard: 'canConnect',
              actions: assign({
                selectedDeviceId: ({ context }) => context.lastScannedDevice?.deviceId ?? null,
              }),
            },
            DEVICE_CHECK_FAILED: { target: 'active', actions: 'assignCheckError' },
            SCAN_TIMEOUT: '#bluetooth.idle',
          },
        },
      },
    },

    connecting: {
      invoke: {
        src: 'connectActor',
        input: ({ context }) => ({ deviceId: context.selectedDeviceId }),
        onDone: 'connected',
        onError: {
          target: 'scanning',
          actions: [
            'assignInvokeError',
            (ctx, evt) =>
              console.error(
                '[BLE FSM] connect failed:',
                (ctx as BleContext).selectedDeviceId,
                (evt as any)?.error ?? evt
              ),
          ],
        },
      },
    },

    connected: {
      entry: ['stopScanAction', 'maybeScanForMore'],
      // 保留原有：若在 connected 下点自己的 DISCONNECT / FORGET，仍走老流程
      on: { DISCONNECT: 'disconnecting', FORGET: 'forgetting' },
    },

    disconnecting: {
      invoke: {
        src: (_ctx, evt) => {
          const deviceId = (evt as any)?.data?.deviceId;
          if (!deviceId) return Promise.reject(new Error('[disconnectActor] input.deviceId is missing'));
          return bleControl.disconnect(deviceId);
        },
        onDone: 'idle',
        onError: { target: 'error', actions: 'assignInvokeError' },
      },
    },

    forgetting: {
      entry: 'requestForgetAction',
      on: {
        // 保持 idle，不清旗标；等待后续 DEVICE_DISCONNECTED 再清
        FORGET_DONE: { target: 'idle', actions: 'logForgetDoneStayIdle' },
        FORGET_FAILED: { target: 'error', actions: 'assignForgetError' },
      },
    },

    error: {
      on: { START_AUTO_CONNECT: 'initializing' },
    },
  },
});

const machineWithImplementations = bleMachine.provide({
  actors: {
    connectActor: fromPromise(async ({ input }: { input: { deviceId?: string | null } }) => {
      const deviceId = input?.deviceId?.trim();
      if (!deviceId) throw new Error('[connectActor] deviceId missing (selectedDeviceId is null)');
      bleControl.stopScan();
      console.log('[BLE FSM] connecting -> createBLEConnection', deviceId);
      await bleControl.connect(deviceId);
      return { deviceId };
    }),
  },

  guards: {
    // ★ 统一扫描抑制：忘记窗口内或手动断开抑制开启，则禁止任何扫描（包括手动）
    isScanSuppressed: () => {
      return Date.now() < _forgetSuppressUntil || _manualDisconnectSuppress === true;
    },

    // 忘记引发的断开
    disconnectedByUserForget: (_ctx, evt) => {
      const id =
        (evt as any)?.data?.deviceId ??
        (evt as any)?.deviceId ??
        (evt as any)?.data ??
        null;
      return !!(id && userForgetInProgress.has(String(id)));
    },

    // 手动断开发起的断开
    disconnectedByUserManual: (_ctx, evt) => {
      const id =
        (evt as any)?.data?.deviceId ??
        (evt as any)?.deviceId ??
        (evt as any)?.data ??
        null;
      return !!(id && userManualDisconnectInProgress.has(String(id)));
    },

    // 仅保证存在 deviceId（是否满槽由 Bridge 决定）
    canConnect: ({ context }) => {
      return !!(context.lastScannedDevice?.deviceId || context.selectedDeviceId);
    },
  },

  actions: {
    // --- 扫描控制 + Store 同步（带模式与定时器） ---
    startScanAction: (_ctx, evt) => {
      const store = useBluetoothStore();
      store.setScanningState(true);

      const mode: ScanMode = ((evt as any)?.data?.mode === 'auto') ? 'auto' : 'manual';
      const timeout = (mode === 'manual') ? MANUAL_SCAN_TIMEOUT_MS : AUTOFILL_SCAN_TIMEOUT_MS;

      if (_scanTimer) { clearTimeout(_scanTimer as any); _scanTimer = null; }

      // ★ 兜底：若仍在抑制期（极端并发），直接吞掉并回 idle
      if (Date.now() < _forgetSuppressUntil || _manualDisconnectSuppress) {
        console.log(`[BLE FSM] Auto-scan suppressed by forget/manual window. (${mode}) Stay idle.`);
        store.setScanningState(false);
        _actor?.send({ type: 'SCAN_TIMEOUT' });
        return;
      }

      console.log('[BLE Control] Starting device scan...');
      bleControl.startScan();

      _scanTimer = setTimeout(() => {
        _scanTimer = null;
        _actor?.send({ type: 'SCAN_TIMEOUT' });
      }, timeout) as unknown as number;

      console.log(`[BLE FSM] Scan started in ${mode} mode. Auto-timeout in ${timeout}ms`);
    },

    stopScanAction: () => {
      const store = useBluetoothStore();
      store.setScanningState(false);
      console.log('[BLE Control] Stopping device scan...');
      bleControl.stopScan();
      if (_scanTimer) { clearTimeout(_scanTimer as any); _scanTimer = null; }
    },

    // --- 后端初始化 ---
    requestInitAction: () => {
      console.log('[BLE FSM] request init -> CMD:ROC_INIT');
      eventBus.emit('CMD:ROC_INIT');
    },

    // --- 设备可连检查（交由桥处理） ---
    requestDeviceCheckAction: ({ context }) => {
      const device = context.lastScannedDevice;
      if (!device?.deviceId) {
        console.warn('[BLE FSM] requestDeviceCheckAction: missing lastScannedDevice, back to active');
        _actor?.send({ type: 'SCAN_TIMEOUT' });
        return;
      }
      console.log('[BLE FSM] request check -> CMD:CHECK_DEVICE', device.deviceId);
      eventBus.emit('CMD:CHECK_DEVICE', { device });
    },

    // --- 忘记设备（交由桥处理 + 忘记抑制窗口） ---
    requestForgetAction: ({ event }) => {
      const deviceId = (event as any)?.data?.deviceId;
      const position = (event as any)?.data?.position;
      if (!deviceId || typeof position !== 'number') {
        console.warn('[BLE FSM] requestForgetAction: missing deviceId/position');
        return;
      }
      console.log('[BLE FSM] request forget -> CMD:FORGET_ROC', deviceId, position);
      // 标记“用户主动忘记”
      userForgetInProgress.add(String(deviceId));
      // 忘记后短暂抑制任何扫描（★ 包括手动）
      _forgetSuppressUntil = Date.now() + 2000;

      eventBus.emit('CMD:FORGET_ROC', { deviceId, position });
    },

    // --- 直接断开（全局可用，不依赖当前状态） ---
    requestDisconnectAction: (_ctx, evt) => {
      const deviceId = (evt as any)?.data?.deviceId;
      if (!deviceId) {
        console.warn('[BLE FSM] requestDisconnectAction: missing deviceId');
        return;
      }
      console.log('[BLE FSM] direct disconnect -> bleControl.disconnect', deviceId);
      // 标记“用户手动断开” + 开启全局抑制（任何扫描均被吞）
      userManualDisconnectInProgress.add(String(deviceId));
      _manualDisconnectSuppress = true;

      bleControl.disconnect(deviceId).catch((e: any) => {
        console.error('[BLE FSM] direct disconnect failed:', e?.message || e);
      });
    },

    // ★ 连接后如果有空槽，短暂延时后触发一次自动补槽扫描
    maybeScanForMore: () => {
      setTimeout(() => {
        // 忘记抑制窗口 or 手动断开抑制 => 不自动扫
        if (Date.now() < _forgetSuppressUntil || _manualDisconnectSuppress) {
          console.log('[BLE FSM] Auto-scan suppressed (forget window or manual disconnect). Stay idle.');
          return;
        }
        if (hasEmptySlot()) {
          console.log('[BLE FSM] One slot empty. Auto scanning for another device...');
          eventBus.emit('CMD:MANUAL_SCAN', { mode: 'auto' });
        }
      }, AUTOFILL_DELAY_MS);
    },

    // ★ 收到“断开”后（且由忘记触发）才清旗标
    clearUserForgetFlagFromEvent: (_ctx, evt) => {
      const id =
        (evt as any)?.data?.deviceId ??
        (evt as any)?.deviceId ??
        (evt as any)?.data ??
        null;
      if (id && userForgetInProgress.has(String(id))) {
        userForgetInProgress.delete(String(id));
      }
    },

    // ★ 收到“断开”后（且由手动断开发起）才清该设备的手动标记
    clearUserManualFlagFromEvent: (_ctx, evt) => {
      const id =
        (evt as any)?.data?.deviceId ??
        (evt as any)?.deviceId ??
        (evt as any)?.data ??
        null;
      if (id && userManualDisconnectInProgress.has(String(id))) {
        userManualDisconnectInProgress.delete(String(id));
      }
    },

    // --- 仅日志 ---
    logDisconnectedStayIdle: (_ctx, evt) => {
      const id =
        (evt as any)?.data?.deviceId ??
        (evt as any)?.deviceId ??
        (evt as any)?.data ??
        null;
      console.log('[BLE FSM] Device disconnected after user Forget. Stay idle, skip auto-scan.', id ?? '');
    },
    logManualDisconnectedStayIdle: (_ctx, evt) => {
      const id =
        (evt as any)?.data?.deviceId ??
        (evt as any)?.deviceId ??
        (evt as any)?.data ??
        null;
      console.log('[BLE FSM] Device disconnected by user manual action. Stay idle, skip auto-scan.', id ?? '');
    },
    logForgetDoneStayIdle: (_ctx, evt) => {
      const id =
        (evt as any)?.data?.deviceId ??
        (evt as any)?.deviceId ??
        (evt as any)?.data ??
        null;
      console.log('[BLE FSM] Forget done (user initiated). Stay idle (await DISCONNECTED).', id ?? '');
    },
    logScanSuppressed: (_ctx, evt) => {
      const mode = ((evt as any)?.data?.mode === 'auto') ? 'auto' : 'manual';
      console.log(`[BLE FSM] Auto-scan suppressed by forget/manual window. (${mode}) Stay idle.`);
    },

    // --- 统一错误赋值 ---
    assignInitError: assign({
      error: ({ event }) =>
        (event as any)?.data?.error ??
        (event as any)?.error?.message ??
        (event as any)?.error?.errMsg ??
        JSON.stringify(event),
    }),
    assignCheckError: assign({
      error: ({ event }) =>
        (event as any)?.data?.error ??
        (event as any)?.error?.message ??
        (event as any)?.error?.errMsg ??
        JSON.stringify(event),
    }),
    assignForgetError: assign({
      error: ({ event }) =>
        (event as any)?.data?.error ??
        (event as any)?.error?.message ??
        (event as any)?.error?.errMsg ??
        JSON.stringify(event),
    }),
    assignInvokeError: assign({
      error: ({ event }) => {
        const e = (event as any)?.error;
        return e?.message || e?.errMsg || JSON.stringify(e) || 'Unknown error';
      },
    }),

    // --- 发现设备记录 ---
    addDiscoveredDeviceAction: assign({
      discoveredDevices: ({ context, event }) => {
        const device = (event as any)?.data?.device;
        if (!device?.deviceId) {
          console.warn('[BLE FSM] DEVICE_DISCOVERED payload missing deviceId, dropped:', (event as any)?.data);
          return context.discoveredDevices;
        }
        return { ...context.discoveredDevices, [device.deviceId]: device };
      },
      lastScannedDevice: ({ event }) => {
        const device = (event as any)?.data?.device ?? null;
        return device?.deviceId ? device : null;
      },
    }),
  },
});

/* ----------------------------------------------------------------------------
 * 桥接：把总线事件送到 Actor（幂等）
 * --------------------------------------------------------------------------*/
let _actor: ActorRefFrom<typeof machineWithImplementations> | null = null;
let _bridgeBound = false;
let _stateSub: { unsubscribe: () => void } | null = null;

export function startBleMachineBridge() {
  if (!_actor) {
    _actor = createActor(machineWithImplementations);
    _actor.start();
    console.log('[bleMachineBridge] BLE machine started with state:', _actor.getSnapshot().value);
    if (!_stateSub) _stateSub = _actor.subscribe((s: any) => console.log('[BLE FSM] state ->', s.value));
  }
  if (!_bridgeBound) {
    _bridgeBound = true;

    // 命令 -> FSM
    eventBus.on('CMD:START_AUTO_CONNECT', () => {
      console.log('[bleBridge] CMD:START_AUTO_CONNECT');
      _actor!.send({ type: 'START_AUTO_CONNECT' });
    });
    eventBus.on('CMD:MANUAL_SCAN', (payload?: any) => {
      console.log('[bleBridge] CMD:MANUAL_SCAN');
      _actor!.send({ type: 'MANUAL_SCAN', data: payload ?? {} });
    });
    eventBus.on('CMD:CONNECT_DEVICE', ({ deviceId }) => {
      console.log('[bleBridge] CMD:CONNECT_DEVICE', deviceId);
      if (deviceId) _actor!.send({ type: 'CONNECT', data: { deviceId } });
    });
    eventBus.on('CMD:DISCONNECT_DEVICE', ({ deviceId }) => {
      console.log('[bleBridge] CMD:DISCONNECT_DEVICE', deviceId);
      if (deviceId) _actor!.send({ type: 'DISCONNECT', data: { deviceId } });
    });
    eventBus.on('CMD:FORGET_DEVICE', ({ deviceId, position }) => {
      console.log('[bleBridge] CMD:FORGET_DEVICE', deviceId, position);
      if (deviceId != null && typeof position === 'number') {
        _actor!.send({ type: 'FORGET', data: { deviceId, position } });
      }
    });

    // 设备事件 -> FSM
    eventBus.on('EVT:DEVICE_DISCOVERED', (payload: any) => {
      const device = payload?.device ?? payload;
      if (device?.deviceId) _actor!.send({ type: 'DEVICE_DISCOVERED', data: { device } });
    });
    eventBus.on('EVT:DEVICE_CONNECTED', ({ deviceId }) => {
      _actor!.send({ type: 'DEVICE_CONNECTED', data: { deviceId } });
    });
    eventBus.on('EVT:DEVICE_DISCONNECTED', ({ deviceId }) => {
      _actor!.send({ type: 'DEVICE_DISCONNECTED', data: { deviceId } });
    });

    // 后端 API 结果事件 -> FSM（全局 on 已兜底）
    eventBus.on('EVT:ROC_INIT_DONE', () => _actor!.send({ type: 'ROC_INIT_DONE' }));
    eventBus.on('EVT:ROC_INIT_FAILED', ({ error }) =>
      _actor!.send({ type: 'ROC_INIT_FAILED', data: { error } })
    );
    eventBus.on('EVT:DEVICE_CHECK_SUCCESS', (dto) =>
      _actor!.send({ type: 'DEVICE_CHECK_SUCCESS', data: dto })
    );
    eventBus.on('EVT:DEVICE_CHECK_FAILED', ({ error }) =>
      _actor!.send({ type: 'DEVICE_CHECK_FAILED', data: { error } })
    );
    eventBus.on('EVT:FORGET_DONE', ({ deviceId, position }) => {
      _actor!.send({ type: 'FORGET_DONE', data: { deviceId, position } });
    });
    eventBus.on('EVT:FORGET_FAILED', ({ deviceId, position, error }) => {
      _actor!.send({ type: 'FORGET_FAILED', data: { deviceId, position, error } });
    });
  }
  return _actor!;
}

export function getBleActor() { return _actor; }
