import type { PropType } from 'vue';

type Prop<T> = { type: PropType<T> };

export const buildProps = <T extends Record<string, any>>(props: T): T => props;

export const definePropType = <T>(val: any): Prop<T> => val;

export const isFunction = (val: unknown): val is Function => typeof val === 'function';

export const isString = (val: unknown): val is string => typeof val === 'string';