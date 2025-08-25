/*
================================================================================
| 修改: C:\...\U10_service\S_2\S_2_M_0_boot.ts
| 职责: 修正启动逻辑，增加下载前弹窗确认。
| v2: + 请求体加入 deviceId/platform，与请求头并存；+ trace；+ 完整打印请求头；
|     + message 用黑色半透明 toast 展示（自动消失）。
================================================================================
*/
import { watch } from 'vue';
import { useUserStore } from '@/U4_stores/Y_1';
import { useP_7_store_3Store } from '@/U4_stores/Y_7';
import { audioStoreAdapter } from './S_2_M_2_U4_store';
import { playAudioSequence } from './S_2_M_1_control';
import { CICDReporter } from '@/U7_utils/cicd_reporter';

const RESOURCE_API_URL = 'https://pietest.funtimepb.com/v2/APP/CheckResourceVersion';

// 与后端 APPID 一致（用于 deviceId 回退值）
const BACKEND_APP_ID_FALLBACK = '2154411f-a9a1-451e-9b92-d8db15037faf';
const APP_UUID = '__UNI__44222DD';

/* ------------------------------ 本地日志工具（未脱敏，多行 JSON） ------------------------------ */
function dumpJSON(name: string, val: any) {
  try {
    console.log(`${name}(JSON)=\n` + JSON.stringify(val, null, 2));
  } catch {
    console.log(name + '=', val);
  }
}
function has(fn: any) { return typeof fn === 'function'; }
function openGroup(label: string) { if (has((console as any).groupCollapsed)) (console as any).groupCollapsed(label); else console.log(label); }
function closeGroup() { if (has((console as any).groupEnd)) (console as any).groupEnd(); }

/* ------------------------------ 生成 traceId（并在头/体携带） ------------------------------ */
function genTraceForResourceCheck() {
  const traceKey = 'post_app_checkresourceversion';
  // 复用 CICDReporter trace 能力；若不可用，则退回自造 traceId
  try {
    const t = CICDReporter.getTrace?.(traceKey);
    if (t) return { traceKey, traceId: t };
  } catch {}
  const rand = Math.random().toString(36).slice(2, 6);
  const traceId = `${traceKey}-req_${rand}_${Date.now().toString(36)}`;
  return { traceKey, traceId };
}

/**
 * 启动并初始化整个音频服务
 */
export function bootAudioService() {
  console.log('[S2_Boot] Starting Audio Service boot sequence...');

  const gameStore = useP_7_store_3Store();
  const userStore = useUserStore();

  let currentAudioTask: { cancel: () => void } | undefined = undefined;

  watch(
    () => gameStore.audioSequence,
    (newSequence, oldSequence) => {
      if (newSequence && newSequence.length > 0 && JSON.stringify(newSequence) !== JSON.stringify(oldSequence)) {
        console.log('[S2_Boot] Detected audioSequence change, triggering audio control:', newSequence);

        if (currentAudioTask) {
          currentAudioTask.cancel();
        }

        currentAudioTask = playAudioSequence(newSequence, {
          onComplete: () => {
            console.log('[S2_Boot] Audio task completed. Clearing task reference.');
            currentAudioTask = undefined;
            gameStore.clearAudioSequence();
          }
        });
      }
    },
    { deep: true }
  );
  console.log('[S2_Boot] Audio service is now watching gameStateStore for changes.');

  watch(
    () => userStore.userId,
    (newUserId, oldUserId) => {
      if (newUserId && !oldUserId) {
        console.log(`[S2_Boot] User logged in with ID: ${newUserId}. Triggering resource check.`);
        checkAudioResources(newUserId);
      }
    },
    { immediate: true }
  );
}

/**
 * 检查音频资源的独立函数
 * 变更点：
 *  - 请求体增加 deviceId / platform / _traceId / _traceKey / _origin（与请求头并存）
 *  - 请求头完整打印（未脱敏、多行 JSON）
 *  - 响应 message 用黑色半透明 toast 展示（自动消失）
 */
