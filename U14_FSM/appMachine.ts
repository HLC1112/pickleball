// 文件: C:\Users\Administrator\Desktop\0703\Pickleballtest0620\U14_FSM\appMachine.ts (新文件) 

// 1. 引入 XState
import { createMachine, assign } from 'xstate';

interface AppContext {
  error: string | null;
  user: { userId: string; authToken: string; } | null;
  loginData: { account: string; password: string; rememberMe: boolean } | null;
  registerData: any | null; // 新增：用于存储注册表单数据
}

type AppEvent =
  | { type: 'LOGIN'; data: { account: string; password: string; rememberMe: boolean } }
  | { type: 'REGISTER'; data: any } // 新增：注册事件
  | { type: 'LOGOUT' }
  | { type: 'SUCCESS'; data: any }
  | { type: 'FAIL'; error: string };

export const appMachine = createMachine({
  id: 'appFSM',
  types: {} as { context: AppContext, events: AppEvent },
  context: {
    error: null,
    user: null,
    loginData: null,
  },
  initial: 'idle',
  states: {
    idle: {
      on: {
        LOGIN: {
          target: 'authenticating',
          actions: assign({
            loginData: ({ event }) => event.data,
            error: null, // 清除之前的错误
          }),
        },
        // ★★★ 新增转换 ★★★
        REGISTER: {
          target: 'registering',
          actions: assign({
            registerData: ({ event }) => event.data,
            error: null,
          })
        }
      },
    },
    authenticating: {
      // 此状态现在只是等待外部（U5_router）完成登录逻辑后发送 SUCCESS 或 FAIL 事件
      on: {
        SUCCESS: {
          target: 'loggedIn',
          actions: assign({
            user: ({ event }) => event.data,
            error: null,
          })
        },
        FAIL: {
          target: 'idle',
          actions: assign({
            error: ({ event }) => event.error,
            user: null,
          })
        }
      }
    },
    // ★★★ 新增状态 ★★★
    registering: {
      on: {
        SUCCESS: {
          target: 'loggedIn', // 注册成功即登录
          actions: assign({
            user: ({ event }) => event.data,
            error: null,
          })
        },
        FAIL: {
          target: 'idle',
          actions: assign({
            error: ({ event }) => event.error,
            user: null,
          })
        }
      }
    },
    loggedIn: {
      on: {
        LOGOUT: { 
          target: 'idle',
          actions: assign({ user: null, loginData: null })
        },
      },
    },
  },
});
