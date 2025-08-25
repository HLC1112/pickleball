<template>
  <div class="email-input-container">
    <input
      v-model="model"
      type="email"
      :placeholder="props.placeholder"
      class="input-field"
      :class="{ 'error-border': props.error }"
      @blur="handleBlur"
    />
    <div v-if="props.error" class="error-message">
      *Email error or already exists
    </div>
  </div>
</template>

<script setup lang="ts">
import { inputProps, inputEmits } from './P_2_C_4_U9_DOMAIN';

const props = defineProps(inputProps);
const model = defineModel<string>(); 
const emit = defineEmits(inputEmits);
const handleBlur = (event: any) => {
  emit('blur', event);
};
</script>

<style scoped>
.email-input-container {
  position: absolute;
  left: 46px;
  top: 363px;
  width: 296px;
  height: 60px; 
  z-index: 3;
}

.input-field {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 40px;
 
  padding: 0 15px;
  line-height: 22px;
  border-radius: 50px;
  background-color: rgba(245,235,224,1);
  color: rgba(175,146,106,1);
  font-size: 15px;
  text-align: center;
  font-family: PingFangSC-regular;
  border: 1px solid rgba(212,157,80,1);
  box-sizing: border-box;
  outline: none;
}

.input-field::placeholder {
  color: rgba(175,146,106,1);
}

.error-border {
  border-color: rgba(255,0,0,1) !important;
}

.error-message {
  position: absolute;
  top: 43px; 
  left: 0;
  right: 0; 
  line-height: 1;
  color: rgba(255,0,0,1);
  font-size: 13px;
  text-align: center; 
  font-family: 'SourceHanSansSC-regular';
}
</style>