<template>
  <div class="confirm-password-container" :style="style">
    <input
      v-model="model"
      class="input-field"
      :placeholder="props.placeholder"
      :password="true"
      :class="{ 'error-border': !isMatch && model }"
      @blur="handleBlur"
    />
    <div v-if="!isMatch && model" class="error-message">
      *Passwords do not match
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { inputProps, inputEmits } from './P_2_C_7_U9_DOMAIN';

const props = defineProps(inputProps);
const emit = defineEmits(inputEmits);
const model = defineModel<string>();

const isMatch = computed(() => {
  if (!model.value) {
    return true;
  }
  return model.value === props.passwordToMatch;
});

const handleBlur = (event: any) => {
  emit('blur', event);
};

const style = computed(() => ({
  position: 'absolute',
  left: '46px',
  top: '559px',
  width: '296px',
  height: '60px', 
  zIndex: 3,
}));
</script>

<style scoped>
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
  top: 43px; /* 位于输入框下方 */
  left: 0;
  right: 0;
  line-height: 1;
  color: rgba(255,0,0,1);
  font-size: 13px;
  text-align: center;
  font-family: 'SourceHanSansSC-regular';
}
</style>