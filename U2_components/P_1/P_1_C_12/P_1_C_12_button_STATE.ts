import { ref, computed } from 'vue';

interface ButtonProps {
  account: string;
  password: string;
  rememberMe: boolean;
}

export function useButtonState(props: ButtonProps) {
  const state = computed(() => ({
     account: props.account,
     password: props.password,
     rememberMe: props.rememberMe,
   }));

  const isLoading = ref<boolean>(false);

  return {
    isLoading,
    state,
  };
}