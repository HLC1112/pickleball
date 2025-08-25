import { computed } from 'vue';
import { useBluetoothStore, type ColorOption } from '@/U4_stores/Y_3';
import { storeToRefs } from 'pinia';

export function useColorStore() {
  const btStore = useBluetoothStore();
  const { availableColors, leftDevice } = storeToRefs(btStore);

  const colorOptions = computed<ColorOption[]>(() => availableColors.value);

  // 下拉显示的列表：用 colorCode（即 'Orange'、'Pink'）
  const colorList = computed<string[]>(() => colorOptions.value.map(c => c.colorCode));

  // 当前已选 colorCode（从设备状态读）
  const selectedCode = computed(() => leftDevice.value.colorCode || '');

  // 根据 colorCode 定位索引
  const selectedIndex = computed(() => {
    const idx = colorList.value.findIndex(code => code === selectedCode.value);
    return idx > -1 ? idx : 0;
  });

  return {
    colorOptions,
    colorList,
    selectedCode,
    selectedIndex,
  };
}
