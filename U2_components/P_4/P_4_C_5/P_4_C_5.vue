// ===================================================================
// FILE: src/U2_components/P_4/P_4_C_5/P_4_C_5.vue
// 职责: 组合所有部分，渲染最终的UI。
// ===================================================================
<template>
  <div :style="styles.wrapper">
    <button :style="styles.button" @click="toggleMenu">
      {{ buttonText }}
    </button>
    <div v-if="isMenuOpen" :style="styles.dropdownMenu">
      <ul :style="styles.ul">
        <li 
          v-for="option in voiceOptions" 
          :key="option.value" 
          :style="styles.li" 
          @click="handleOptionClick(option)" 
          class="dropdown-item"
        >
          {{ option.label }}
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useControl } from './P_4_C_5_control';
import { propsDef, emits } from './P_4_C_5_STATE';
import * as styles from './P_4_C_5_UI';

const emit = defineEmits(emits);
const { 
  isMenuOpen, 
  buttonText, 
  voiceOptions, 
  toggleMenu, 
  handleOptionClick 
} = useControl(emit);
</script>

<style scoped>
.dropdown-item:hover {
  background-color: rgba(55, 127, 127, 0.8);
}
.dropdown-item:last-child {
  border-bottom: none;
}
</style>