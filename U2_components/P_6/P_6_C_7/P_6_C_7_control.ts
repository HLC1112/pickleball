import { useColorStore } from './P_6_C_7_U4_STORE';
import { handleColorSelection } from '@/U9_domain/U9_0_adaper/hardware/updateColor';

export function useControl() {
  const { colorOptions, colorList, selectedCode, selectedIndex } = useColorStore();

  const handleSelect = (e: any) => {
    const newIndex = Number(e?.detail?.value ?? 0);
    const selectedOption = colorOptions.value[newIndex];
    if (!selectedOption) return;

    if (selectedOption.colorCode !== selectedCode.value) {
      console.log('[P_6_C_7] selected colorCode =', selectedOption.colorCode);
      handleColorSelection({
        position: 2,
        colorCode: selectedOption.colorCode,
      });
    }
  };

  return {
    colorList,
    selectedDisplay: selectedCode,
    selectedIndex,
    handleSelect,
  };
}