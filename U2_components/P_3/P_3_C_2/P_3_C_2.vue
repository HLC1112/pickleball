<!-- FILE: src/U2_components/P_3/P_3_C_2/P_3_C_2.vue -->
<template>
  <div class="component-wrapper">
    <!-- 卡片背景图 -->
    <div
      id="P_3_E_3"
      :style="dynamicCardStyle"
    ></div>

    <!-- 已连接时，显示队伍名称 -->
    <div
      v-if="connectionState === 'connected'"
      id="P_3_E_4"
      :style="styles_P_3_E_4"
    >
      {{ teamName }}
    </div>
    <!-- 未连接时，显示连接状态 -->
    <div
      v-else
      id="P_3_E_5"
      :style="styles_P_3_E_5"
    >
      {{ connectionState }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
// 1. 从 control 文件导入逻辑
import { useP3C2Control } from './P_3_C_2_control';
// 2. 从 UI 文件导入样式
import { styles_P_3_E_3, styles_P_3_E_4, styles_P_3_E_5 } from './P_3_C_2_UI';

// 3. 从 control 文件获取所有响应式数据
const { connectionState, teamName, cardImage } = useP3C2Control();

// 4. 计算动态的背景图片样式
const dynamicCardStyle = computed(() => ({
  ...styles_P_3_E_3,
  backgroundImage: `url(${cardImage.value})`,
}));
</script>

<style scoped>
.component-wrapper {
  position: relative;
  top: 0px;
  left: 0px;
  width: 100%;
  height: 100%;
}
</style>
