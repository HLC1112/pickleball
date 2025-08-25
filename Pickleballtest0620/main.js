import App from './App'

// #ifndef VUE3
import Vue from 'vue'
import './uni.promisify.adaptor'
Vue.config.productionTip = false
App.mpType = 'app'
const app = new Vue({
  ...App
})
app.$mount()
// #endif

// #ifdef VUE3
import { createSSRApp } from 'vue'

// 1. 导入 Pinia
import { createPinia } from 'pinia'

// 2. 导入 Element Plus 及其样式
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'


export function createApp() {
  const app = createSSRApp(App)

  // 3. 创建并使用 Pinia 实例
  const pinia = createPinia()
  app.use(pinia)

  // 4. 使用 Element Plus 插件
  app.use(ElementPlus)

  return {
    app
  }
}
// #endif
