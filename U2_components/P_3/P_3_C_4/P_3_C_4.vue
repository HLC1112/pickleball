<!-- FILE: src/U2_components/P_3/P_3_C_4/P_3_C_4.vue -->
<template>
  <div class="component-wrapper">
    <!-- 卡片背景图 -->
    <div
      id="P_3_E_7"
      :style="dynamicCardStyle"
    ></div>

    <!-- 已连接时，显示队伍名称 -->
    <div
      v-if="connectionState === 'connected'"
      id="P_3_E_8"
      :style="styles_P_3_E_8"
    >
      {{ teamName }}
    </div>

    <!-- 未连接时，显示连接状态 -->
    <div
      v-else
      id="P_3_E_9"
      :style="styles_P_3_E_9"
    >
      {{ connectionState }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
// 1. 从 control 文件导入逻辑
import { useP3C4Control } from './P_3_C_4_control';
// 2. 从 UI 文件导入样式
import { styles_P_3_E_7, styles_P_3_E_8, styles_P_3_E_9 } from './P_3_C_4_UI';

// 3. 从 control 文件获取所有响应式数据
const { connectionState, teamName, cardImage } = useP3C4Control();

// 4. 计算动态的背景图片样式
const dynamicCardStyle = computed(() => ({
  ...styles_P_3_E_7,
  backgroundImage: `url(${cardImage.value})`,
}));
</script>

<style scoped>
.component-wrapper {
  /* 原始代码中这里是 absolute，但为了在页面中正确布局，
     通常组件本身不应定义 absolute，而是由父容器控制。
     暂时保留，但建议后续优化。 */
  position: absolute; 
  top: 0px;
  left: 0px;
  width: 162px;
  height: 162px;
}
</style>
