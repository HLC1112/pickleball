import type { PropType } from 'vue';

type Prop<T> = { type: PropType<T> };

export const buildProps = <T extends Record<string, any>>(props: T): T => props;

export const definePropType = <T>(val: any): Prop<T> => val;

export const addUnit = (val?: string | number) => {
  if (val === undefined || val === null) return undefined;
  return typeof val === 'string' ? val : `${val}px`;
};

export const ensureArray = <T>(val: T | T[]): T[] => {
  return Array.isArray(val) ? val : [val];
};

export const useId = () => {
  const id = ref(`id_${Math.random().toString(36).substr(2, 9)}`);
  return id;
};

export const useLocale = () => {
  const t = (key: string) => key;
  return { t };
};