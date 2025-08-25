import { ComputedRef } from 'vue';

type LinkConfigContext = any;

export const useNamespace = (block: string) => {
  const b = () => `el-${block}`;
  const m = (modifier: string) => `el-${block}--${modifier}`;
  const is = (name: string, state: boolean) => (state ? `is-${name}` : '');
  return { b, m, is };
};

export const useGlobalConfig = (key: string): ComputedRef<LinkConfigContext> => {
    return {} as ComputedRef<LinkConfigContext>;
};

export const isBoolean = (val: unknown): val is boolean => typeof val === 'boolean';

export const buildProps = (props: object) => {
  return props;
};

export const iconPropType = [String, Object, Function];