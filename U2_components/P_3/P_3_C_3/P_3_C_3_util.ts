// U2_components/P_3/P_3_C_3/P_3_C_3_util.ts
import { ref, computed, defineComponent, PropType, VNode, Component, App } from 'vue';

// Simplified Interfaces for demonstration
export interface ISelectProps {
  // Define props for your Select component
  modelValue: any;
}

// util_id: el_055_01, el_055_02
export function useSelect(props: ISelectProps, emit: (event: string, ...args: any[]) => void) {
  const selectedValue = ref(props.modelValue);
  
  const selectOption = (value: any) => {
    selectedValue.value = value;
    emit('update:modelValue', value);
    emit('change', value);
  };
  
  return { selectedValue, selectOption };
}

// util_id: el_055_03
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

// util_id: el_055_04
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

// util_id: el_055_05
export function flattedChildren(children: VNode[]): VNode[] {
    const vNodes: VNode[] = [];
    children.forEach(child => {
        if (Array.isArray(child)) {
            vNodes.push(...flattedChildren(child));
        } else if (child && child.type === Symbol.for('v-fgt')) { // Fragment
             if(child.children){
                vNodes.push(...flattedChildren(child.children as VNode[]));
             }
        } else {
            vNodes.push(child);
        }
    });
    return vNodes;
}


// util_id: el_055_06
export function buildProps<T extends Record<string, any>>(props: T): T {
  return props;
}

// util_id: el_055_07
export function definePropType<T>(type: any): PropType<T> {
  return type as PropType<T>;
}

// util_id: el_055_08
export const useSizeProp = {
  type: String as PropType<'large' | 'default' | 'small'>,
  validator: (val: string) => ['large', 'default', 'small'].includes(val),
};

// util_id: el_055_09
export function useAriaProps(propNames: string[]) {
    const props: Record<string, any> = {};
    propNames.forEach(name => {
        props[name] = { type: [String, undefined], default: undefined };
    });
    return props;
}

// util_id: el_055_10
export const useEmptyValuesProps = {
    emptyValues: { type: Array, default: () => [null, undefined, ''] },
    valueOnClear: { type: [String, Number, Boolean, Function], default: null },
};

// util_id: el_055_11
export const useTooltipContentProps = {
  teleported: { type: Boolean, default: true },
  appendTo: { type: [String, Object] as PropType<string | HTMLElement>, default: 'body' }
};

// util_id: el_055_12
export function isArray(val: unknown): val is any[] {
  return Array.isArray(val);
}

// util_id: el_055_13
export function isObject(val: unknown): val is Record<any, any> {
  return val !== null && typeof val === 'object';
}

// util_id: el_055_14
export const iconPropType = definePropType<string | Component>([String, Object]);