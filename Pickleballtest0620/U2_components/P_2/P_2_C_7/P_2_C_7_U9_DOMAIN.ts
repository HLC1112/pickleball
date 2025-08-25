export const inputProps = {
  modelValue: {
    type: String,
    default: '',
  },
  passwordToMatch: {
    type: String,
    default: '',
    required: true, 
  },
  placeholder: {
    type: String,
    default: '*Please confirm your password',
  },
};

export const inputEmits = {
  'update:modelValue': (value: string) => true,
  'blur': (event: any) => true,
};