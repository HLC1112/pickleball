// U2_components/P_5/P_5_C_2/P_5_C_2_util.ts
import { ref, computed, DirectiveBinding, ComputedRef, PropType } from 'vue';

export function useNamespace(block: string) {
  const namespace = ref('el');
  const b = (blockSuffix = '') => `${namespace.value}-${block}${blockSuffix ? `-${blockSuffix}` : ''}`;
  const m = (modifier?: string) => (modifier ? `${b()}--${modifier}` : '');
  const is = (name: string, state?: boolean) => (state ? `is-${name}` : '');
  return { b, m, is };
}

export function useLocale() {
  const t = (key: string) => key;
  return { t };
}

export function useFormItem() {
  return { formItem: ref(null) };
}

export function useFormSize(): ComputedRef<string> {
  return computed(() => 'default');
}

export function useFormDisabled(): ComputedRef<boolean> {
  return computed(() => false);
}

export const vRepeatClick = {
  mounted(el: HTMLElement, binding: DirectiveBinding<() => void>) {
    let interval: ReturnType<typeof setInterval> | null = null;
    let startTime = 0;
    const handler = () => binding.value();

    const start = (e: MouseEvent | TouchEvent) => {
      e.preventDefault();
      startTime = Date.now();
      handler();
      interval = setInterval(handler, 100);
    };

    const cancel = () => {
      if (interval) {
        clearInterval(interval);
        interval = null;
      }
    };

    el.addEventListener('mousedown', start);
    el.addEventListener('mouseup', cancel);
    el.addEventListener('mouseleave', cancel);
    el.addEventListener('touchstart', start);
    el.addEventListener('touchend', cancel);
    el.addEventListener('touchcancel', cancel);
  },
};

export function buildProps<T extends Record<string, any>>(props: T): T {
    return props;
}

export const useSizeProp = {
    type: String as PropType<'large' | 'default' | 'small'>,
    values: ['large', 'default', 'small'],
    default: 'default'
};

export function useAriaProps(propNames: string[]): Record<string, any> {
    const props: Record<string, any> = {};
    propNames.forEach(name => {
        props[name] = { type: String };
    });
    return props;
}

export const isNumber = (val: unknown): val is number => typeof val === 'number';
export const isNil = (val: any): val is null | undefined => val === null || val === undefined;
export const isUndefined = (val: unknown): val is undefined => typeof val === 'undefined';
export const isString = (val: unknown): val is string => typeof val === 'string';

export function throwError(scope: string, m: string): never {
  throw new Error(`[${scope}] ${m}`);
}

export function debugWarn(scope: string, message: string): void {
  if (process.env.NODE_ENV !== 'production') {
    console.warn(`[${scope}] ${message}`);
  }
}