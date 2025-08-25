// ===================================================================
// FILE: src/U7_utils/audio_resolver.ts (新文件)
// 职责: 提供一个中央集权的函数，用于解析和构建音频文件的正确播放路径。
// ===================================================================

const AUDIO_EXT_RE = /\.(mp3|wav|aac|m4a|ogg)$/i;

/**
 * 解析服务器返回的 playAudio 字段，并将其转换为可在 uni-app 原生环境中播放的完整相对路径。
 * @param playAudioField - 来自 API 响应的原始 playAudio 字段 (可以是字符串或字符串数组)。
 * @param currentVoice - 当前选择的语音包 (例如 "USM1", "SPF1")。
 * @returns 一个包含完整、可播放路径的字符串数组 (例如 ["/static/audio/USM1/connected.mp3"])。
 */
export function resolveAudioPaths(
    playAudioField: string | string[] | null | undefined,
    currentVoice: string
): string[] {
    if (!playAudioField) return [];

    const rawItems = Array.isArray(playAudioField) ? playAudioField : [playAudioField];
    const tokens: string[] = [];

    for (const item of rawItems) {
        if (!item) continue;
        const s = String(item).trim();
        if (!s) continue;

        // 使用所有已知分隔符 (包括'/') 来拆分字符串
        const parts = s.split(/[;,|\/]/).map(p => p.trim()).filter(Boolean);

        for (const part of parts) {
            let filename = part;
            // 如果是纯数字，则映射为 "n{数字}.mp3"
            if (!isNaN(Number(filename))) {
                filename = `n${filename}.mp3`;
            } else if (!AUDIO_EXT_RE.test(filename)) {
                // 如果不包含扩展名，则自动添加 .mp3
                filename = `${filename}.mp3`;
            }
            tokens.push(filename);
        }
    }
    
    // 去重并构建最终的、带有前导斜杠的路径
    const uniqueFilenames = Array.from(new Set(tokens));
    return uniqueFilenames.map(name => `/static/audio/${currentVoice}/${name}`);
}