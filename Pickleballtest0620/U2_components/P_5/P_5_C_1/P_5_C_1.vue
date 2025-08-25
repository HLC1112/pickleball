// U2_components/P_5/P_5_C_1/P_5_C_1.vue
<template>
  <div v-click-outside="closeMenu" :style="ui.containerStyle">
    <div @click="toggleMenu" :style="ui.selectorStyle">
      {{ state.currentValue || 'Select Voice' }}
    </div>
    <ul v-if="state.isMenuOpen" :style="ui.dropdownStyle">
      <li 
        v-for="option in state.options" 
        :key="option" 
        @click="handleSelect(option)"
        :style="ui.optionStyle"
      >
        {{ option }}
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { defineProps, defineEmits } from 'vue';
import { useControl } from './P_5_C_1_control';
import { IProps } from './P_5_C_1_STATE';
import { useUi } from './P_5_C_1_UI';
import { vClickOutside } from './P_5_C_1_util';

const props = defineProps<IProps>();
const emit = defineEmits(['update:currentValue', 'get_voice_list']);

const { state, handleSelect, toggleMenu, closeMenu } = useControl(props, emit);
const { ui } = useUi();
</script>