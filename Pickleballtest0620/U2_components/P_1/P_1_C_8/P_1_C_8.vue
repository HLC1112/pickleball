<template>
  <div class="dialog-overlay" @click="handleClose">
    <div class="dialog-content" :style="dialogStyle" @click.stop>
      <div class="P_1_E_11">Referee on Court</div>
      <slot>
        <P_1_C_9 />
        <P_1_C_10 />
        <P_1_C_12 />
        <P_1_C_13 />
        <P_1_C_14 />
        <P_1_C_15 />
        <P_1_C_16 />
      </slot>
    </div>
  </div>
</template>


<script setup lang="ts">

import { useDialogControl } from './P_1_C_8_button_control';
import { useDialogStyle } from './P_1_C_8_button_UI';
import P_1_C_9 from '../P_1_C_9/P_1_C_9.vue';
import P_1_C_10 from '../P_1_C_10/P_1_C_10.vue';
import P_1_C_12 from '../P_1_C_12/P_1_C_12.vue';
import P_1_C_13 from '../P_1_C_13/P_1_C_13.vue';
import P_1_C_14 from '../P_1_C_14/P_1_C_14.vue';
import P_1_C_15 from '../P_1_C_15/P_1_C_15.vue';
import P_1_C_16 from '../P_1_C_16/P_1_C_16.vue';

const emit = defineEmits(['close']);

const { dialogStyle } = useDialogStyle();

const { handleClose } = useDialogControl(emit);
</script>

<style scoped>
.dialog-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: rgba(0, 0, 0, 0);
  display: flex;
  justify-content: center;
  align-items: center; 
  z-index: 4;
  cursor: pointer;
}

.dialog-content {
  position: absolute;
  width: 393px;
  height: 596px;
  background-color: white;
  border-radius: 20px;
  overflow: hidden; 
}

.P_1_E_11 {
  position: absolute;
  left: 115px; 
  top: 30px;
  width: 100%;
  height: 22px;
  line-height: 22px;
  color: rgba(255,255,255,1); 
  font-size: 20px;
  text-align: r; 
  font-family: 'PingFangSC-regular';
  z-index: 4;
}
</style>