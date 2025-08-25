// U2_components/P_5/P_5_C_1/P_5_C_1_util.ts
import { App, DirectiveBinding, VNode, PropType, CSSProperties, ref, computed } from 'vue';

export const isArray = (val: unknown): val is any[] => Array.isArray(val);
export const isObject = (val: unknown): val is Record<any, any> => val !== null && typeof val === 'object';

export const vClickOutside = {
  mounted(el: any, binding: DirectiveBinding) {
    el.__vueClickOutside__ = (event: MouseEvent) => {
      if (!el.contains(event.target)) {
        binding.value(event);
      }
    };
    
    // ✅ Use conditional compilation to run this code ONLY for H5
    // #ifdef H5
    document.body.addEventListener('click', el.__vueClickOutside__);
    // #endif
  },

  unmounted(el: any) {
    // ✅ Also apply conditional compilation here
    // #ifdef H5
    document.body.removeEventListener('click', el.__vueClickOutside__);
    // #endif
  },
};

export function useSelect(props: any, emit: any) {
  // This hook is a conceptual placeholder based on the provided YAML.
  // The core logic is implemented in `_control.ts`.
  const API = {
    // API methods for the select component would be defined here.
  };
  return API;
}

export function useCalcInputWidth() {
    const calculatorRef = ref<HTMLElement | null>(null);
    const inputStyle = computed((): CSSProperties => ({
        width: `${calculatorRef.value?.scrollWidth ?? 0}px`
    }));
    return { calculatorRef, inputStyle };
}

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
    type: String,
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
    // Placeholder implementation
};

export const useTooltipContentProps = {
    teleported: { type: Boolean, default: true },
    appendTo: { type: definePropType<string | HTMLElement>([String, Object]) }
};

export const iconPropType = definePropType<string | object | Function>([String, Object, Function]);