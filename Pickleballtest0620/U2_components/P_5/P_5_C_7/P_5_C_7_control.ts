// U2_components/P_5/P_5_C_7/P_5_C_7_control.ts
import { reactive, onMounted, watch } from 'vue';
import { IProps, initialState } from './P_5_C_7_STATE';
import { useApi } from './P_5_C_7_U3_API';
import { useStore } from './P_5_C_7_U4_STORE';
import { useDomain } from './P_5_C_7_U9_DOMAIN'; // 1. 导入 Domain hook

export function useControl(props: IProps, emit: any) {
  const state = reactive(initialState);
  const { getBatteryThreshold } = useApi();
  const { updateBatteryAlarm } = useStore();
  const { formatAsPercentage } = useDomain(); // 2. 获取格式化函数

  const updateValue = (newIndex: number) => {
    if (newIndex >= 0 && newIndex < state.options.length) {
      state.currentIndex = newIndex;
      const newValue = state.options[state.currentIndex];
      
      // 3. 同时更新原始数值和用于显示的字符串
      state.currentValue = newValue;
      state.displayValue = formatAsPercentage(newValue);

      // 发送给 store 和父组件的仍然是原始数字
      updateBatteryAlarm(newValue);
      emit('update:currentValue', newValue);
    }
  };

  const increase = () => {
    const nextIndex = (state.currentIndex + 1) % state.options.length;
    updateValue(nextIndex);
  };

  const decrease = () => {
    const prevIndex = (state.currentIndex - 1 + state.options.length) % state.options.length;
    updateValue(prevIndex);
  };
  
  onMounted(async () => {
    emit('get_battery_threshold');
    const thresholds = await getBatteryThreshold();
    state.options = thresholds;
    
    let initialIndex = thresholds.indexOf(0.25);
    if (props.currentValue && thresholds.includes(props.currentValue)) {
      initialIndex = thresholds.indexOf(props.currentValue);
    }
    
    updateValue(initialIndex);
  });

  watch(() => props.currentValue, (newValue) => {
    if (newValue !== undefined && state.options.includes(newValue)) {
      const newIndex = state.options.indexOf(newValue);
      if (newIndex !== state.currentIndex) {
        updateValue(newIndex);
      }
    }
  });

  return {
    state,
    increase,
    decrease,
  };
}