import { ref, reactive } from 'vue';

interface ButtonProps {
  account: string;
  password: string;
}

export function useButtonState(props: ButtonProps) {
  const state = reactive<ButtonProps>({
    account: props.account,
    password: props.password,
  });

  const isLoading = ref<boolean>(false);

  return {
    isLoading,
    state,
  };
}