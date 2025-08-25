// // U9_domain/P_6_C_1_U9_DOMAIN.ts
// // 职责: 封装与 ROC 1 连接组相关的业务规则。

// import { bleAdapter } from '../../../U10_service/ble-adapter';

// class Roc1Domain {
//   /**
//    * 处理断开连接的业务逻辑
//    * @param deviceId - 要断开的设备ID
//    */
//   public handleDisconnect(deviceId: string | null): Promise<any> {
//     if (!deviceId) {
//       console.warn('[领域-ROC1] 已忽略断开连接请求，设备ID为空。');
//       return Promise.resolve();
//     }
//     console.log(`[领域-ROC1] 正在对设备 ${deviceId} 执行断开连接操作。`);
//     return bleAdapter.disconnect(deviceId);
//   }
// }

// // 导出单例
// export const roc1Domain = new Roc1Domain();