// 文件: C:\Users\Administrator\Desktop\0703\Pickleballtest0620\U14_FSM\useAppMachine.ts (新文件)

import { ref, onMounted, onUnmounted } from 'vue';
import { appMachineActor } from '@/U14_FSM/appMachineSingleton';
import { State } from 'xstate';

export function useAppMachine() {
  const state = ref(appMachineActor.getSnapshot());
  // ★★★ 最终修复: 创建一个变量来持有订阅对象
  let subscription: { unsubscribe: () => void } | null = null;

  const onStateChange = (newState: State<any, any, any, any>) => {
    state.value = newState;
  };

  onMounted(() => {
    // ★★★ 最终修复: 将 subscribe 的返回值存起来
    subscription = appMachineActor.subscribe(onStateChange);
  });

  onUnmounted(() => {
    // ★★★ 最终修复: 调用订阅对象的 unsubscribe 方法
    if (subscription) {
      subscription.unsubscribe();
    }
  });

  return {
    state,
    send: appMachineActor.send,
  };
}