import { computed } from 'vue';
import { useBluetoothStore, type ColorOption } from '@/U4_stores/Y_3';
import { storeToRefs } from 'pinia';

export function useColorStore() {
  const btStore = useBluetoothStore();
  const { availableColors, rightDevice } = storeToRefs(btStore);

  const colorOptions = computed<ColorOption[]>(() => availableColors.value);
  const colorList = computed<string[]>(() => colorOptions.value.map(c => c.colorCode));

  const selectedCode = computed(() => rightDevice.value.colorCode || '');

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