async function checkAudioResources(funTimeID: string) {
  if (!funTimeID) {
    console.warn('[S2_Boot] checkAudioResources called without funTimeID. Skipping.');
    return;
  }

  // ---- 收集 deviceId / platform / token / userId（与 apiClient 逻辑保持一致） ----
  let deviceId = BACKEND_APP_ID_FALLBACK;
  let platform = 'H5';
  try {
    const sys = uni.getSystemInfoSync?.();
    deviceId = ((sys as any)?.deviceId) || BACKEND_APP_ID_FALLBACK;
    platform = (sys?.platform ? String(sys.platform) : 'H5');
  } catch {
    deviceId = BACKEND_APP_ID_FALLBACK;
    platform = 'H5';
  }

  const userStore = useUserStore();
  const rawToken = userStore.authToken || '';
  const userIdStr = (userStore.userId ? String(userStore.userId) : '0');
  const bearer = rawToken ? (rawToken.startsWith('Bearer ') ? rawToken : `Bearer ${rawToken}`) : '';

  // ---- 生成 traceId / traceKey，并携带在头与体 ----
  const { traceKey, traceId } = genTraceForResourceCheck();

  // ---- 当前版本缓存 ----
  const currentVersion = uni.getStorageSync('audio_resource_version') || {
    resourceVersionID: 0,
    versionCode: ""
  };

  try {
    // ---- 请求头，与 apiClient 对齐，并“未脱敏”打印 ----
    const headers: Record<string, any> = {
      'Content-Type': 'application/json',
      'X-Device-ID': deviceId,
      'X-Platform': platform,
      'Authorization': bearer,       // 可能为空字符串
      'AuthToken': rawToken,         // 裸 token
      'X-Auth-Token': rawToken,      // 裸 token（兼容后端）
      'X-User-ID': userIdStr,
      'X-Trace-Id': traceId,
    };

    // ---- 请求体：加入 deviceId / platform / _traceId / _traceKey / _origin（与 FunTimeID 等并存） ----
    const requestData = {
      FunTimeID: funTimeID,
      currentResourceVersionID: currentVersion.resourceVersionID,
      currentVersionCode: currentVersion.versionCode,
      deviceId,                      // ★ 新增：Body 中也带 deviceId
      platform,                      // ★ 新增：Body 中也带 platform
      _traceId: traceId,             // ★ 新增：trace 元数据（便于后端串联）
      _traceKey: traceKey,
      _origin: { module: 'src/U10_service/S_2/S_2_M_0_boot.ts', fn: 'checkAudioResources' },
    };

    // ---- 控制台分组日志（完整未脱敏、多行 JSON） ----
    const t0 = (typeof performance !== 'undefined' && typeof performance.now === 'function') ? performance.now() : Date.now();
    const titleBase = `[ResourceCheck] POST /APP/CheckResourceVersion (traceId=${traceId})`;
    openGroup(`${titleBase} ▶ Request`);
    console.log('URL    =', RESOURCE_API_URL);
    dumpJSON('HEADERS', headers);
    dumpJSON('BODY', requestData);
    closeGroup();

    // ---- 发送请求（仍使用 uni.request；不新增文件） ----
    const res = await uni.request({
      url: RESOURCE_API_URL,
      method: 'POST',
      header: headers,
      data: requestData
    });

    const t1 = (typeof performance !== 'undefined' && typeof performance.now === 'function') ? performance.now() : Date.now();
    const dur = (t1 - t0).toFixed(1);

    // ---- 打印响应（完整） ----
    openGroup(`${titleBase} ◀ Response (${dur}ms)`);
    console.log('status =', res.statusCode);
    dumpJSON('data', res.data);
    closeGroup();

    const data = res.data as any;

    // ★ 无论是否需要下载，先把后端返回的 message 用“黑色半透明 toast”展示（自动消失）
    try {
      const msgForToast = String(data?.message ?? '').trim();
      if (msgForToast) {
        uni.showToast({ title: msgForToast, icon: 'none', duration: 2500 });
      }
    } catch {}

    if (res.statusCode >= 200 && res.statusCode < 300 && data && data.needDownload === 'Y') {
      // 下载前弹窗确认（保留你的原有流程）
      uni.showModal({
        title: 'Update Tips',
        content: 'A new voice resource pack has been found. Do you want to download it immediately?',
        success: (modalRes) => {
          if (modalRes.confirm) {
            console.log('[S2_Boot] User confirmed download. Starting...');
            downloadAndUnzip(data);
          } else {
            console.log('[S2_Boot] User cancelled download.');
          }
        }
      });
    } else {
      console.log('[S2_Boot] Audio resources are up to date or no download needed.');
    }

  } catch (error: any) {
    // 失败也 toast 一下
    try {
      const errMsg = error?.message || 'Failed to check audio resources';
      uni.showToast({ title: errMsg, icon: 'none', duration: 2500 });
    } catch {}
    console.error('[S2_Boot] Failed to check for audio resources:', error);
  }
}

