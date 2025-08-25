import { reactive } from 'vue';

export function useLinkState() {
  const state = reactive({});
  return {
    state,
  };
}