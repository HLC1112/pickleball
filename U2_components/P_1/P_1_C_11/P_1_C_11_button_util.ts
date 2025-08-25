import { ref, Slots } from 'vue';

type CheckboxProps = any;

export const useCheckbox = (props: CheckboxProps, slots: Slots) => {
    const model = ref(false);
    const isFocused = ref(false);
    const handleChange = () => {};
    return { model, isFocused, handleChange };
};

export const useNamespace = (block: string) => {
  const b = () => `el-${block}`;
  const m = (modifier: string) => `el-${block}--${modifier}`;
  const e = (element: string) => `el-${block}__${element}`;
  const is = (name: string, state: boolean) => (state ? `is-${name}` : '');
  return { b, m, e, is };
};

export const useSizeProp = {
  type: String,
  validator: (val: string) => ['large', 'default', 'small'].includes(val),
};

export const useAriaProps = (propNames: string[]) => {
    return {};
};

export const isString = (val: unknown): val is string => typeof val === 'string';
export const isNumber = (val: unknown): val is number => typeof val === 'number';
export const isBoolean = (val: unknown): val is boolean => typeof val === 'boolean';