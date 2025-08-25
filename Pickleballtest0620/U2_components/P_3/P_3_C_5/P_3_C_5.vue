// U2_components/P_3/P_3_C_5/P_3_C_5.vue
<template>
  <select
    :style="styles"
    v-model="selectedTeam"
    @change="handleSelect"
  >
    <option disabled value="">Please select one</option>
    <option v-for="device in team2DeviceList" :key="device.id" :value="device.name">
      {{ device.name }}
    </option>
  </select>
</template>

<script setup lang="ts">
import { useControl } from './P_3_C_5_control';
import { propsDef, emits } from './P_3_C_5_STATE';
import { styles } from './P_3_C_5_UI';

const props = defineProps(propsDef);
const emit = defineEmits(emits);

const { selectedTeam, team2DeviceList, handleSelect } = useControl(props, emit);
</script>

<style scoped>
select {
  box-sizing: border-box;
}
</style>