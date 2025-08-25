// 文件路径: cypress/e2e/initial_load.cy.js

describe('应用加载测试', () => {
  it('应该成功加载主页并显示正确的标题', () => {
    // 步骤 1: 访问应用的根URL
    // Cypress 会自动从您的 cypress.config.js 文件中获取 baseUrl
    cy.visit('/');

    // 步骤 2: 查找页面上的标题元素
    // 【故意让测试失败】我们在这里查找一个不存在的文本，以触发CI的失败分析流程
    cy.contains('h1', '一个不存在的标题').should('be.visible');
  });
});