<template>
  <div v-if="props.visible" id="P_2_E_16" :style="ui.style" role="alert">
    {{ props.text }}
  </div>
</template>

<script setup lang="ts">
import { alertProps } from './P_2_C_10_U9_DOMAIN';
import { useUi } from './P_2_C_10_UI';


const props = defineProps(alertProps);


const { ui } = useUi();
</script>

<style scoped>

</style>