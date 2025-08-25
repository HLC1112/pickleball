// /**
//  * @file src/U10_services/S_1/S_1_M_3_U9_domain.ts
//  * @description 硬件事件到领域服务的桥接层 (已集成音频播放逻辑)
//  * 职责: 监听硬件事件，调用领域服务，并在成功后触发状态更新和音频播报。
//  */
// import { bleInternalBus } from './S_1_M_1_control'
// import { P7State, useP_7_store_3Store } from '@/U4_stores/Y_7'
// import { useUserStore } from '@/U4_stores/Y_1'
// import { useBluetoothStore } from '../../U4_stores/Y_3'
// import { E_1_25 } from '@/U9_domain/U9_5_events/E_1_25'
// import { E_1_21 } from '@/U9_domain/U9_5_events/E_1_21'
// import { E_1_22 } from '@/U9_domain/U9_5_events/E_1_22'
// import { E_1_26 } from '@/U9_domain/U9_5_events/E_1_26'
// import { handleBallButton } from '../../U9_domain/U9_0_adaper/hardware/recordWin'
// import { handleRacketButton } from '../../U9_domain/U9_0_adaper/hardware/uploadClickCount'
// import { handleUndoCombination } from '../../U9_domain/U9_0_adaper/hardware/undoScore'
// import type { RecordWinDTO, HandleRacketPressDTO, UndoLastScoreDTO } from '../../U13_dto/P_7_DTO';


// const TEAM_NAME_TO_AUDIO_FILE: Record<string, string> = {
//     'Blue Team': 'blueteam',
//     'Red Team': 'redteam',
//     'Black Team': 'blackteam',
//     'White Team': 'whiteteam',
//     'Orange Team': 'orangeteam',
//     'Pink Team': 'pinkteam',
// };

// // 定义解析后信号的类型
// type ParsedSignal = 
//     | { type: 'BALL' }
//     | { type: 'RACKET' }
//     | { type: 'BOTH' }
//     | { type: 'VOLTAGE_UPDATE', voltage: number, firmware?: string }
//     | { type: 'UNKNOWN' };


// /**
//  * 【重构】新的、更智能的信号解析器
//  */
// function parseRocSignal(value: ArrayBuffer): ParsedSignal {
//     if (!value || value.byteLength < 1) return { type: 'UNKNOWN' };
    
//     const hexString = Array.from(new Uint8Array(value))
//         .map(byte => byte.toString(16).padStart(2, '0'))
//         .join('');

//     const firstByte = parseInt(hexString.substring(0, 2), 16);

//     // 1. 处理按键信号 (长度为1)
//     if (hexString.length === 2) {
//         if (firstByte === 1) return { type: 'BALL' };
//         if (firstByte === 2) return { type: 'RACKET' };
//         if (firstByte === 3) return { type: 'BOTH' };
//     }

//     // 2. 处理电量/固件信号 (以04开头，长度大于2)
//     if (firstByte === 4 && hexString.length > 2) {
//         // 解析电压: "0368" -> 368
//         const voltageRaw = parseInt(hexString.substring(2, 6), 16); 
//         const voltage = voltageRaw / 100.0; // 368 -> 3.68

//         let firmware: string | undefined = undefined;
//         // 如果包含固件信息: "03682c0015"
//         if (hexString.includes('2c')) {
//             const parts = hexString.split('2c');
//             if (parts.length > 1) {
//                 firmware = parts[1]; // "0015"
//             }
//         }
//         return { type: 'VOLTAGE_UPDATE', voltage, firmware };
//     }

//     return { type: 'UNKNOWN' };
// }

// /**
//  * 【新增】将电压值转换为百分比
//  * 根据需求：3.15V -> 0%, 3.99V -> 100%
//  */
// function convertVoltageToPercentage(voltage: number): number {
//     const minVoltage = 3.15;
//     const maxVoltage = 3.99;

//     if (voltage <= minVoltage) return 0;
//     if (voltage >= maxVoltage) return 100;

//     const percentage = ((voltage - minVoltage) / (maxVoltage - minVoltage)) * 100;
//     return Math.round(percentage); // 返回整数
// }


// class DomainInterface {
//   public initialize() {
//     console.log('[S_1_M_3] HW-domain bridge online.');

//     bleInternalBus.on('characteristic-changed', async ({ deviceId, value }) => {

//        // ▼▼▼ 新增的调试日志 ▼▼▼
//         // =================================================================
//         const rawHexString = Array.from(new Uint8Array(value))
//             .map(byte => byte.toString(16).padStart(2, '0'))
//             .join('');
//         console.log(`[S_1_M_3 DEBUG] Raw data received from ${deviceId}: 0x${rawHexString}`);
//         // =================================================================
//         // ▲▲▲ 调试日志结束 ▲▲▲

//       const signal  = parseRocSignal(value);
//         // 如果是未知信号，则直接忽略
//         if (signal.type === 'UNKNOWN') {
//             return;
//         }

//       const bluetoothStore = useBluetoothStore();
//       const gameStore = useP_7_store_3Store();
	  
	  
//        // =================================================================
//         //  【新增】使用 switch 来处理不同类型的信号
//         // =================================================================
//         switch (signal.type) {
//             case 'VOLTAGE_UPDATE': {
//                 console.log(`[S_1_M_3] Received VOLTAGE_UPDATE from ${deviceId}:`, signal);
//                 const percentage = convertVoltageToPercentage(signal.voltage);

