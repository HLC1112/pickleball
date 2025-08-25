<template>
  <div :style="style">
    <input
      id="P_2_E_5"
      class="input-element"
      :style="{ lineHeight: style.lineHeight }"
      :value="props.modelValue"
      :placeholder="props.placeholder"
      :password="props.password"
      :disabled="props.disabled"
      :type="props.type"
      @input="handleInput"
      @focus="handleFocus"
      @blur="handleBlur"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { inputProps, inputEmits } from './P_2_C_2_U9_DOMAIN';
const props = defineProps(inputProps);
const emit = defineEmits(inputEmits);
const handleInput = (e: any) => {
  emit('update:modelValue', e.detail.value);
  emit('input', e); 
};

const handleFocus = (e: any) => {
  emit('focus', e);
};

const handleBlur = (e: any) => {
  emit('blur', e);
};

const style = computed(() => ({
  left: '46px',
  top: '234px',
  width: '296px',
  height: '40px',
  lineHeight: '22px',
  borderRadius: '50px',
  backgroundColor: 'rgba(245,235,224,1)',
  color: 'rgba(175,146,106,1)',
  fontSize: '15px',
  textAlign: 'center',
  fontFamily: 'PingFangSC-regular',
  border: '1px solid rgba(212,157,80,1)',
  zIndex: 3,
  position: 'absolute',
  boxSizing: 'border-box',
  padding: '0 15px'
}));
</script>

<style scoped>
.input-element {
  width: 100%;
  height: 100%;
  color: inherit;
  font-size: inherit; 
  font-family: inherit; 
  text-align: inherit; 
  background-color: transparent;
  border: none;
  outline: none;
}
.input-element::placeholder {
  color: rgba(175,146,106,0.8); 
}
</style>