async function downloadAndUnzip(resourceInfo: any) {
  try {
    uni.showLoading({ title: '正在下载资源...' });
    const { statusCode, tempFilePath } = await uni.downloadFile({
      url: resourceInfo.downloadUrl
    });
    if (statusCode !== 200) throw new Error(`Download failed: ${statusCode}`);
    console.log('[S2_Boot] Download success 👉', tempFilePath);

    uni.showLoading({ title: '正在应用更新...' });
    const docPath     = plus.io.convertLocalFileSystemURL('_doc/');
    const targetPath  = `${docPath}static/audio/`;
    await ensureDirRecursive('static/audio');

    await new Promise<void>((resolve, reject) => {
      plus.zip.decompress(
        tempFilePath,
        targetPath,
        () => { console.log('[S2_Boot] Unzip success 👉', targetPath); resolve(); },
        (err) => { console.error('[S2_Boot] Unzip failed', err); reject(err); }
      );
    });

    const indexEntry = await getFileEntry(`${targetPath}index.json`);
    const indexJson  = await readAsText(indexEntry);
    const indexData  = JSON.parse(indexJson);
    if (indexData?.Voices) {
      audioStoreAdapter.updateVoiceOptions(indexData.Voices);
    }

    uni.setStorageSync('audio_resource_version', {
      resourceVersionID: resourceInfo.resourceVersionID,
      versionCode      : resourceInfo.versionCode
    });

    uni.hideLoading();
    const readySound = `${targetPath}${audioStoreAdapter.getCurrentVoice()}/connected.mp3`;
    playAudioSequence([readySound]);

  } catch (err) {
    uni.hideLoading();
    uni.showToast({ title: '资源更新失败', icon: 'none' });
    console.error('[S2_Boot] Failed to download / unzip audio files:', err);
  }
}

/* ---------- HTML5+ 辅助函数 ---------- */
function ensureDirRecursive(relativePath: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const parts = relativePath.split('/').filter(p => p);
    plus.io.resolveLocalFileSystemURL('_doc/', (rootEntry) => {
      let currentEntry = rootEntry as plus.io.DirectoryEntry;
      function createNextPart(index: number) {
        if (index >= parts.length) {
          resolve();
          return;
        }
        const part = parts[index];
        currentEntry.getDirectory(part, { create: true },
          (dirEntry) => {
            currentEntry = dirEntry;
            createNextPart(index + 1);
          },
          (err) => reject(new Error(`Failed to create directory ${part}: ${err.message}`))
        );
      }
      createNextPart(0);
    }, (err) => reject(new Error(`Failed to resolve _doc/ root: ${err.message}`)));
  });
}

function getFileEntry(filePath: string): Promise<plus.io.FileEntry> {
  return new Promise((resolve, reject) => {
    plus.io.resolveLocalFileSystemURL(filePath,
      (entry) => resolve(entry as plus.io.FileEntry),
      (err) => reject(new Error(`Resolve file entry error: ${err.message}`))
    );
  });
}

function readAsText(entry: plus.io.FileEntry): Promise<string> {
  return new Promise((resolve, reject) => {
    entry.file((file: plus.io.File) => {
      const reader = new plus.io.FileReader();
      reader.onloadend = (e) => resolve(e.target.result as string);
      reader.onerror = (e) => reject(new Error(`File reader error: ${e.target.error?.message}`));
      reader.readAsText(file, 'utf-8');
    }, (err) => reject(new Error(`Get file error: ${err.message}`)));
  });
}
