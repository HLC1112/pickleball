// U2_components/P_7/P_7_C_2/P_7_C_2_util.ts
import { computed, ref, StyleValue, PropType, Component } from 'vue';
export function useNamespace(block: string) {
  const namespace = ref('el');
  const b = (blockSuffix = '') => `${namespace.value}-${block}${blockSuffix ? `-${blockSuffix}` : ''}`;
  return { b };
}
export function useButton(props: any, emit: (event: 'click', evt: MouseEvent) => void) {
  const handleClick = (evt: MouseEvent) => { emit('click', evt); };
  return { handleClick };
}
export function useButtonCustomStyle(props: { color?: string }) {
  return computed<StyleValue>(() => {
    const style: StyleValue = {};
    if (props.color) { style.backgroundColor = props.color; }
    return style;
  });
}
export const useSizeProp = { type: String as PropType<'large' | 'default' | 'small'>, default: 'default' };
export function buildProps<T extends Record<string, any>>(props: T): T { return props; }
export function definePropType<T>(type: any): PropType<T> { return type as PropType<T>; }
export const iconPropType = definePropType<string | Component>([String, Object]);