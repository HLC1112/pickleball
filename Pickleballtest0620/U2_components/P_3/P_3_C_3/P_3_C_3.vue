// U2_components/P_3/P_3_C_3/P_3_C_3.vue
<template>
  <select
    :style="styles"
    v-model="selectedTeam"
    @change="handleSelect"
  >
    <option disabled value="">Please select one</option>
    <option v-for="device in team1DeviceList" :key="device.id" :value="device.name">
      {{ device.name }}
    </option>
  </select>
</template>

<script setup lang="ts">
import { useControl } from './P_3_C_3_control';
import { propsDef, emits } from './P_3_C_3_STATE';
import { styles } from './P_3_C_3_UI';

const props = defineProps(propsDef);
const emit = defineEmits(emits);

const { selectedTeam, team1DeviceList, handleSelect } = useControl(props, emit);

</script>

<style scoped>
/* Basic styling for the select element can be added here if needed */
select {
  box-sizing: border-box;
}
</style>