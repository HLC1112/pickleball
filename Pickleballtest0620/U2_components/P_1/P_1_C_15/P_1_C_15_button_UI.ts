import { computed, CSSProperties } from 'vue';

export function useButtonStyle() {
    const buttonStyle = computed((): CSSProperties => ({
        position: 'absolute',
        left: '12%',
        top: '430px',
        width: '310px',
        height: '35px',
        lineHeight: '35px',
        borderRadius: '20px',
        backgroundColor: 'rgba(0,0,0,1)',
        color: 'rgba(255,255,255,1)',
        fontSize: '12px',
        textAlign: 'center',
        fontFamily: 'PingFangSC-regular',
        zIndex: 5,
        paddingRight: '20px',
        boxSizing: 'border-box',
    }));

    return {
        buttonStyle,
    };
}