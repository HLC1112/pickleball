<template>
  <div :style="style">
    <input
      id="P_2_E_9"
      v-model="model"
      class="input-element"
      :placeholder="props.placeholder"
      :disabled="props.disabled"
      :type="props.type"
      @input="handleEvent('input', $event)"
      @focus="handleEvent('focus', $event)"
      @blur="handleEvent('blur', $event)"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { inputProps, inputEmits } from './P_2_C_5_U9_DOMAIN';

const props = defineProps(inputProps);
const emit = defineEmits(inputEmits);
const model = defineModel<string | number>();

const handleEvent = (eventName: 'input' | 'focus' | 'blur', event: any) => {
  emit(eventName, event);
};


const style = computed(() => ({
  left: '46px',
  top: '429px',
  width: '296px',
  height: '40px',
  lineHeight: '22px',
  borderRadius: '50px',
  backgroundColor: 'rgba(245,235,224,1)',
  border: '1px solid rgba(212,157,80,1)',
  zIndex: 3,
  position: 'absolute',
  boxSizing: 'border-box',
  padding: '0 15px',
}));
</script>

<style scoped>
.input-element {
  width: 100%;
  height: 100%;
  color: rgba(175,146,106,1);
  font-size: 15px;
  font-family: 'PingFangSC-regular';
  text-align: center;
  background-color: transparent;
  border: none;
  outline: none;
}
#P_2_E_9::placeholder {
  color: rgba(175,146,106,1);
}
</style>