// U2_components/P_5/P_5_C_11/P_5_C_11_util.ts
import { computed, ref, StyleValue, PropType, Component } from 'vue';

export function useNamespace(block: string) {
  const namespace = ref('el');
  const b = (blockSuffix = '') => `${namespace.value}-${block}${blockSuffix ? `-${blockSuffix}` : ''}`;
  const m = (modifier?: string) => (modifier ? `${b()}--${modifier}` : '');
  const is = (name: string, state?: boolean) => (state ? `is-${name}` : '');
  return { b, m, is };
}

export function useButton(props: any, emit: (event: 'click', evt: MouseEvent) => void) {
  const handleClick = (evt: MouseEvent) => {
    emit('click', evt);
  };
  return {
    handleClick,
  };
}

export function useButtonCustomStyle(props: { color?: string }) {
  return computed<StyleValue>(() => {
    const style: StyleValue = {};
    if (props.color) {
      style.backgroundColor = props.color;
      style.borderColor = props.color;
      style.color = '#ffffff';
    }
    return style;
  });
}

export const useSizeProp = {
    type: String as PropType<'large' | 'default' | 'small'>,
    values: ['large', 'default', 'small'],
    default: 'default'
};

export function buildProps<T extends Record<string, any>>(props: T): T {
    return props;
}

export function definePropType<T>(type: any): PropType<T> {
    return type as PropType<T>;
}

export const iconPropType = definePropType<string | Component>([String, Object]);