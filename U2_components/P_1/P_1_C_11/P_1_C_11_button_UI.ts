import { computed, CSSProperties } from 'vue';

export function useCheckboxStyle() {
    const checkboxStyle = computed((): CSSProperties => ({
        position: 'absolute',
        left: '35%',
        top: '400px',
        width: '15px',
        height: '15px',
        backgroundColor: 'transparent',
        border: '2px solid rgba(255,255,255,1)',
        borderRadius: '50%',
        zIndex: 4,
    }));

    return {
        checkboxStyle,
    };
}