/**
 * @file auto_login_U3_API.ts
 * @description API 代理文件 (API Proxy)
 *
 * @description 核心职责:
 * 1. 从全局 API 模块中导入真正的 `fastLogin` 函数。
 * 2. 将其重新导出，为本模块(P_1_C_17)的控制层提供一个稳定、本地化的依赖接口。
 */

export { fastLogin } from '../../../U3_api/P_2_api';