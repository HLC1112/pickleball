// U2_components/P_2/P_2_C_8/P_2_C_8_U9_DOMAIN.ts
import { isString, isNumber, isBoolean } from './P_2_C_8_util';

export const checkboxProps = {
  modelValue: {
    type: [Boolean, String, Number],
    default: true,
  },
  disabled: Boolean,
  id: String,
};

export const checkboxEmits = {
  'update:modelValue': (val: boolean | string | number) =>
    isBoolean(val) || isString(val) || isNumber(val),
  'change': (val: boolean | string | number) =>
    isBoolean(val) || isString(val) || isNumber(val),
};

export type IProps = typeof checkboxProps;