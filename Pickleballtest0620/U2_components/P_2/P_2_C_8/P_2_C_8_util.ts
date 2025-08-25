import { computed, inject, ref, PropType } from 'vue';

export const useNamespace = (block: string) => {
  const b = () => `el-${block}`;
  const m = (modifier: string) => `el-${block}--${modifier}`;
  const e = (element: string) => `el-${block}__${element}`;
  const is = (name: string, state: boolean) => (state ? `is-${name}` : '');
  return { b, m, e, is };
};

export const useCheckbox = (props: any, emit: any) => {
  const model = computed({
    get() {
      return props.modelValue;
    },
    set(val) {
      emit('update:modelValue', val);
    },
  });

  const isChecked = computed(() => model.value === (props.trueLabel ?? true));
  const isDisabled = computed(() => props.disabled);
  const inputId = computed(() => props.id);

  // 新增一个 toggle 函数，用于直接切换状态
  const toggle = () => {
    // 触发 model 的 set 方法
    model.value = isChecked.value ? (props.falseLabel ?? false) : (props.trueLabel ?? true);
    // 同时触发 change 事件
    emit('change', model.value);
  };

  return {
    model,
    isChecked,
    isDisabled,
    inputId,
    toggle, // 导出 toggle 函数
  };
};

export const useSizeProp = {
  type: String as PropType<'large' | 'default' | 'small'>,
  validator: (val: string) => ['large', 'default', 'small'].includes(val),
};

export const useAriaProps = (propNames: string[]) => {
  return {};
};

export const isString = (val: unknown): val is string => typeof val === 'string';
export const isNumber = (val: unknown): val is number => typeof val === 'number';
export const isBoolean = (val: unknown): val is boolean => typeof val === 'boolean';