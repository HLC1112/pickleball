// 文件： U_04_audioManager.ts
// 功能：1) 过滤无效音频路径
//      2) 取消上一播放任务
//      3) 启动顺序播放逻辑

import { playAudioSequence } from './U_04_audioPlayer';

// 用于存储当前正在播放的任务
let currentAudioTask: { cancel: () => void } | null = null;

/**
 * 检查并过滤掉无效路径（简单判断 .mp3 且非空）
 * @param paths - 原始路径数组
 * @returns 有效路径数组
 */
function validateAudioPaths(paths: string[]): string[] {
  return paths.filter((path) => {
    const parts = path.split('/');
    const filename = parts[parts.length - 1];
    return !!filename && filename.endsWith('.mp3');
  });
}

/**
 * 仅处理音频播放任务
 * @param audioSequence 后端返回的音频路径数组
 */
export function handleAudioSequence(audioSequence: string[]): void {
  // 1. 路径过滤，避免传入空字符串或非 mp3 导致报错
  const validPaths = validateAudioPaths(audioSequence);

  // 2. 如果有上一次任务，先取消
  if (currentAudioTask) {
    currentAudioTask.cancel();
  }

  // 3. 启动新的顺序播放
  currentAudioTask = playAudioSequence(validPaths);
}
