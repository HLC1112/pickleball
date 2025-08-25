export const inputProps = {  
  modelValue: {
    type: String,
    default: '',
  },
  
  placeholder: {
    type: String,
    default: '*Email',
  },

  error: {
    type: Boolean,
    default: false,
  },
};
export const inputEmits = {
  'update:modelValue': (value: string) => true,
  'blur': (event: any) => true,
};