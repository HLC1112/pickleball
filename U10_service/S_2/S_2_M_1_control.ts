/*
================================================================================
| 1.1 (新建)
| FILE: src/U10_services/S_2/S_2_M_1_control.ts
| 职责: 音频核心控制器。管理音频实例池和播放队列，封装了所有底层播放逻辑。
|       (此文件整合了旧的 U7_utils/U_04_AudioPool.ts 和 U7_utils/U_04_audioPlayer.ts 的功能)
================================================================================
*/

// --- Audio Pool Class ---
/**
 * 音频实例池，用于复用 uni.createInnerAudioContext() 创建的音频实例
 */
class AudioPool {
    private poolSize: number;
    private pool: UniApp.InnerAudioContext[];

    constructor(poolSize = 3) {
        this.poolSize = poolSize;
        this.pool = [];
        // 预先创建指定数量的实例
        for (let i = 0; i < poolSize; i++) {
            const audio = uni.createInnerAudioContext();
            audio.autoplay = false;
            this.pool.push(audio);
        }
    }

    /**
     * 获取一个可用的音频实例
     */
    acquire(): UniApp.InnerAudioContext {
        if (this.pool.length > 0) {
            return this.pool.pop() as UniApp.InnerAudioContext;
        }
        // 如果池中无可用实例，则新创建一个
        const audio = uni.createInnerAudioContext();
        audio.autoplay = false;
        return audio;
    }

    /**
     * 释放一个音频实例，将其归还到池中
     * 关键修复：先 stop，再把 src 清空，确保下次复用不会残留同一路径导致 onEnded 不触发
     */
    release(audioInstance: UniApp.InnerAudioContext): void {
        try {
            audioInstance.stop();
            audioInstance.src = ''; // **** 修复点：重置 src ****
        } catch (e) {
            console.error('清理音频实例错误:', e);
        }

        if (this.pool.length < this.poolSize) {
            this.pool.push(audioInstance);
        } else {
            // 池满则销毁，避免内存占用过多
            audioInstance.destroy();
        }
    }
}


/**
 * 播放音频序列的工具函数（使用实例池）
 * 关键修复：若连续播放同一个文件，使用全新 InnerAudioContext，
 * 避免某些平台复用实例时 onEnded 不回调的 BUG。
 */
export function playAudioSequence(
  audioPaths: string[],
  { delay = 300, onComplete }: { delay?: number; onComplete?: () => void } = {}
): { cancel: () => void } | undefined {
  // 🚫 过滤空白项
  const queue = (audioPaths || []).map(s => String(s || '').trim()).filter(Boolean);
  if (queue.length === 0) return;

  let cancelled = false;
  let currentIndex = 0;
  let currentAudioInstance: UniApp.InnerAudioContext | null = null;
  const pool = new AudioPool(3);
  let currentTimeout: ReturnType<typeof setTimeout> | null = null;

  let lastPlayedPath = '';

  // 引用以便解绑
  let onCanplayHandler: () => void;
  let onEndedHandler: () => void;
  let onErrorHandler: (err: any) => void;

  const clearListeners = (): void => {
    try { currentAudioInstance!.offCanplay(onCanplayHandler); } catch {}
    try { currentAudioInstance!.offEnded(onEndedHandler); } catch {}
    try { currentAudioInstance!.offError(onErrorHandler); } catch {}
  };

  const cancel = (): void => {
    cancelled = true;
    if (currentTimeout !== null) clearTimeout(currentTimeout);

    if (currentAudioInstance) {
      try { currentAudioInstance.stop(); } catch {}
      clearListeners();
      pool.release(currentAudioInstance);
    }
    console.log('播放序列已取消');
  };

  const playNext = (): void => {
    if (cancelled) return;
    if (currentIndex >= queue.length) {
      console.log('所有音频播放完毕');
      onComplete?.();
      return;
    }

    const currentPath = queue[currentIndex];

    // 同文件名连续播放 → 用全新实例，避免某些平台 onEnded 不触发
    if (currentPath === lastPlayedPath) {
      currentAudioInstance = uni.createInnerAudioContext();
      currentAudioInstance.autoplay = false;
    } else {
      currentAudioInstance = pool.acquire();
    }

    // 准备两个兜底候选
    const lowerCandidate = (() => {
      const i = currentPath.lastIndexOf('/');
      if (i === -1) return currentPath.toLowerCase();
      return currentPath.slice(0, i + 1) + currentPath.slice(i + 1).toLowerCase();
    })();
    const fallbackCandidate = currentPath.replace(/\/(USM1|SPM1|USF1|SPF1)\//i, '/USM1/');

    let triedLower = false;
    let triedFallback = false;

    let finished = false;

    onCanplayHandler = (): void => {
      if (cancelled || finished) return;
      console.log('音频数据加载完毕，开始播放:', currentPath);
      currentTimeout = setTimeout(() => {
        if (!cancelled) currentAudioInstance!.play();
      }, 50);
    };

    onEndedHandler = (): void => {
      if (finished) return;
      finished = true;
      console.log('音频播放结束:', currentPath);
      clearListeners();
      pool.release(currentAudioInstance!);
      lastPlayedPath = currentPath;
      currentIndex++;
      currentTimeout = setTimeout(playNext, delay);
    };

    onErrorHandler = (err: any): void => {
      if (finished) return;

      // 1) 小写重试一次
      if (!triedLower && lowerCandidate !== currentPath) {
        triedLower = true;
        console.warn('播放失败，尝试小写重试 →', lowerCandidate, err);
        clearListeners();
        try { currentAudioInstance!.stop(); } catch {}
        currentAudioInstance!.src = lowerCandidate;
        bindAndPlay();
        return;
      }

      // 2) 语音包回退到 USM1 再试一次
      if (!triedFallback && fallbackCandidate !== currentPath) {
        triedFallback = true;
        console.warn('播放失败，尝试回退 USM1 →', fallbackCandidate, err);
        clearListeners();
        try { currentAudioInstance!.stop(); } catch {}
        currentAudioInstance!.src = fallbackCandidate;
        bindAndPlay();
        return;
      }

      // 两次兜底都失败 → 跳过当前条目，不中止整段
      finished = true;
      console.error('播放音频失败，已跳过:', currentPath, err);
      clearListeners();
      pool.release(currentAudioInstance!);
      lastPlayedPath = currentPath;
      currentIndex++;
      currentTimeout = setTimeout(playNext, delay);
      // 注意：此处不调用 onComplete()，让队列继续
    };

    const bindAndPlay = () => {
      try { currentAudioInstance!.offCanplay(onCanplayHandler); } catch {}
      try { currentAudioInstance!.offEnded(onEndedHandler); } catch {}
      try { currentAudioInstance!.offError(onErrorHandler); } catch {}

      currentAudioInstance!.onCanplay(onCanplayHandler);
      currentAudioInstance!.onEnded(onEndedHandler);
      currentAudioInstance!.onError(onErrorHandler);
      // 触发播放流程（等待 canplay，再 play）
    };

    currentAudioInstance.src = currentPath;
    console.log('播放音频:', currentPath);
    bindAndPlay();
  };

  playNext();
  return { cancel };
}
