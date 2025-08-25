// U2_components/P_5/P_5_C_8/P_5_C_8_util.ts
import { ref, computed, watch, onMounted, onUnmounted, Ref, ComputedRef, PropType, getCurrentInstance, onUpdated, nextTick } from 'vue';

export function useFocusController(target: Ref<HTMLElement | undefined>, options?: { beforeFocus?: () => boolean; afterBlur?: () => void }) {
  const isFocused = ref(false);
  const wrapperRef = ref<HTMLElement | null>(null);

  const handleFocus = () => {
    if (options?.beforeFocus && !options.beforeFocus()) return;
    isFocused.value = true;
  };

  const handleBlur = () => {
    isFocused.value = false;
    options?.afterBlur?.();
  };

  return { isFocused, wrapperRef, handleFocus, handleBlur };
}

export function useFormItem() {
  const form = ref(null);
  const formItem = ref(null);
  return { form, formItem };
}

export function useFormItemInputId(props: { id?: string }, { formItemContext }: { formItemContext: any }) {
  const inputId = computed(() => props.id || formItemContext?.inputId);
  return { inputId };
}

export function useFormSize(): ComputedRef<string> {
  return computed(() => 'default');
}

export function useFormDisabled(): ComputedRef<boolean> {
  return computed(() => false);
}

export function useNamespace(block: string) {
    const namespace = ref('el');
    const b = (blockSuffix = '') => `${namespace.value}-${block}${blockSuffix ? `-${blockSuffix}` : ''}`;
    const e = (element?: string) => (element ? `${b()}__${element}` : '');
    const m = (modifier?: string) => (modifier ? `${b()}--${modifier}` : '');
    return { b, e, m };
}

export function useAttrs(params: {
  excludeListeners?: boolean,
  excludeKeys?: ComputedRef<string[]>
} = {}) {
  const instance = getCurrentInstance();
  const attrs = ref({});
  watch(()=> instance?.attrs, (newAttrs) => {
    attrs.value = newAttrs || {};
  }, { immediate: true });
  return attrs;
}

export function useComposition(options: { emit: (event: string, ...args: any[]) => void; afterComposition?: () => void; }) {
  const isComposing = ref(false);
  const handleCompositionStart = () => { isComposing.value = true; };
  const handleCompositionUpdate = (event: CompositionEvent) => { options.emit('compositionupdate', event); };
  const handleCompositionEnd = (event: CompositionEvent) => {
    isComposing.value = false;
    options.emit('compositionend', event);
    options.afterComposition?.();
  };
  return { isComposing, handleCompositionStart, handleCompositionUpdate, handleCompositionEnd };
}

export function useCursor(input: Ref<HTMLInputElement | undefined>): [() => void, () => void] {
  let cursor = 0;
  const recordCursor = () => {
    if (!input.value) return;
    cursor = input.value.selectionStart || 0;
  };
  const setCursor = () => {
    if (!input.value) return;
    input.value.setSelectionRange(cursor, cursor);
  };
  return [recordCursor, setCursor];
}

export function useResizeObserver(target: Ref<HTMLElement | null>, callback: ResizeObserverCallback) {
  let observer: ResizeObserver | undefined;
  onMounted(() => {
    if (target.value) {
      observer = new ResizeObserver(callback);
      observer.observe(target.value);
    }
  });
  onUnmounted(() => {
    observer?.disconnect();
  });
  const stop = () => observer?.disconnect();
  return { stop };
}

export function calcTextareaHeight(
  targetElement: HTMLTextAreaElement,
  minRows = 1,
  maxRows?: number
) {
    const style: any = {};
    return style;
}

export function buildProps<T extends Record<string, any>>(props: T): T {
    return props;
}

export function definePropType<T>(type: any): PropType<T> {
    return type as PropType<T>;
}

export function useAriaProps(propNames: string[]): Record<string, any> {
    const props: Record<string, any> = {};
    propNames.forEach(name => {
        props[name] = { type: String };
    });
    return props;
}

export const useSizeProp = {
    type: String as PropType<'large' | 'default' | 'small'>,
    values: ['large', 'default', 'small'],
    default: 'default'
};

export const iconPropType = definePropType<string | object | Function>([String, Object, Function]);