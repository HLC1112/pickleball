// src/main.js
import './U7_utils/polyfills'; 
import { createSSRApp } from 'vue'
import { createPinia }   from 'pinia'
import App               from './App.vue'


export function createApp () {
  /* 1️⃣ 创建应用实例 */
  const app  = createSSRApp(App)

  /* 2️⃣ 最先挂载 Pinia —— 防止任何单例过早 useStore() */
  const pinia = createPinia()
  app.use(pinia)

  /* 3️⃣ 如需其他全局插件，放在 Pinia 之后 */
  // app.use(ElementPlus)

  /* 4️⃣ 返回给 uni-app / Vue SSR */
  return { app }
}
