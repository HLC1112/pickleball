// ===================================================================
// FILE: src/U7_utils/page_context.ts (新文件)
// 职责: 提供一个函数，用于在任何时候获取当前用户界面的上下文模块名称。
// ===================================================================

/**
 * 获取当前页面的路由，并根据预设的映射关系返回对应的 'fromModule' 字符串。
 * 这是为了在调用 /ROC/EventProcess API 时，能够根据用户所在的页面提供正确的上下文。
 * @returns {string} - 代表当前模块的字符串 (e.g., 'Home', 'Score', 'Setting').
 */
export function getCurrentModuleFromPage(): string {
    // uni-app 的全局方法，用于获取当前页面栈的实例。
    const pages = getCurrentPages();

    // 如果页面栈为空（不太可能在用户操作时发生，但作为安全校验），返回默认值。
    if (!pages || pages.length === 0) {
        console.warn('[PageContext] Could not get current pages, defaulting to "ROCApp"');
        return 'ROCApp';
    }

    // 页面栈的最后一个元素就是当前显示的页面。
    const currentPage = pages[pages.length - 1];
    const currentPageRoute = currentPage.route;

    console.log(`[PageContext] Current page route is: ${currentPageRoute}`);

    // 根据页面路由返回对应的模块名称
    switch (currentPageRoute) {
        case 'U1_pages/P_1': // 首页
            return 'Home';
        
        case 'U1_pages/P_4': // 计分页面
            return 'Score';

        case 'U1_pages/P_5': // 设置页
            return 'Setting';

        case 'U1_pages/P_3': // 蓝牙自动连接页
            return 'AutoBT';
        
        case 'U1_pages/P_6': // 蓝牙手动连接页
            return 'ManualBT';

        default:
            // 如果当前页面不在我们的映射列表中，返回一个通用的默认值。
            return 'ROCApp';
    }
}