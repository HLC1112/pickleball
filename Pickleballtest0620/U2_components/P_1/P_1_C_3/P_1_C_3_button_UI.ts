import { computed, CSSProperties } from 'vue';

export function useButtonStyle() {
    const buttonStyle = computed((): CSSProperties => ({
        position: 'absolute',
        left: '40px',
        top: '437px',
        width: '300px',
        height: '46px',
        lineHeight: '46px',
        borderRadius: '10px',
        background: 'linear-gradient(180deg, rgba(255,255,255,1) 0%, rgba(206,206,206,0.9) 100%)',
        color: 'rgba(16,16,16,1)',
        fontSize: '18px',
        textAlign: 'center',
        fontFamily: 'PingFangSC-regular',
        zIndex: 2,
    }));

    return {
        buttonStyle,
    };
}