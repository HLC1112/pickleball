<template>
  <div class="component-wrapper">
    <div
      id="P_3_E_7"
      :style="dynamicCardStyle"
    ></div>
    <div
      v-if="connectionState === 'connected'"
      id="P_3_E_8"
      :style="styles_P_3_E_8"
    >
      {{ teamName }}
    </div>
    <div
      v-if="connectionState !== 'connected'"
      id="P_3_E_9"
      :style="styles_P_3_E_9"
    >
      {{ connectionState }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'; // 引入 computed
import { useControl } from './P_3_C_4_control';
import { propsDef } from './P_3_C_4_STATE';
import { styles_P_3_E_7, styles_P_3_E_8, styles_P_3_E_9 } from './P_3_C_4_UI';

const props = defineProps(propsDef);
const emit = defineEmits(['listen_bluetooth_signal']);

const { connectionState, cardImage, teamName } = useControl(props, emit);

// 创建计算属性，合并静态样式和动态背景图
const dynamicCardStyle = computed(() => {
  return {
    ...styles_P_3_E_7,
    backgroundImage: `url(${cardImage.value})`,
  };
});
</script>

<style scoped>
.component-wrapper {
  position: absolute;
  top: 0px;
  left: 0px;
  width: 162px;
  height: 162px;
}
</style>