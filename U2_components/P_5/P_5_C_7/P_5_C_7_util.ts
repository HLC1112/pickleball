// U2_components/P_5/P_5_C_7/P_5_C_7_util.ts
import { DirectiveBinding, VNode, PropType, CSSProperties, ref, computed } from 'vue';

export function useSelect(props: any, emit: any) {
  return {};
}

export function useCalcInputWidth() {
  const calculatorRef = ref<HTMLElement | null>(null);
  const inputStyle = computed((): CSSProperties => ({
    width: `${calculatorRef.value?.scrollWidth ?? 0}px`
  }));
  return { calculatorRef, inputStyle };
}

export const vClickOutside = {
  mounted(el: any, binding: DirectiveBinding) {
    el.__vueClickOutside__ = (event: MouseEvent) => {
      if (!el.contains(event.target)) {
        binding.value(event);
      }
    };
    document.body.addEventListener('click', el.__vueClickOutside__);
  },
  unmounted(el: any) {
    document.body.removeEventListener('click', el.__vueClickOutside__);
  },
};

export const isArray = (val: unknown): val is any[] => Array.isArray(val);

export function flattedChildren(children: VNode[]): VNode[] {
    const result: VNode[] = [];
    children.forEach(child => {
        if (isArray(child.children)) {
            result.push(...flattedChildren(child.children as VNode[]));
        } else {
            result.push(child);
        }
    });
    return result;
}

export function buildProps<T extends Record<string, any>>(props: T): T {
    return props;
}

export function definePropType<T>(type: any): PropType<T> {
    return type as PropType<T>;
}

export const useSizeProp = {
    type: String as PropType<'large' | 'default' | 'small'>,
    values: ['large', 'default', 'small'],
    default: 'default'
};

export function useAriaProps(propNames: string[]): Record<string, any> {
    const props: Record<string, any> = {};
    propNames.forEach(name => {
        props[name] = { type: definePropType<string>([String]) };
    });
    return props;
}

export const useEmptyValuesProps = {
    valueOnClear: {
      type: [String, Number, Boolean, Function],
      default: null,
    }
};

export const useTooltipContentProps = {
    teleported: { type: Boolean, default: true },
    appendTo: { type: definePropType<string | HTMLElement>([String, Object]) }
};

export const isObject = (val: unknown): val is Record<any, any> => val !== null && typeof val === 'object';

export const iconPropType = definePropType<string | object | Function>([String, Object, Function]);