export const inputProps = {
  modelValue: {
    type: [String, Number],
    default: '',
  },
  placeholder: {
    type: String,
    default: '*Please enter your password',
  },
  disabled: {
    type: Boolean,
    default: false,
  },
};

export const inputEmits = {
  'update:modelValue': (value: string | number) => true,
  'input': (event: any) => true,
  'focus': (event: any) => true,
  'blur': (event: any) => true,
};