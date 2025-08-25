// U2_components/P_5/P_5_C_10/P_5_C_10_util.ts
import { ref, computed, PropType, Component } from 'vue';

export function useNamespace(block: string) {
  const namespace = ref('el');
  const b = (blockSuffix = '') => `${namespace.value}-${block}${blockSuffix ? `-${blockSuffix}` : ''}`;
  const m = (modifier?: string) => (modifier ? `${b()}--${modifier}` : '');
  const is = (name: string, state?: boolean) => (state ? `is-${name}` : '');
  return { b, m, is };
}

export function useGlobalConfig(key: string) {
    const config = ref({});
    return computed(() => config.value);
}

export const isBoolean = (val: unknown): val is boolean => typeof val === 'boolean';

export function buildProps<T extends Record<string, any>>(props: T): T {
    return props;
}

export const iconPropType = definePropType<string | Component>([String, Object]);

export function definePropType<T>(type: any): PropType<T> {
    return type as PropType<T>;
}