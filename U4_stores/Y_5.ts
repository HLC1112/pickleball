// ===================================================================
// FILE: src/U4_stores/Y_5.ts
// 职责：保存设置页数据；useStorage 持久化到本地（点击 Save 后调用）
// ===================================================================
import { defineStore } from 'pinia';
import { useStorage } from '@vueuse/core';

type SettingPayload = Partial<{
  funTimeId: string;
  voiceOptions: string[];
  currentVoice: string;

  // Allsettings 相关
  scoreFormat: string;   // 'cs' | 'rs' | 'sg' | 'ssg'
  playTo: number;        // 7 | 9 | 11 | ...
  winBy: number;         // 1 | 2
  capPoints: number;     // 0 | 2 | 4 | 6   (0 表示 No Cap)
  freeze: boolean;       // yes/no -> y/n
  changeEnds: boolean;   // yes/no -> y/n
  maskInput: number;     // 0 | 1 | 3 | 5
  batteryAlarm: number;  // 10 | 25 | 50
  experience: number;    // 1 | 2 | 3
  lockRoc: boolean;      // 预留
}>;

export const useSettingStore = defineStore('settingStore', () => {
  // 持久化到本地存储
  const funTimeId     = useStorage<string>('setting:funTimeId', '');
  const voiceOptions  = useStorage<string[]>('setting:voiceOptions', []);
  const currentVoice  = useStorage<string>('setting:currentVoice', '');

  // Allsettings
  const scoreFormat   = useStorage<string>('setting:scoreFormat', 'cs');
  const playTo        = useStorage<number>('setting:playTo', 7);
  const winBy         = useStorage<number>('setting:winBy', 1);
  const capPoints     = useStorage<number>('setting:capPoints', 0); // 0=No Cap
  const freeze        = useStorage<boolean>('setting:freeze', false);
  const changeEnds    = useStorage<boolean>('setting:changeEnds', false);
  const maskInput     = useStorage<number>('setting:maskInput', 0);
  const batteryAlarm  = useStorage<number>('setting:batteryAlarm', 10);
  const experience    = useStorage<number>('setting:experience', 1);
  const lockRoc       = useStorage<boolean>('setting:lockRoc', false);

  /** 批量更新（业务内部使用） */
  function updateSettings(payload: SettingPayload) {
    if (payload.funTimeId !== undefined)    funTimeId.value = payload.funTimeId;
    if (payload.voiceOptions !== undefined) voiceOptions.value = payload.voiceOptions;
    if (payload.currentVoice !== undefined) currentVoice.value = payload.currentVoice;

    if (payload.scoreFormat !== undefined)  scoreFormat.value = String(payload.scoreFormat);
    if (payload.playTo !== undefined)       playTo.value = Number(payload.playTo);
    if (payload.winBy !== undefined)        winBy.value = Number(payload.winBy);
    if (payload.capPoints !== undefined)    capPoints.value = Number(payload.capPoints);
    if (payload.freeze !== undefined)       freeze.value = !!payload.freeze;
    if (payload.changeEnds !== undefined)   changeEnds.value = !!payload.changeEnds;
    if (payload.maskInput !== undefined)    maskInput.value = Number(payload.maskInput);
    if (payload.batteryAlarm !== undefined) batteryAlarm.value = Number(payload.batteryAlarm);
    if (payload.experience !== undefined)   experience.value = Number(payload.experience);
    if (payload.lockRoc !== undefined)      lockRoc.value = !!payload.lockRoc;
  }

  /** 将 /UI/Questions/Allsettings 选中的答案字典映射到本地字段（并打印真正写入的值） */
  function updateFromDynamicSettings(answers: Record<string, string>) {
    console.log('[settingStore] Incoming codeMap (qCode -> answerCode):', answers);

    const get = (k: string) => answers[k];
    const toNum = (v: unknown) => Number(v);
    const toYN = (v: unknown) => String(v ?? '').toLowerCase() === 'y';

    // —— 映射 & 赋值 ——
    if (get('ScoreFormat') !== undefined) scoreFormat.value = String(get('ScoreFormat'));
    if (get('Playto')      !== undefined) playTo.value      = toNum(get('Playto'));
    if (get('WinBy')       !== undefined) winBy.value       = toNum(get('WinBy'));
    if (get('Capat')       !== undefined) capPoints.value   = toNum(get('Capat')); // 0=No Cap

    if (get('Freeze')      !== undefined) freeze.value      = toYN(get('Freeze'));
    if (get('ChangeEnds')  !== undefined) changeEnds.value  = toYN(get('ChangeEnds'));

    if (get('MaskInput')   !== undefined) maskInput.value   = toNum(get('MaskInput'));
    if (get('BatteryLow')  !== undefined) batteryAlarm.value = toNum(get('BatteryLow'));
    if (get('Experience')  !== undefined) experience.value  = toNum(get('Experience'));
    if (get('LockRoc')     !== undefined) lockRoc.value     = toYN(get('LockRoc'));

    // —— 打印真正写入（已类型化后的）持久化数据快照 ——
    const snapshot = {
      scoreFormat: scoreFormat.value,
      playTo:      playTo.value,
      winBy:       winBy.value,
      capPoints:   capPoints.value,
      freeze:      freeze.value,
      changeEnds:  changeEnds.value,
      maskInput:   maskInput.value,
      batteryAlarm:batteryAlarm.value,
      experience:  experience.value,
      lockRoc:     lockRoc.value,
    };
    console.log('[settingStore] Persisted snapshot (after normalization):', snapshot);
  }

  return {
    // state
    funTimeId, voiceOptions, currentVoice,
    scoreFormat, playTo, winBy, capPoints, freeze, changeEnds,
    maskInput, batteryAlarm, experience, lockRoc,

    // actions
    updateSettings,
    updateFromDynamicSettings,
  };
});
