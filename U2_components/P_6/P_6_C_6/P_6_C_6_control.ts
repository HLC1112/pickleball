import { useColorStore } from './P_6_C_6_U4_STORE';
import { handleColorSelection } from '@/U9_domain/U9_0_adaper/hardware/updateColor';

export function useControl() {
  // 统一：显示与提交都按 colorCode（Orange/Pink/...）
  const { colorOptions, colorList, selectedCode, selectedIndex } = useColorStore();

  const handleSelect = (e: any) => {
    const newIndex = Number(e?.detail?.value ?? 0);
    const selectedOption = colorOptions.value[newIndex];
    if (!selectedOption) return;

    if (selectedOption.colorCode !== selectedCode.value) {
      console.log('[P_6_C_6] selected colorCode =', selectedOption.colorCode);
      handleColorSelection({
        position: 1,
        colorCode: selectedOption.colorCode, // 直接是名称，如 'Orange'
      });
    }
  };

  return {
    colorList,
    selectedDisplay: selectedCode, // 直接显示 colorCode
    selectedIndex,
    handleSelect,
  };
}