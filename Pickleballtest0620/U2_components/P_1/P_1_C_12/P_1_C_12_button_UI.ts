import { computed, CSSProperties } from 'vue';

export function useButtonStyle() {
    const buttonStyle = computed((): CSSProperties => ({
        position: 'absolute',
        left: '12%',
        top: '250px',
        width: '300px',
        height: '40px',
        lineHeight: '40px',
        borderRadius: '50px',
        background: 'linear-gradient(180deg, rgba(67,214,215,1) 0%, rgba(17,116,117,1) 100%)',
        color: 'rgba(255,255,255,1)',
        fontSize: '20px',
        textAlign: 'center',
        fontFamily: 'PingFangSC-bold',
        zIndex: 4,
    }));

    return {
        buttonStyle,
    };
}