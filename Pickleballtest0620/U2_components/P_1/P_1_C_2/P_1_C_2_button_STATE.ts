import { reactive, Component } from 'vue';

interface ButtonProps {
  url: string;
  icon?: Component;
}

export function useButtonState() {
  const props = reactive<ButtonProps>({
    url: '', 
    icon: undefined,
  });

  return {
    props,
  };
}