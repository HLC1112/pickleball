/*
 * ===================================================================
 * 文件: U10_service/S_1/S_1_M_1_control.ts
 * BOK编码: APP.L3.INFRA.BLEManager#TSDSV_BLE@v2
 * 职责: 纯粹的硬件适配器。监听原生蓝牙事件，并将其转换为标准的领域事件发布到全局事件总线。
 * ===================================================================
*/
// U10_service/S_1/S_1_M_1_control.ts
import { eventBus } from '../../U15_event_bus/event_bus';

class BLEControl {
    private isAdapterOpen = false;
    private isDiscovering = false; 
    
    public initialize(): Promise<void> {
        return new Promise((resolve, reject) => {
            uni.openBluetoothAdapter({
                success: () => {
                    this.isAdapterOpen = true;
                    this.registerListeners();
                    resolve();
                },
                fail: reject
            });
        });
    }

    private registerListeners(): void {
        uni.onBluetoothDeviceFound((res) => {
            const funRocDevices = res.devices.filter(d => d.name && d.name.includes('FunROC'));
            funRocDevices.forEach(device => {
                eventBus.emit('EVT:DEVICE_DISCOVERED', { device });
            });
        });

        uni.onBLEConnectionStateChange((res) => {
            if (res.connected) {
                eventBus.emit('EVT:DEVICE_CONNECTED', { deviceId: res.deviceId });
            } else {
                eventBus.emit('EVT:DEVICE_DISCONNECTED', { deviceId: res.deviceId });
            }
        });
        
        uni.onBLECharacteristicValueChange((res) => {
            // 对于需要复杂解析的数据，我们仍然可以使用一个内部总线
            // 或者直接发布一个更原始的事件
            eventBus.emit('CMD:PROCESS_BLE_NOTIFICATION', { deviceId: res.deviceId, value: res.value });
        });
    }

      public startScan(): void {
          if (!this.isAdapterOpen) return;
          if (this.isDiscovering) {
              console.log('[BLE Control] Scan already in progress.');
              return;
          }
          console.log('[BLE Control] Starting device scan...');
          uni.startBluetoothDevicesDiscovery({
              allowDuplicatesKey: false,
              // ✅ *** FIX 1: Set state only on success ***
              success: () => {
                  this.isDiscovering = true;
              },
              fail: (err) => {
                  this.isDiscovering = false; // Ensure state is correct on failure
                  console.warn('[BLE Control] start discovery failed:', err);
              }
          });
      }

      public stopScan(): void {
          if (!this.isAdapterOpen) {
                  console.log('[BLE Control] Adapter not open, skipping stopScan.');
                  return;
              }
		  
	// 如果根据我们自己的状态机，扫描并未在进行中，则无需调用底层API，直接返回。
    if (!this.isDiscovering) {
        console.log('[BLE Control] Not in discovering state, skipping native stop call.');
        return;
    }
          console.log('[BLE Control] Stopping device scan...');
          uni.stopBluetoothDevicesDiscovery({
              // ✅ *** FIX 2: Set state only on success ***
              success: () => {
                  this.isDiscovering = false;
              },
              fail: (err) => {
                  // If stop fails, the state is uncertain, but we assume it's stopped.
                  this.isDiscovering = false; 
                  console.warn('[BLE Control] stop discovery failed:', err);
              }
          });
      }

      public connect(deviceId: string): Promise<void> {
          return new Promise((resolve, reject) => {
              uni.createBLEConnection({
                  deviceId,
                  // ✅ *** FIX 3: Add a reasonable timeout ***
                  timeout: 8000, // 8 seconds
                  success: () => resolve(),
                  fail: (err) => {
                      console.error(`[BLE Control] createBLEConnection failed for ${deviceId}:`, err);
                      reject(err);
                  }
              });
          });
      }

  public disconnect(deviceId: string): Promise<void> {
    return new Promise((resolve, reject) => {
      uni.closeBLEConnection({
        deviceId,
        success: () => resolve(),
        fail: (err) => {
          console.error('[BLE Control] closeBLEConnection failed:', deviceId, err);
          reject(err);
        }
      });
    });
  }
}

export const bleControl = new BLEControl();