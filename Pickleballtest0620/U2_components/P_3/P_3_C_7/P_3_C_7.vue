// U2_components/P_3/P_3_C_7/P_3_C_7.vue
<template>
  <button
    :style="styles"
    @click="handleClick"
    :disabled="isSaving"
  >
    {{ isSaving ? 'SAVING...' : "LET'S ROC!" }}
  </button>
</template>

<script setup lang="ts">
import { useControl } from './P_3_C_7_control';
import { propsDef, emits } from './P_3_C_7_STATE';
import { styles } from './P_3_C_7_UI';

const props = defineProps(propsDef);
const emit = defineEmits(emits);

const { isSaving, handleClick } = useControl(props, emit);

</script>

<style scoped>
button:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}
</style>