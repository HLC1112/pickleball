<template>
  <button id="P_2_E_2" :style="style" @click="handleClick">
      <div class="P_2_E_2"></div>
  </button>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useButtonControl } from './P_2_C_1_control';
import { buttonProps, buttonEmits } from './P_2_C_1_U9_DOMAIN';

const props = defineProps();
const emit = defineEmits(buttonEmits);

const { handleClick } = useButtonControl();

// 更新 style 对象，移除背景图片相关的属性
const style = ref({
  left: '18px',
  top: '40px',
  width: '24px',
  height: '24px',
  position: 'absolute',
  zIndex: 2,
  border: 'none',
  backgroundImage: 'url("/static/images/P_2_E_2.png")',
  backgroundColor: 'transparent',
  backgroundRepeat: 'no-repeat', 
  backgroundSize: 'contain', 
  cursor: 'pointer',
  padding: 0,
});
</script>

<style scoped>
.button-icon {
  width: 100%;
  height: 100%;
  display: block; /* 移除图片下方的额外空间 */
}
</style>