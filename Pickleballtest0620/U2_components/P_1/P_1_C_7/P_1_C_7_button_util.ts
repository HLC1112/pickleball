import { ComputedRef } from 'vue';

type LinkConfigContext = any;

export const useNamespace = (block: string) => {
  const b = () => `el-${block}`;
  const m = (modifier: string) => `el-<span class="math-inline">\{block\}\-\-</span>{modifier}`;
  const is = (name: string, state: boolean) => (state ? `is-${name}` : '');
  return { b, m, is };
};

export const useGlobalConfig = (key: string): ComputedRef<LinkConfigContext> => {
    return {} as ComputedRef<LinkConfigC