//                 // 判断这个电量来自哪个队伍
//                 if (bluetoothStore.leftDevice.deviceId === deviceId) {
//                     // 更新 Y_7 store 中的 team1BatteryLevel
//                     // 注意：UI层会乘以100，所以这里我们存入小数 (e.g., 85% -> 0.85)
//                     gameStore.updateGameState({ team1BatteryLevel: percentage / 100 });
//                     console.log(`[S_1_M_3] Updated Team 1 battery to: ${percentage}%`);
//                 } else if (bluetoothStore.rightDevice.deviceId === deviceId) {
//                     gameStore.updateGameState({ team2BatteryLevel: percentage / 100 });
//                     console.log(`[S_1_M_3] Updated Team 2 battery to: ${percentage}%`);
//                 }
                
//                 // 如果有固件信息，可以保存在本地
//                 if (signal.firmware) {
//                     uni.setStorageSync(`firmware_${deviceId}`, signal.firmware);
//                     console.log(`[S_1_M_3] Saved firmware for ${deviceId}: ${signal.firmware}`);
//                 }
//                 // 电量更新不影响计分，直接返回
//                 return;
//             }

//             case 'BALL':
//             case 'RACKET':
//             case 'BOTH': {
//                 // 对于按键信号，执行我们之前的页面判断逻辑
//                 const pages = getCurrentPages();
//                 if (pages.length === 0) return;
//                 const currentPageRoute = pages[pages.length - 1].route || '';

//                 // 在蓝牙页面，只播报队名
//                 if (currentPageRoute.includes('P_3') || currentPageRoute.includes('P_6')) {
//                     if (signal.type === 'BALL') { // 只响应球键
//                         let teamName = '';
//                         if (bluetoothStore.leftDevice.deviceId === deviceId) teamName = bluetoothStore.leftDevice.teamName || '';
//                         else if (bluetoothStore.rightDevice.deviceId === deviceId) teamName = bluetoothStore.rightDevice.teamName || '';
                        
//                         if (teamName) {
//                             const audioFileName = TEAM_NAME_TO_AUDIO_FILE[teamName];
//                             if (audioFileName) {
//                                 const audioPath = `static/audio/${gameStore.currentVoice || 'USM1'}/${audioFileName}.mp3`;
//                                 gameStore.updateGameState({ audioSequence: [audioPath] });
//                             }
//                         }
//                     }
//                     return;
//                 }

//                 // 不在游戏页面，忽略
//                 if (!currentPageRoute.includes('P_4')) {
//                     return;
//                 }
                
//                 // 在游戏页面，执行计分逻辑
//                 break; // 跳出 switch，继续执行下面的计分代码
//             }
//         }
        
//         // --- 以下是计分逻辑，只有在游戏页面按键时才会执行 ---
//         const userStore = useUserStore();
//         const { userId } = userStore;

//         // 现在使用本地常量进行判断，如果不存在则提前返回
//         if (!userId) {
//             console.warn('[S_1_M_3] Not logged in, ignoring hardware event.');
//             return;
//         }

//         const team = deviceId === bluetoothStore.leftDevice.deviceId ? 'TEAM_1' : 'TEAM_2';
//         console.log(`[S_1_M_3] Parsed: ${signal.type} from ${team}. Calling domain adapter...`);

//       try {
//         let result: Partial<P7State> | E_1_21 | E_1_22 | E_1_25 | E_1_26;
//         switch (signal.type) {
//           case 'BALL':
//             const methodCode = team === 'TEAM_1' ? 'DSH_RECORD_WIN_P1' : 'DSH_RECORD_WIN_P2';
//             const recordWinDto: RecordWinDTO = { userId, methodCode };
//             result = await handleBallButton(recordWinDto);
//             if (result instanceof E_1_21) {
//               gameStore.updateGameState(result);
// 			  // 【新增日志】
//               console.log('[AUDIO DEBUG] Generated sequence:', JSON.stringify(result.audioSequence));  

//             } else if (result instanceof E_1_22) {
//               console.error('[S_1_M_3] Failed to record win:', result.reason);
//             }
//             break;

//           case 'RACKET': {
//             const clickCount = gameStore.incrementClickCount(team);
//             const racketPressDto: HandleRacketPressDTO = { userId, clickCount };
//             result = await handleRacketButton(racketPressDto);
//             if (result instanceof E_1_25) {
//               gameStore.updateGameState({ audioSequence: result.audioSequence });
			  
//             } else if (result instanceof E_1_26) {
//               console.error('[S_1_M_3] Failed to handle racket press:', result.reason);
//             }
//             break;
//           }

//           case 'BOTH':
//             const undoDto: UndoLastScoreDTO = { userId };
//             result = await handleUndoCombination(undoDto);
//             if (result instanceof E_1_21) {
//               gameStore.updateGameState(result);
			  
//             } else if (result instanceof E_1_22) {
//               console.error('[S_1_M_3] Failed to undo score:', result.reason);
//             }
//             break;
//         }
//       } catch (e) {
//         console.error('[S_1_M_3] Domain adapter error:', e);
//       }
//     });
//   }
// }
// export const domainInterface = new DomainInterface()
