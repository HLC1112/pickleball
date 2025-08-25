<template>
  <div :style="containerStyle">
    <input
      v-model="model"
      class="input-element"
      :placeholder="props.placeholder"
      :password="true"
      @input="handleEvent('input', $event)"
      @change="handleEvent('change', $event)"
      @focus="handleEvent('focus', $event)"
      @blur="handleEvent('blur', $event)"
    />
  </div>
</template>

<script setup lang="ts">
import { useInputStyle } from './P_1_C_10_button_UI';
const props = defineProps({
  placeholder: {
    type: String,
    default: '*Please enter your password'
  }
});
const model = defineModel<string>();
const emit = defineEmits(['focus', 'blur', 'input', 'change']);
const handleEvent = (eventName: 'focus' | 'blur' | 'input' | 'change', event: Event) => {
  emit(eventName, event);
};
const { containerStyle } = useInputStyle();
</script>

<style scoped>
.input-element {
  width: 100%;
  height: 100%;
  background-color: transparent;
  border: none;
  color: rgba(255,255,255,1);
  font-size: 15px;
  text-align: center;
  font-family: PingFangSC-regular;
  outline: none;
  box-sizing: border-box;
}
.input-element::placeholder {
  color: rgba(255,255,255,0.7);
}
</style>