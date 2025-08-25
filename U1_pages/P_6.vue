<template>
  <!-- 根容器：铺满视口，并处理刘海安全区 -->
  <div class="page-container">
    <div class="content-wrapper">
      <div class="title">Mannual ROC Connect</div>

      <!-- ROC1 卡片区 -->
      <div class="roc-section">
        <P_6_C_1 />
        <P_6_C_6 />
      </div>

      <!-- ROC2 卡片区 -->
      <div class="roc-section">
        <P_6_C_2 />
        <P_6_C_7 />
      </div>

      <!-- 可用设备列表 -->
      <P_6_C_3 />

      <!-- 按钮区 -->
      <P_6_C_4 />
      <P_6_C_5 />
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import { eventBus } from '@/U15_event_bus/event_bus';

import P_6_C_1 from '@/U2_components/P_6/P_6_C_1/P_6_C_1.vue';
import P_6_C_2 from '@/U2_components/P_6/P_6_C_2/P_6_C_2.vue';
import P_6_C_3 from '@/U2_components/P_6/P_6_C_3/P_6_C_3.vue';
import P_6_C_4 from '@/U2_components/P_6/P_6_C_4/P_6_C_4.vue';
import P_6_C_5 from '@/U2_components/P_6/P_6_C_5/P_6_C_5.vue';
import P_6_C_6 from '@/U2_components/P_6/P_6_C_6/P_6_C_6.vue';
import P_6_C_7 from '@/U2_components/P_6/P_6_C_7/P_6_C_7.vue';

onMounted(() => {
  // 进入页面后拉取颜色配置
  eventBus.emit('CMD:FETCH_COLOR_CONFIG');
});
</script>

<style scoped>
/* 1) 根容器：100vw/100vh，安全区适配 */
.page-container {
  width: 100vw;
  height: 100vh;
  min-height: 100vh;
  display: flex;
  background-color: #f3f4f6;
  padding-top: calc(env(safe-area-inset-top, 0px) + 12px);
  padding-bottom: calc(env(safe-area-inset-bottom, 0px) + 12px);
  padding-left: 12px;
  padding-right: 12px;
  box-sizing: border-box;
}

/* 2) 内容容器：间距拉大为 24px，整体更舒展 */
.content-wrapper {
  flex: 1 1 auto;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: 24px;                 /* ← 从 16px 提到 24px */
  overflow-y: auto;
  background-color: #ffffff;
  border-radius: 16px;
  box-shadow: 0 4px 14px rgba(0,0,0,0.06);
  box-sizing: border-box;
  padding: 20px;             /* ← 内边距略增 */
}

/* 3) 标题 */
.title {
  font-size: 24px;
  line-height: 30px;
  font-weight: 700;
  color: #111827;
  text-align: left;
  padding: 4px 2px 8px 2px;
}

/* 4) ROC 外框（最外层卡片）：放大高度与留白，增加层次感 */
.roc-section {
  width: 100%;
  background-color: #fafafa;
  border: 1px solid #e8e8e8;
  border-radius: 14px;       /* 圆角略大 */
  padding: 16px 14px;        /* 纵向留白更足 */
  box-sizing: border-box;
  box-shadow: 0 6px 14px rgba(0,0,0,0.05);
  display: flex;
  flex-direction: column;
  row-gap: 12px;
  /* 关键：让每个外框“看起来更大” */
  min-height: clamp(140px, 18vh, 260px);
}

/* 横屏适配：外框再高一些，避免显得挤 */
@media (orientation: landscape) {
  .content-wrapper {
    padding: 18px 20px;
    gap: 22px;
  }
  .roc-section {
    min-height: clamp(140px, 22vh, 320px);
  }
}
</style>
