//P_2_C_2_util.ts
import { ref, computed, inject, watch, nextTick, onMounted, onUnmounted, useAttrs as vueUseAttrs, PropType, Ref, ComputedRef } from 'vue';

export const useFocusController = (target: Ref<HTMLElement | undefined>) => {
  const isFocused = ref(false);
  const handleFocus = (event: FocusEvent) => {
    isFocused.value = true;
  };
  const handleBlur = (event: FocusEvent) => {
    isFocused.value = false;
  };
  return { isFocused, handleFocus, handleBlur };
};

export const useFormItem = () => {
  const elForm = inject('elForm', {} as any);
  const elFormItem = inject('elFormItem', {} as any);
  return { elForm, elFormItem };
};

export const useFormItemInputId = (props: { id?: string }) => {
  const inputId = computed(() => props.id); 
  return { inputId };
};

export const useFormSize = (): ComputedRef<string> => {
  const { elForm } = useFormItem();
  return computed(() => elForm?.size || 'default');
};

export const useFormDisabled = (props: { disabled?: boolean }): ComputedRef<boolean> => {
  const { elForm } = useFormItem();
  return computed(() => props.disabled || elForm?.disabled || false);
};

export const useNamespace = (block: string) => {
  const b = () => `el-${block}`;
  const m = (modifier: string) => `el-${block}--${modifier}`;
  const e = (element: string) => `el-${block}__${element}`;
  const is = (name: string, state: boolean) => (state ? `is-${name}` : '');
  return { b, m, e, is };
};

export const useAttrs = (excludeKeys: string[] = []) => {
  const attrs = vueUseAttrs();
  const allExcludeKeys = excludeKeys.concat(['class', 'style']);
  return computed(() => {
    return Object.fromEntries(
      Object.entries(attrs).filter(
        ([key]) => !allExcludeKeys.includes(key)
      )
    );
  });
};

export const useComposition = (emit: any) => {
  const isComposing = ref(false);
  const onCompositionStart = () => { isComposing.value = true; };
  const onCompositionUpdate = () => {};
  const onCompositionEnd = (event: CompositionEvent) => {
    if (isComposing.value) {
      isComposing.value = false;
      emit('input', (event.target as HTMLInputElement).value);
    }
  };
  return { isComposing, onCompositionStart, onCompositionUpdate, onCompositionEnd };
};

export const useCursor = (input: Ref<HTMLInputElement | undefined>) => {
  const recordCursor = () => {};
  const setCursor = () => {};
  return [recordCursor, setCursor];
};

export const useResizeObserver = (target: Ref<HTMLElement | undefined>, callback: () => void) => {
  const observer = ref<ResizeObserver | null>(null);
  const stop = () => {
    if (observer.value) {
      observer.value.disconnect();
      observer.value = null;
    }
  };
  onMounted(() => {
    if (target.value) {
      observer.value = new ResizeObserver(callback);
      observer.value.observe(target.value);
    }
  });
  onUnmounted(stop);
  return { stop };
};

export const calcTextareaHeight = (targetElement: HTMLTextAreaElement, minRows = 1, maxRows = Infinity) => {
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