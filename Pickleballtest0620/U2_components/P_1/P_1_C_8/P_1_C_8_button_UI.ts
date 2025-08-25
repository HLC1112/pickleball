// U2_components/P_1/P_1_C_8/P_1_C_8_button_UI.ts

import { computed, CSSProperties } from 'vue';
import { useViewportScaler } from '../../../U7_utils/Z_1';

export function useDialogStyle() {
  // 1. 仍然使用缩放工具获取缩放样式
  const { pageStyle: scalingStyle } = useViewportScaler(393, 596);

  const dialogStyle = computed((): CSSProperties => {
    // 2. 从缩放样式中提取出 transform 的值
    const scaleTransform = (scalingStyle.value as CSSProperties).transform || '';


    return {
      // 4. 定位到屏幕的正中心
      position: 'absolute',
      top: '290px',
      left: '0px',
      background: 'linear-gradient(180deg, rgba(255,173,76,1) 4%, rgba(108,108,108,0.9) 99%)',
      zIndex: 3,
    };
  });

  return {
    dialogStyle,
  };
}