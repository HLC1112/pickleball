<!-- 蓝色问号提示；支持 hover 与按压显示 -->
<template>
  <div
    class="tip"
    :title="text || ''"
    aria-label="help"
    @touchstart="pressed = true"
    @touchend="pressed = false"
    @mousedown="pressed = true"
    @mouseup="pressed = false"
    @mouseleave="pressed = false"
  >
    ?
    <!-- 触屏/按压显示 -->
    <div class="tooltip" v-if="text" v-show="pressed">
      {{ text }}
    </div>
    <!-- H5 悬浮显示 -->
    <div class="tooltip hover" v-if="text">
      {{ text }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
defineProps<{ text?: string | null }>();
const pressed = ref(false);
</script>

<style scoped>
.tip {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: #1976d2;
  color: #fff;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  margin-right: 8px;
  position: relative;
  cursor: help;
  user-select: none;
}
.tooltip {
  position: absolute;
  left: 26px;
  top: 0;
  background: #ffffff;
  border: 1px solid #e0e0e0;
  box-shadow: 0 4px 12px rgba(0,0,0,0.12);
  padding: 10px 12px;
  border-radius: 8px;
  width: 220px;
  color: #333;
  z-index: 10;
}
.tooltip.hover { display: none; }
@media (any-hover: hover) {
  .tip:hover .tooltip.hover { display: block; }
}
@media (any-hover: none) {
  .tooltip.hover { display: none !important; }
}
</style>
