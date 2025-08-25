//P_1_C_5_button_router.ts
import { appNavigate } from '../../../U5_router/U5_router'; 

export function useControl(props: any, emit: any) {
  
  const handleClick = () => {
    emit('onClick');

    appNavigate('P_1_C_5'); 
  };

  return {
    handleClick,
  };
}
