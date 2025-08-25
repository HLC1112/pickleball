// ===================================================================
// FILE: U7_utils/U_04_AudioPool.ts (已修复)
// ===================================================================
/**
 * 音频实例池，用于复用 uni.createInnerAudioContext() 创建的音频实例
 */
export class AudioPool {
  private poolSize: number;
  private pool: UniApp.InnerAudioContext[];

  constructor(poolSize = 3) {
    this.poolSize = poolSize;
    this.pool = [];
    for (let i = 0; i < poolSize; i++) {
      const audio = uni.createInnerAudioContext();
      audio.autoplay = false;
      this.pool.push(audio);
    }
  }

  acquire(): UniApp.InnerAudioContext {
    if (this.pool.length > 0) {
      console.log(`[AudioPool] 从池中获取实例，剩余 ${this.pool.length - 1} 个`);
      return this.pool.pop() as UniApp.InnerAudioContext;
    }
    console.warn('[AudioPool] 池已空，创建新实例');
    const audio = uni.createInnerAudioContext();
    audio.autoplay = false;
    return audio;
  }

  release(audioInstance: UniApp.InnerAudioContext): void {
    // ★★★ 关键修复：在操作前检查 audioInstance 是否存在 ★★★
    if (!audioInstance) {
        console.warn("[AudioPool] Attempted to release a null/undefined audio instance.");
        return;
    }

    try {
      audioInstance.stop();
      audioInstance.src = '';
    } catch (e) {
      console.error('清理音频实例错误:', e);
      // 即使清理失败，也尝试销毁它，避免留下坏的实例
      try {
        audioInstance.destroy();
      } catch (destroyError) {
        // ignore
      }
      return; // 不再归还到池中
    }

    if (this.pool.length < this.poolSize) {
      this.pool.push(audioInstance);
      console.log(`[AudioPool] 实例已归还，池中现有 ${this.pool.length} 个`);
    } else {
      audioInstance.destroy();
      console.log('[AudioPool] 池已满，销毁实例');
    }
  }
}