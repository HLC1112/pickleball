import { buildProps, definePropType, useSizeProp, iconPropType } from './P_2_C_1_util';
import type { NativeButtonType } from './types';

export const buttonProps = buildProps({
  size: useSizeProp,
  disabled: Boolean,
  type: {
    type: String,
    values: ['primary', 'success', 'warning', 'danger', 'info', 'text', ''],
    default: '',
  },
  icon: {
    type: iconPropType,
  },
  nativeType: {
    type: definePropType<NativeButtonType>(String),
    values: ['button', 'submit', 'reset'],
    default: 'button',
  },
  loading: Boolean,
  loadingIcon: {
    type: iconPropType,
  },
  plain: Boolean,
  text: Boolean,
  link: Boolean,
  bg: Boolean,
  autofocus: Boolean,
  round: Boolean,
  circle: Boolean,
  color: String,
  dark: Boolean,
  autoInsertSpace: {
    type: Boolean,
    default: undefined,
  },
  tag: {
    type: definePropType<string | Record<string, any>>([String, Object]),
    default: 'button',
  },
});

export const buttonEmits = {
  click: (evt: MouseEvent) => evt instanceof MouseEvent,
};