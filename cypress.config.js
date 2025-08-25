// 文件路径: cypress.config.js
const { defineConfig } = require('cypress');

module.exports = defineConfig({
  e2e: {
    baseUrl: 'http://localhost:5173', // 请将这里替换为您uni-app的实际本地开发地址
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});