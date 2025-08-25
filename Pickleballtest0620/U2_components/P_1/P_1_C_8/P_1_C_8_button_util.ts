import { ref, Ref } from 'vue';

type DialogProps = any;
type DialogBeforeCloseFn = (done: () => void) => void;

export const useDialog = (props: DialogProps, dialogRef: Ref<HTMLElement | undefined>) => {
    const visible = ref(false);
    return { visible };
};

export const useNamespace = (block: string) => {
  const b = () => `el-${block}`;
  const m = (modifier: string) => `el-${block}--${modifier}`;
  const is = (name: string, state: boolean) => (state ? `is-${name}` : '');
  return { b, m, is };
};

export const useSameTarget = (onClick: (e: MouseEvent) => void) => {
    const onMousedown = (e: MouseEvent) => {};
    const onMouseup = (e: MouseEvent) => {};
    return { onClick, onMousedown, onMouseup };
};

export const buildProps = (props: object) => {
  return props;
};

export const definePropType = <T>(type: any): T => {
    return type;
};

export const isBoolean = (val: unknown): val is boolean => typeof val === 'boolean';