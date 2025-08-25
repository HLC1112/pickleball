/*
 * 文件: U10_service/S_3/S_3_M_1_control.ts (新文件)
 * 职责:
 * 1. 实现 GPS 逻辑的核心功能。
 * 2. 监听 gameStore 中 gameID 的变化。
 * 3. 当 gameID 变为一个新的有效ID时，获取GPS位置并调用API上报。
*/
// U10_service/S_3/S_3_M_1_control.ts

import { watch } from 'vue';
import { useP_7_store_3Store } from '../../U4_stores/Y_7'; // 你的 gameStore
import { updateGpsLocation } from '../../U3_api/GPS_api';
import { reportError } from '../../U7_utils/errorReporter';

/**
 * 监听 gameID (matchId) 的变化，并在变化时上报GPS位置。
 */
export function watchGameIdAndReportLocation() {
    const gameStore = useP_7_store_3Store();

    // 使用 watch 监听 store 中 matchId 的变化
    watch(() => gameStore.gameID, (newId, oldId) => {
      console.log(`[GPS Service] GameID changed from '${oldId}' to '${newId}'`);
    
      if (newId && newId !== 0 && newId !== oldId) {
        console.log('[GPS Service] New valid GameID detected. Attempting to get and report GPS location.');
    
        uni.getLocation({
          type: 'wgs84',
          success: async (res) => {
            console.log(`[GPS Service] Successfully retrieved location: Lat ${res.latitude}, Lng ${res.longitude}`);
            try {
              await updateGpsLocation({ lat: res.latitude, lng: res.longitude });
              console.log('[GPS Service] GPS location reported successfully.');
            } catch (error: any) {
              console.error('[GPS Service] Failed to report GPS location to API.', error);
              await reportError({
                module: 'GPS_Service_ApiCall',
                errorMessage: error.message,
                stackTrace: error.stack,
              });
            }
          },
          fail: async (err) => {
            console.error('[GPS Service] Failed to get GPS location from device.', err);
            await reportError({
              module: 'GPS_Service_GetLocation',
              errorMessage: err.errMsg || 'Failed to get location',
            });
          }
        });
      }
    }, { immediate: false });

}