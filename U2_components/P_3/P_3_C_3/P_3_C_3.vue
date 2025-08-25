<!-- FILE: src/U2_components/P_3/P_3_C_3/P_3_C_3.vue -->
<template>
   <picker
     :style="styles"
     :range="teamList"
     :value="currentIndex"
     @change="handleSelect"
   >
     <!-- picker 内部需要一个 view 来显示当前选中的值 -->
     <view class="picker-view">
       {{ selectedTeamName || 'Please select one' }}
     </view>
   </picker>
</template>

<script setup lang="ts">
// 1. 从 control 文件导入逻辑
import { useP3C3Control } from './P_3_C_3_control';
// 2. 从 UI 文件导入样式
import { styles } from './P_3_C_3_UI';

// 【修改】获取 control 提供的所有数据和方法
const { teamList, selectedTeamName, currentIndex, handleSelect } = useP3C3Control();
</script>

<style scoped>
/* 【新增】为 picker 的内部 view 添加样式 */
.picker-display-box {
  box-sizing: border-box;
  display: flex;
  justify-content: space-between; /* 让文字和箭头分开 */
  align-items: center;
  width: 100%;
  height: 100%;
  padding: 0 8px;
  background-color: #fff;
  border: 1px solid #bbb;
}

.picker-text {
  font-family: PingFangSC-regular;
  font-size: 15px;
  color: #000;
}

/* 使用 CSS 绘制一个向下的三角形箭头 */
.picker-arrow {
  width: 0;
  height: 0;
  border-left: 5px solid transparent;
  border-right: 5px solid transparent;
  border-top: 6px solid #888; /* 箭头的颜色 */
}
</style>
