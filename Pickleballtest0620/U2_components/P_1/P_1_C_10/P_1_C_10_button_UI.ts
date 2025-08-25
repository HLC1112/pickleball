import { computed, CSSProperties } from 'vue';

export function useInputStyle() {
    const containerStyle = computed((): CSSProperties => ({
        position: 'absolute',
        left: '6%',
        top: '170px',
        width: '350px',
        height: '47.93px',
        lineHeight: '22px',
        backgroundColor: 'rgba(206,140,73,1)',
        color: 'rgba(255,255,255,1)',
        fontSize: '15px',
        textAlign: 'center',
        fontFamily: 'PingFangSC-regular',
        border: '1px solid rgba(255,255,255,1)',
        zIndex: 4,
        boxSizing: 'border-box',
        padding: '12px',
    }));

    return {
        containerStyle,
    };
}