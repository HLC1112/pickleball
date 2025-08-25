// U2_components/P_6/P_6_C_3/P_6_C_3_util.ts
import { ref, onUnmounted, onMounted, Ref, PropType } from 'vue';

export function useNamespace(block: string) {
  const namespace = ref('el');
  const b = (blockSuffix = '') => `${namespace.value}-${block}${blockSuffix ? `-${blockSuffix}` : ''}`;
  return { b };
}

export function useResizeObserver(target: Ref<HTMLElement | null>, callback: ResizeObserverCallback) {
  let observer: ResizeObserver | undefined;
  onMounted(() => {
    if (target.value) {
      observer = new ResizeObserver(callback);
      observer.observe(target.value);
    }
  });
  onUnmounted(() => {
    observer?.disconnect();
  });
  const stop = () => observer?.disconnect();
  return { stop };
}

export function useEventListener(event: string, listener: EventListener) {
    onMounted(() => window.addEventListener(event, listener));
    onUnmounted(() => window.removeEventListener(event, listener));
}

export function addUnit(value?: string | number) {
  if (value === null || value === undefined) return undefined;
  return isNumber(value) || !isNaN(Number(value)) ? `${value}px` : value;
}

export function debugWarn(scope: string, message: string): void {
  if (process.env.NODE_ENV !== 'production') {
    console.warn(`[${scope}] ${message}`);
  }
}

export const isNumber = (val: unknown): val is number => typeof val === 'number';
export const isObject = (val: unknown): val is Record<any, any> => val !== null && typeof val === 'object';

export function buildProps<T extends Record<string, any>>(props: T): T {
    return props;
}

export function definePropType<T>(type: any): PropType<T> {
    return type as PropType<T>;
}

export function useAriaProps(propNames: string[]): Record<string, any> {
    const props: Record<string, any> = {};
    propNames.forEach(name => {
        props[name] = { type: String };
    });
    return props;
}