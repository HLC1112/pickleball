// U2_components/P_3/P_3_C_7/P_3_C_7_control.ts
import { ref } from 'vue';
import { useApi } from './P_3_C_7_U3_API';
import { useStore } from './P_3_C_7_U4_STORE';
import { appNavigate } from '../../../U5_router/U5_router'; 
import type { Props } from './P_3_C_7_STATE';


export function useControl(props: Props, emit: (event: 'save_connection_info' | 'onClick', ...args: any[]) => void) {

  const isSaving = ref(false);

  const { saveDeviceBinding } = useApi();
  const { selectedTeam1Device, selectedTeam2Device, saveDevicesToStore } = useStore();

  const handleClick = async () => {
    emit('onClick');
    if (isSaving.value) return;

    const userId = 'user-123';
    const team1Device = selectedTeam1Device.value;
    const team2Device = selectedTeam2Device.value;

    if (!team1Device || !team2Device) {
        console.error("必须选择两个团队的设备。");
        return;
    }

    isSaving.value = true;
    try {
      const response = await saveDeviceBinding({ userId, team1Device, team2Device });
      
      if (response.status === 'success') {
        saveDevicesToStore(team1Device, team2Device);
        emit('save_connection_info', { team1Device, team2Device });
        
        appNavigate('P_3_C_7');
      } else {
        throw new Error(response.reason || '保存设备绑定失败。');
      }
    } catch (error) {
      console.error('保存设备连接时出错:', error);
    } finally {
      isSaving.value = false;
    }
  };

  return {
    isSaving,
    handleClick,
  };
}