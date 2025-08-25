// 文件: C:\Users\Administrator\Desktop\0703\Pickleballtest0620\U14_FSM\appMachineSingleton.ts (新文件)

import { createActor } from 'xstate';
import { appMachine } from '@/U14_FSM/appMachine';

// 只创建和导出最纯粹的状态机 actor
const appMachineActor = createActor(appMachine).start();

export { appMachineActor };