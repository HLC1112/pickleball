import { navigationMap } from './U5_map'; 

export function initializeRouterListeners() {
  console.log('[Router] Login navigation is now handled by UI components. No global listener needed.');
}

export function appNavigate(componentId: string) {
  const targetPageId = navigationMap[componentId];

  if (!targetPageId) {
    console.warn(`未在 navigationMap 中找到组件ID "${componentId}" 的导航目标。`);
    return;
  }

  if (targetPageId === 'GO_BACK') {
    uni.navigateBack();
  } else if (targetPageId === 'EXTERNAL_LINK') {
    console.warn(`组件 "${componentId}" 触发了一个外部链接/弹窗操作。请自行实现。`);
  } else {
    const url = `/U1_pages/${targetPageId}`;
    
    uni.navigateTo({
      url: url,
      fail: (err) => {
        console.error(`导航到 ${url} 失败`, err);
      }
    });
  }
}