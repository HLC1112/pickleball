import { computed, PropType, StyleValue, ComputedRef } from 'vue';

type ButtonProps = {
  color?: string;
  disabled?: boolean;
  loading?: boolean;
};

export const useNamespace = (block: string) => {
  const b = () => `el-${block}`;
  const m = (modifier: string) => `el-${block}--${modifier}`;
  const is = (name: string, state: boolean) => (state ? `is-${name}` : '');
  return { b, m, is };
};

export const useButton = (props: ButtonProps, emit: (event: 'click', evt: MouseEvent) => void) => {
  const isDisabled = computed(() => props.disabled || props.loading);

  const handleClick = (evt: MouseEvent) => {
    if (isDisabled.value) {
      evt.preventDefault();
      return;
    }
    emit('click', evt);
  };

  return {
    _disabled: isDisabled,
    handleClick,
  };
};

export const useButtonCustomStyle = (props: ButtonProps): ComputedRef<StyleValue> => {
  return computed(() => {
    const styles: Record<string, string> = {};
    if (props.color) {
      styles['--el-button-bg-color'] = props.color;
      styles['--el-button-border-color'] = props.color;
      styles['--el-button-text-color'] = 'white';
      styles['--el-button-hover-text-color'] = 'white';
      styles['--el-button-hover-bg-color'] = props.color;
      styles['--el-button-hover-border-color'] = props.color;
    }
    return styles;
  });
};

export const useSizeProp = {
  type: String as PropType<'large' | 'default' | 'small'>,
  validator: (val: string) => ['large', 'default', 'small'].includes(val),
};

export const buildProps = (props: object): object => {
  return props;
};

export const definePropType = <T>(type: any): PropType<T> => type;

export const iconPropType = [String, Object, Function];