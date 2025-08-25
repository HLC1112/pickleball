/**
 * “更新颜色”事件适配层（参数 colorCode = 颜色名称，如 "Pink","Orange"）
 */
import { eventBus } from '@/U15_event_bus/event_bus';
import { useBluetoothStore } from '@/U4_stores/Y_3';

/** 更新颜色 DTO */
export interface UpdateColorDTO {
  position: 1 | 2;
  colorCode: string; // 名称
}

function normalizeName(name: string): string {
  return String(name || '')
    .replace(/\s+Team$/i, '')   // 去掉 ' Team'
    .trim();
}

export function handleColorSelection(dto: UpdateColorDTO) {
  const store = useBluetoothStore();
  const position = dto.position;
  const colorCode = normalizeName(dto.colorCode);

  const found = store.availableColors.find(c => normalizeName(c.colorCode) === colorCode);
  if (!found) {
    console.error('[Adapter/updateColor] invalid colorCode:', dto.colorCode);
    return;
  }

  console.log('[Adapter/updateColor] emit CMD:UPDATE_TEAM_COLOR', { position, colorCode });
  eventBus.emit('CMD:UPDATE_TEAM_COLOR', { position, colorCode });
}