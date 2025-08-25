import { ref, computed, onMounted, onUnmounted, CSSProperties } from 'vue';

// 确保你已经安装了 uni-app 的类型定义： npm i -D @types/uni-app
// 这会让 TypeScript 识别 uni 对象
declare const uni: any;

/**
 * 针对 Uni-app 环境的、安全的、响应式的视口缩放组合式函数.
 * 它会使设计稿内容在保持宽高比的前提下，完整地在屏幕中居中显示。
 * @param designWidth 设计稿宽度
 * @param designHeight 设计稿高度
 * @returns 返回一个包含响应式 pageStyle 的对象
 */
export function useViewportScaler(designWidth: number, designHeight: number) {
  // 1. 初始化屏幕尺寸为 null
  const viewportWidth = ref<number | null>(null);
  const viewportHeight = ref<number | null>(null); // 【新增】增加 viewportHeight

  // 2. 在 onMounted 钩子中安全地获取系统信息
  onMounted(() => {
    const updateViewportSize = () => {
      try {
        const systemInfo = uni.getSystemInfoSync();
        viewportWidth.value = systemInfo.windowWidth;
        viewportHeight.value = systemInfo.windowHeight; // 【新增】获取窗口高度
      } catch (e) {
        console.error("获取系统信息失败", e);
      }
    };

    // 首次挂载时执行一次
    updateViewportSize();

    // 监听窗口大小变化
    const handleResize = (res: any) => {
        if (res.size) {
            viewportWidth.value = res.size.windowWidth;
            viewportHeight.value = res.size.windowHeight; // 【新增】更新窗口高度
        }
    };
    uni.onWindowResize(handleResize);

    // 3. 在组件卸载时移除监听器
    onUnmounted(() => {
      uni.offWindowResize(handleResize);
    });
  });

  // 4. 计算属性来生成样式
  const pageStyle = computed((): CSSProperties => {
    // 在获取到屏幕尺寸前，先隐藏内容，防止闪烁
    if (viewportWidth.value === null || viewportHeight.value === null) {
      return {
        width: `${designWidth}px`,
        height: `${designHeight}px`,
        visibility: 'hidden',
      };
    }

    // 【修改】计算正确的“等比缩放 (Fit)”比例
    // 分别计算宽度和高度的缩放比
    const scaleX = viewportWidth.value / designWidth;
    const scaleY = viewportHeight.value / designHeight;
    // 取其中较小的值，确保内容能完整显示
    const scale = Math.min(scaleX, scaleY);

    // 【修改】返回包含居中和缩放逻辑的完整样式
    return {
      width: `${designWidth}px`,
      height: `${designHeight}px`,
      // 使用经典的绝对定位+Transform居中方案
      position: 'absolute',
      left: '50%',
      top: '50%',
      // 先用 translate(-50%, -50%) 将元素的中心点移动到屏幕中心，然后再进行缩放
      transform: `translate(-50%, -50%) scale(${scale})`,
      // transform-origin 不再需要，或可设为 'center center'
      visibility: 'visible',
    };
  });

  return {
    pageStyle,
  };
}