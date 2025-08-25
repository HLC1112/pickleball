// ===================================================================
// FILE: U7_utils/U_04_audioPlayer.ts (已修复)
// ===================================================================
import { AudioPool } from './U_04_AudioPool';

export function playAudioSequence(
  audioPaths: string[],
  delay = 300
): { cancel: () => void } {
  
  let state = {
    cancelled: false,
    currentIndex: 0,
    currentAudioInstance: null as UniApp.InnerAudioContext | null,
    pool: new AudioPool(3),
    currentTimeout: null as ReturnType<typeof setTimeout> | null,
    lastPlayedPath: '',
  };

  const cancel = (): void => {
    if (state.cancelled) return;
    state.cancelled = true;
    console.log('播放序列已取消');

    if (state.currentTimeout) clearTimeout(state.currentTimeout);
    
    if (state.currentAudioInstance) {
      const instanceToRelease = state.currentAudioInstance;
      state.currentAudioInstance = null; // 立即断开引用
      try {
        // 在取消时，我们不再需要精细地解绑单个事件，
        // 直接停止并销毁实例是更安全、更彻底的做法。
        instanceToRelease.stop();
        instanceToRelease.destroy();
      } catch (e) { /* 在取消时忽略错误 */ }
    }
  };

  const playNext = (): void => {
    if (state.cancelled || state.currentIndex >= audioPaths.length) {
      if (!state.cancelled) console.log('所有音频播放完毕');
      return;
    }

    const currentPath = audioPaths[state.currentIndex];
    
    if (currentPath === state.lastPlayedPath) {
      state.currentAudioInstance = uni.createInnerAudioContext();
    } else {
      state.currentAudioInstance = state.pool.acquire();
    }
    
    const instance = state.currentAudioInstance;
    if (!instance) { // 健壮性检查
        console.error("无法获取音频实例，跳过播放。");
        advanceToNext(null, currentPath); // 直接跳到下一个
        return;
    }
    instance.autoplay = false;
    instance.src = currentPath;
    console.log(`准备播放音频 (${state.currentIndex + 1}/${audioPaths.length}):`, currentPath);

    const onCanplayHandler = () => {
      if (state.cancelled || state.currentAudioInstance !== instance) return;
      console.log('音频数据加载完毕，开始播放:', currentPath);
      if(instance) {
        instance.play();
      }
    };

    const onEndedHandler = () => {
      if (state.cancelled || state.currentAudioInstance !== instance) return;
      console.log('音频播放结束:', currentPath);
      advanceToNext(instance, currentPath);
    };

    const onErrorHandler = (err: any) => {
      if (state.cancelled || state.currentAudioInstance !== instance) return;
      console.error(`播放音频失败: ${currentPath}`, err);
      if (instance) {
          instance.destroy(); // 销毁出错的实例
      }
      advanceToNext(null, currentPath); // 传递null因为实例已被销毁
    };

    const advanceToNext = (instanceToClean: UniApp.InnerAudioContext | null, pathPlayed: string) => {
        if (instanceToClean) {
            try { instanceToClean.offCanplay(onCanplayHandler); } catch(e){}
            try { instanceToClean.offEnded(onEndedHandler); } catch(e){}
            try { instanceToClean.offError(onErrorHandler); } catch(e){}
            state.pool.release(instanceToClean);
        }
        
        if(state.currentAudioInstance === instanceToClean) {
            state.currentAudioInstance = null;
        }

        state.lastPlayedPath = pathPlayed;
        state.currentIndex++;
        state.currentTimeout = setTimeout(playNext, delay);
    };

    instance.onCanplay(onCanplayHandler);
    instance.onEnded(onEndedHandler);
    instance.onError(onErrorHandler);
  };

  playNext();
  return { cancel };
}