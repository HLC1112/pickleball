import type { PropType } from 'vue';

// 定义组件可以接收的属性
export const inputProps = {
  // v-model 的值
  modelValue: {
    type: [String, Number],
    default: '',
  },
  // 占位符文字
  placeholder: {
    type: String,
    default: '',
  },
  // 是否禁用
  disabled: {
    type: Boolean,
    default: false,
  },
  // 输入框类型，uni-app 支持 'text', 'number', 'idcard', 'digit' 等
  type: {
    type: String as PropType<'text' | 'number' | 'idcard' | 'digit'>,
    default: 'text',
  }
};

// 定义组件可以触发的事件
export const inputEmits = {
  // 用于 v-model 的更新
  'update:modelValue': (value: string | number) => true,
  // 透传 uni-app 的原生事件
  'input': (event: any) => true,
  'focus': (event: any) => true,
  'blur': (event: any) => true,
};