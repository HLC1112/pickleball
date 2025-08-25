import { computed, PropType, StyleValue } from 'vue';

type ButtonProps = any; 

export const useNamespace = (block: string) => {
  const b = () => `el-${block}`;
  const m = (modifier: string) => `el-${block}--${modifier}`;
  const is = (name: string, state: boolean) => (state ? `is-${name}` : '');
  return { b, m, is };
};

export const useButton = (props: ButtonProps, emit: Function) => {
  return {};
};

export const useButtonCustomStyle = (props: ButtonProps) => {
  return computed((): StyleValue => ({}));
};

export const useSizeProp = {
  type: String as PropType<'large' | 'default' | 'small'>,
  validator: (val: string) => ['large', 'default', 'small'].includes(val),
};

export const buildProps = (props: object) => {
  return props;
};

export const definePropType = <T>(type: any): PropType<T> => type;

export const iconPropType = [String, Object, Function];