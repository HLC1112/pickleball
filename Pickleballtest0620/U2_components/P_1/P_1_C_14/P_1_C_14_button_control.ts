type Emits = (e: 'forgot-password') => void;

export function useLinkControl(emit: Emits) {
  const handleClick = () => {
    emit('forgot-password');
  };

  return {
    handleClick,
  };
}