import { computed, CSSProperties } from 'vue';

export function useButtonStyle() {
    const buttonStyle = computed((): CSSProperties => ({
        position: 'absolute',
        left: '40px',
        top: '290px',
        width: '300px',
        height: '46px',
        lineHeight: '46px',
        borderRadius: '10px',
        backgroundColor: 'rgba(255,138,0,1)',
        color: 'rgba(255,255,255,1)',
        fontSize: '18px',
        textAlign: 'center',
        fontFamily: 'PingFangSC-regular',
        zIndex: 2,
    }));

    return {
        buttonStyle,
    };
}