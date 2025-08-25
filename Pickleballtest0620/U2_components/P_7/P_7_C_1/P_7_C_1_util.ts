// U2_components/P_7/P_7_C_1/P_7_C_1_util.ts
import { ref, computed, watch, onMounted, onUnmounted, Ref, ComputedRef, PropType, getCurrentInstance, onUpdated, nextTick } from 'vue';

export function useFocusController(target: Ref<HTMLElement | undefined>, options?: { beforeFocus?: () => boolean; afterBlur?: () => void }) {
  const isFocused = ref(false);
  const wrapperRef = ref<HTMLElement | null>(null);
  const handleFocus = () => { isFocused.value = true; };
  const handleBlur = () => { isFocused.value = false; };
  return { isFocused, wrapperRef, handleFocus, handleBlur };
}
export function useFormItem() { return { form: ref(null), formItem: ref(null) }; }
export function useFormItemInputId(props: { id?: string }, { formItemContext }: { formItemContext: any }) { return { inputId: computed(() => props.id) }; }
export function useFormSize(): ComputedRef<string> { return computed(() => 'default'); }
export function useFormDisabled(): ComputedRef<boolean> { return computed(() => false); }
export function useNamespace(block: string) {
    const namespace = ref('el');
    const b = (blockSuffix = '') => `${namespace.value}-${block}${blockSuffix ? `-${blockSuffix}` : ''}`;
    const e = (element?: string) => (element ? `${b()}__${element}` : '');
    const m = (modifier?: string) => (modifier ? `${b()}--${modifier}` : '');
    return { b, e, m };
}
export function useAttrs(params: any = {}) {
  const instance = getCurrentInstance();
  const attrs = ref({});
  watch(()=> instance?.attrs, (newAttrs) => { attrs.value = newAttrs || {}; }, { immediate: true });
  return attrs;
}
export function useComposition(options: any) {
  const isComposing = ref(false);
  const handleCompositionStart = () => { isComposing.value = true; };
  const handleCompositionUpdate = (event: CompositionEvent) => { options.emit('compositionupdate', event); };
  const handleCompositionEnd = (event: CompositionEvent) => { isComposing.value = false; };
  return { isComposing, handleCompositionStart, handleCompositionUpdate, handleCompositionEnd };
}
export function useCursor(input: Ref<HTMLInputElement | undefined>): [() => void, () => void] {
  const recordCursor = () => {};
  const setCursor = () => {};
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
  onUnmounted(() => { observer?.disconnect(); });
  return { stop: () => observer?.disconnect() };
}
export function calcTextareaHeight(targetElement: HTMLTextAreaElement, minRows = 1, maxRows?: number) { return {}; }
export function buildProps<T extends Record<string, any>>(props: T): T { return props; }
export function definePropType<T>(type: any): PropType<T> { return type as PropType<T>; }
export function useAriaProps(propNames: string[]): Record<string, any> {
    const props: Record<string, any> = {};
    propNames.forEach(name => { props[name] = { type: String }; });
    return props;
}
export const useSizeProp = { type: String as PropType<'large' | 'default' | 'small'>, default: 'default' };
export const iconPropType = definePropType<string | object | Function>([String, Object, Function]);