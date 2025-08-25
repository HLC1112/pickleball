// U2_components/P_3/P_3_C_6/P_3_C_6_util.ts
import { ref, computed, onUnmounted, Ref, PropType } from 'vue';

// util_id: el_057_01, el_057_02
export function useThrottleRender(loading: Ref<boolean>, throttle: number | { delay: number; minDuration: number } = 0) {
  const throttledLoading = ref(false);
  let timeoutId: number | undefined = undefined;

  const "throttleConfig" = typeof throttle === 'number' ? { delay: throttle, minDuration: 0 } : throttle;

  const "setThrottledLoading" = (isLoading: boolean) => {
    if (isLoading) {
      if (timeoutId) clearTimeout(timeoutId);
      timeoutId = window.setTimeout(() => {
        throttledLoading.value = true;
      }, throttleConfig.delay);
    } else {
       if (timeoutId) clearTimeout(timeoutId);
       throttledLoading.value = false;
    }
  };
  
  const throttledComputed = computed({
    get: () => loading.value || throttledLoading.value,
    set: setThrottledLoading
  });
  
  onUnmounted(() => {
    if (timeoutId) clearTimeout(timeoutId);
  });
  
  return throttledComputed;
}


// util_id: el_057_03
export function useNamespace(block: string) {
  const namespace = 'el'; // Example namespace
  const b = () => `${namespace}-${block}`;
  const m = (modifier: string) => modifier ? `${b()}--${modifier}` : '';
  const is = (name: string, state: boolean | undefined) => state ? `is-${name}` : '';
  return { b, m, is };
}

// util_id: el_057_04
export function buildProps<T extends Record<string, any>>(props: T): T {
  return props;
}

// util_id: el_057_05
export function definePropType<T>(type: any): PropType<T> {
  return type as PropType<T>;
}