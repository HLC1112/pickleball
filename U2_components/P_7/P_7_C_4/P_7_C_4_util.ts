// U2_components/P_7/P_7_C_4/P_7_C_4_util.ts
import { ref, computed, PropType, Component } from 'vue';
export function useNamespace(block: string) {
  const namespace = ref('el');
  const b = (blockSuffix = '') => `${namespace.value}-${block}${blockSuffix ? `-${blockSuffix}` : ''}`;
  return { b };
}
export function useGlobalConfig(key: string) {
    return computed(() => ({}));
}
export const isBoolean = (val: unknown): val is boolean => typeof val === 'boolean';
export function buildProps<T extends Record<string, any>>(props: T): T { return props; }
export const iconPropType = definePropType<string | Component>([String, Object]);
export function definePropType<T>(type: any): PropType<T> { return type as PropType<T>; }