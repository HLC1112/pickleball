<template>
  <div class="toggle">
    <button :class="['btn', value==='y' ? 'on' : 'off']" @click="setYes">Yes</button>
    <button :class="['btn', value==='n' ? 'on' : 'off']" @click="setNo">No</button>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{ modelValue?: string | null | undefined }>();
const emit = defineEmits<{ (e:'update:modelValue', v:string):void }>();

/** 空值默认 'n'，并规范成小写 'y'/'n' */
const value = computed<string>(() => {
  const v = (props.modelValue ?? 'n').toString().toLowerCase();
  return v === 'y' ? 'y' : 'n';
});

function setYes() { emit('update:modelValue', 'y'); }
function setNo()  { emit('update:modelValue', 'n'); }
</script>

<style scoped>
.toggle {
  display: inline-flex;
  border: 1px solid #e0e0e0;
  border-radius: 23px;
  overflow: hidden;
  width: 153px;
  height: 46px;
  background: #fff;
}
.btn {
  flex: 1 1 0;
  border: none;
  outline: none;
  background: #f2f2f2;
  font-size: 16px;
  font-weight: 600;
}
.btn.on {
  background: #e74c3c;
  color: #fff;
}
.btn.off {
  background: #f2f2f2;
  color: #666;
}
</style>
