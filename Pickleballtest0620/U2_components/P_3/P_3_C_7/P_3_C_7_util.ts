// U2_components/P_3/P_3_C_7/P_3_C_7_util.ts
import { computed, defineComponent, PropType, ComputedRef, StyleValue } from 'vue';

export function useNamespace(block: string) {
  const namespace = 'el'; 
  const b = () => `${namespace}-${block}`;
  const m = (modifier: string) => modifier ? `${b()}--${modifier}` : '';
  const is = (name: string, state: boolean | undefined) => state ? `is-${name}` : '';
  return { b, m, is };
}

export interface ButtonProps {
  color?: string;
  size?: 'large' | 'default' | 'small';
}

export function useButton(props: ButtonProps, emit: (event: 'click', ...args: any[]) => void) {
  const handleClick = (evt: MouseEvent) => {
    emit('click', evt);
  };

  const buttonSize = computed(() => props.size || 'default');

  return {
    handleClick,
    buttonSize
  };
}

export function useButtonCustomStyle(props: { color?: string }): ComputedRef<StyleValue> {
  return computed(() => {
    const style: Record<string, string> = {};
    if (props.color) {
      style['--el-button-bg-color'] = props.color;
      style['--el-button-border-color'] = props.color;
    }
    return style;
  });
}

export const useSizeProp = {
  type: String as PropType<'large' | 'default' | 'small'>,
  validator: (val: string) => ['large', 'default', 'small'].includes(val),
};

export function buildProps<T extends Record<string, any>>(props: T): T {
  return props;
}

export function definePropType<T>(type: any): PropType<T> {
  return type as PropType<T>;
}

export const iconPropType = definePropType<string | ReturnType<typeof defineComponent>>([String, Object]);