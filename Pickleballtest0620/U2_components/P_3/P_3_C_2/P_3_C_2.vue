// U2_components/P_3/P_3_C_2/P_3_C_2.vue
<template>
  <div class="component-wrapper">
    <div
      id="P_3_E_3"
      :style="dynamicCardStyle"
    ></div>

    <div
      v-if="connectionState === 'connected'"
      id="P_3_E_4"
      :style="styles_P_3_E_4"
    >
      {{ teamName }}
    </div>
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
import { useControl } from './P_3_C_2_control';
import { propsDef } from './P_3_C_2_STATE';
import { styles_P_3_E_3, styles_P_3_E_4, styles_P_3_E_5 } from './P_3_C_2_UI';

const props = defineProps(propsDef);
const emit = defineEmits(['listen_bluetooth_signal']);

const { connectionState, cardImage, teamName } = useControl(props, emit);

// 创建一个计算属性来合并静态样式和动态背景图
const dynamicCardStyle = computed(() => {
  return {
    ...styles_P_3_E_3,
    backgroundImage: `url(${cardImage.value})`,
  };
});
</script>

<style scoped>
.component-wrapper {
  position: relative;
  width: 100%;
  height: 100%;
}
</style>