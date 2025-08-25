<!-- FILE: src/U2_components/P_3/P_3_C_5/P_3_C_5.vue -->
<template>
  <picker
    :style="styles"
    :range="teamList"
    :value="currentIndex"
    @change="handleSelect"
  >
    <view class="picker-view">
      {{ selectedTeamName || 'Please select one' }}
    </view>
  </picker>
</template>

<script setup lang="ts">
// 1. 从 control 文件导入逻辑
import { useP3C5Control } from './P_3_C_5_control';
// 2. 从 UI 文件导入样式
import { styles } from './P_3_C_5_UI';

// 【修改】从 control 获取 picker 所需的所有数据和方法
const { teamList, selectedTeamName, currentIndex, handleSelect } = useP3C5Control();
</script>

<style scoped>
/* 【修改】为 picker 的内部 view 添加样式，使其看起来像一个输入框 */
.picker-view {
  box-sizing: border-box;
  display: flex;
  /* 【修改】将 space-between 改为 flex-start，让文字左对齐 */
  justify-content: flex-start;
  align-items: center;
  width: 100%;
  height: 100%;
  padding: 0 8px;
  background-color: #fff;
  border: 1px solid #bbb;
}
</style>