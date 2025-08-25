import { appNavigate } from '../../../U5_router/U5_router'; // 确保导入您的路由服务
import type { ComputedRef } from 'vue';

// 【修改】让它接收 isDisabled 状态，以便在禁用时阻止导航
export function useComponentControl(
  emit: (event: 'click', ...args: any[]) => void, 
  isDisabled: ComputedRef<boolean>
) {

  const handleClick = (event: any) => {
    // 如果按钮是禁用状态，则直接返回，不执行任何操作
    if (isDisabled.value) {
      return;
    }

    // 1. 向父组件触发 click 事件，保留这个功能
    emit('click', event);

    // 2. 【功能恢复】执行页面跳转逻辑
    // 注意：'P_2_C_10' 看起来像一个组件名，您应该跳转到一个在 pages.json 中定义的页面路径
    // 这里我用一个示例路径，请您替换成您实际的目标页面
    appNavigate('/pages/RegisterSuccess/RegisterSuccess'); 
  };

  return {
    handleClick,
  };
}