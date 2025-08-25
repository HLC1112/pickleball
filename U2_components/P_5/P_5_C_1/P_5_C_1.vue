<template>
    <div v-click-outside="closeMenu" :style="ui.containerStyle">
        <div @click="toggleMenu" :style="ui.selectorStyle">
            {{ currentVoiceDisplay }}
        </div>
        <ul v-if="state.isMenuOpen" :style="ui.dropdownStyle">
            <li
                v-for="option in voiceOptions"
                :key="option.value"
                @click="handleSelect(option)"
                :style="ui.optionStyle"
                class="dropdown-item"
            >
                {{ option.label }}
            </li>
        </ul>
    </div>
</template>

<script setup lang="ts">
import { reactive, computed } from 'vue';
import type { Props, Emits } from './P_5_C_1_STATE';
import type { VoiceOption } from '@/U4_stores/Y_7';
import { useP_7_store_3Store } from '@/U4_stores/Y_7';
import { useUi } from './P_5_C_1_UI';
import { vClickOutside } from './P_5_C_1_util';

const props = defineProps<Props>();
const emit = defineEmits<Emits>();

// --- [REFACTOR] control 逻辑内联 ---
const state = reactive({
    isMenuOpen: false,
});

const gameStore = useP_7_store_3Store();
const voiceOptions = computed(() => gameStore.voiceOptions);

const currentVoiceDisplay = computed(() => {
    const selectedOption = voiceOptions.value.find(opt => opt.value === props.modelValue);
    return selectedOption ? selectedOption.label : 'Select Voice';
});

const toggleMenu = () => {
    state.isMenuOpen = !state.isMenuOpen;
};

const closeMenu = () => {
    state.isMenuOpen = false;
};

const handleSelect = (option: VoiceOption) => {
    if (option.value !== props.modelValue) {
        emit('update:modelValue', option.value);
    }
    closeMenu();
};
// --- control 逻辑结束 ---

const { ui } = useUi();
</script>

<style scoped>
.dropdown-item:hover {
    background-color: #f0f0f0;
}
.dropdown-item:last-child {
    border-bottom: none;
}
</style>