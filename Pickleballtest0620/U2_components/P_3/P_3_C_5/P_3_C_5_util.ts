// U2_components/P_3/P_3_C_5/P_3_C_5_util.ts
import { ref, computed, defineComponent, PropType, VNode, Component } from 'vue';

export interface ISelectProps {
  modelValue: any;
}

export function useSelect(props: ISelectProps, emit: (event: string, ...args: any[]) => void) {
  const selectedValue = ref(props.modelValue);
  
  const selectOption = (value: any) => {
    selectedValue.value = value;
    emit('update:modelValue', value);
    emit('change', value);
  };
  
  return { selectedValue, selectOption };
}

export function useCalcInputWidth() {
  const calculatorRef = ref<HTMLElement | null>(null);
  const inputStyle = computed(() => {
    if (calculatorRef.value) {
      return { width: `${calculatorRef.value.scrollWidth}px` };
    }
    return { width: 'auto' };
  });
  return { calculatorRef, inputStyle };
}

export const vClickOutside = {
  mounted(el: any, binding: { value: (e: Event) => void }) {
    el.__vueClickOutside__ = (event: Event) => {
      if (!el.contains(event.target as Node)) {
        binding.value(event);
      }
    };
    document.addEventListener('click', el.__vueClickOutside__);
  },
  unmounted(el: any) {
    document.removeEventListener('click', el.__vueClickOutside__);
  },
};

export function flattedChildren(children: VNode[]): VNode[] {
    const vNodes: VNode[] = [];
    children.forEach(child => {
        if (Array.isArray(child)) {
            vNodes.push(...flattedChildren(child));
        } else if (child && child.type === Symbol.for('v-fgt')) {
             if(child.children){
                vNodes.push(...flattedChildren(child.children as VNode[]));
             }
        } else {
            vNodes.push(child);
        }
    });
    return vNodes;
}

export function buildProps<T extends Record<string, any>>(props: T): T {
  return props;
}

export function definePropType<T>(type: any): PropType<T> {
  return type as PropType<T>;
}

export const useSizeProp = {
  type: String as PropType<'large' | 'default' | 'small'>,
  validator: (val: string) => ['large', 'default', 'small'].includes(val),
};

export function useAriaProps(propNames: string[]) {
    const props: Record<string, any> = {};
    propNames.forEach(name => {
        props[name] = { type: [String, undefined], default: undefined };
    });
    return props;
}

export const useEmptyValuesProps = {
    emptyValues: { type: Array, default: () => [null, undefined, ''] },
    valueOnClear: { type: [String, Number, Boolean, Function], default: null },
};

export const useTooltipContentProps = {
  teleported: { type: Boolean, default: true },
  appendTo: { type: [String, Object] as PropType<string | HTMLElement>, default: 'body' }
};

export function isArray(val: unknown): val is any[] {
  return Array.isArray(val);
}

export function isObject(val: unknown): val is Record<any, any> {
  return val !== null && typeof val === 'object';
}

export const iconPropType = definePropType<string | Component>([String, Object]);