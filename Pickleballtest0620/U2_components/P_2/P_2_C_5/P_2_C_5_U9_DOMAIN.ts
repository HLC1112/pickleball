import type { PropType } from 'vue';
export const inputProps = {
  modelValue: {
    type: [String, Number],
    default: '',
  },
  placeholder: {
    type: String,
    default: '*Please enter your phone number',
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  type: {
    type: String as PropType<'text' | 'number' | 'digit'>,
    default: 'number',
  }
};

// 定义组件可以触发的事件
export const inputEmits = {
  // 用于 v-model
  'update:modelValue': (value: string | number) => true,
  // 透传 uni-app 的原生事件
  'input': (event: any) => true,
  'focus': (event: any) => true,
  'blur': (event: any) => true,
};