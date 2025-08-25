<template>
    <button
        :style="ui.buttonStyle"
        @click="handleClick"
        :disabled="state.isSaving"
    >
        {{ state.isSaving ? 'Saving...' : 'OK' }}
    </button>
</template>

<script setup lang="ts">
import { reactive, computed } from 'vue';
import type { IProps, Emits } from './P_5_C_9_STATE';
import { useUi } from './P_5_C_9_UI';

const props = defineProps<IProps>();
const emit = defineEmits<Emits>();

// --- [REFACTOR] control 逻辑内联 ---
const state = reactive({
    isSaving: computed(() => !!props.isSaving)
});

const handleClick = () => {
    if (state.isSaving) return;
    emit('save_user_settings');
};
// --- control 逻辑结束 ---

const { ui } = useUi(state);
</script>