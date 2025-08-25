// 导入新的统一路由服务
import { appNavigate } from '../../../U5_router/U5_router'; 

export function useControl(props: any, emit: any) {
  
  const handleClick = () => {
    emit('onClick');

    appNavigate('P_1_C_2'); 
  };

  return {
    handleClick,
  };
}
