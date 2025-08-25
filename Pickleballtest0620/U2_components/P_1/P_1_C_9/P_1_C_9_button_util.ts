import { ref, Ref, computed, ComputedRef, PropType, StyleValue } from 'vue';

type AnyFunction = (...args: any[]) => any;
type InputAutoSize = boolean | { minRows?: number; maxRows?: number };

export const useFocusController = (target: Ref<HTMLElement | undefined>, options?: any) => {
    const isFocused = ref(false);
    const wrapperRef = ref<HTMLElement | null>(null);
    const handleFocus = () => {};
    const handleBlur = () => {};
    return { isFocused, wrapperRef, handleFocus, handleBlur };
};

export const useFormItem = () => {
    const form = ref(undefined);
    const formItem = ref(undefined);
    return { form, formItem };
};

export const useFormItemInputId = (props: any, options?: any) => {
    const inputId = ref<string | undefined>(props.id);
    return { inputId };
};

export const useFormSize = (): ComputedRef<string> => {
    return computed(() => 'default');
};

export const useFormDisabled = (): ComputedRef<boolean> => {
    return computed(() => false);
};

export const useNamespace = (block: string) => {
  const b = () => `el-${block}`;
  const m = (modifier: string) => `el-${block}--${modifier}`;
  const e = (element: string) => `el-${block}__${element}`;
  return { b, m, e };
};

export const useAttrs = (): ComputedRef<object> => {
    return computed(() => ({}));
};

export const useComposition = (options: { emit: Function; afterComposition: Function }) => {
    const isComposing = ref(false);
    const handleCompositionStart = () => {};
    const handleCompositionUpdate = () => {};
    const handleCompositionEnd = () => {};
    return { isComposing, handleCompositionStart, handleCompositionUpdate, handleCompositionEnd };
};

export const useCursor = (input: Ref<HTMLInputElement | undefined>): [AnyFunction, AnyFunction] => {
    const recordCursor = () => {};
    const setCursor = () => {};
    return [recordCursor, setCursor];
};

export const useResizeObserver = (target: Ref<HTMLElement | undefined>, callback: Function) => {
    const stop = () => {};
    return { stop };
};

export const calcTextareaHeight = (targetElement: HTMLTextAreaElement, minRows?: number, maxRows?: number): StyleValue => {
    return {};
};

export const buildProps = (props: object) => {
  return props;
};

export const definePropType = <T>(type: any): PropType<T> => type;

export const useAriaProps = (propNames: string[]) => {
    return {};
};

export const useSizeProp = {
  type: String as PropType<'large' | 'default' | 'small'>,
  validator: (val: string) => ['large', 'default', 'small'].includes(val),
};

export const iconPropType = [String, Object, Function];