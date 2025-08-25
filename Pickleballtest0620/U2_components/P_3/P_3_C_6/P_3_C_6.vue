// U2_components/P_3/P_3_C_6/P_3_C_6.vue
<template>
  <div v-if="isSearching" :style="styles">
    Searching for Devices...
  </div>
</template>

<script setup lang="ts">
import { useControl } from './P_3_C_6_control';
import { propsDef } from './P_3_C_6_STATE';
import { styles } from './P_3_C_6_UI';

const props = defineProps(propsDef);

const { isSearching } = useControl(props);
</script>