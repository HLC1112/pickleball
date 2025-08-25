import { computed, CSSProperties } from 'vue';

export function useLinkStyle() {
    const linkStyle = computed((): CSSProperties => ({
        position: 'absolute',
        left: '37%',
        top: '380px',
        width: '200px',
        height: '22px',
        lineHeight: '19px',
        color: 'rgba(255,255,255,1)',
        fontSize: '13px',
        textAlign: 'left',
        fontFamily: 'SourceHanSansSC-light',
        zIndex: 4,
    }));

    return {
        linkStyle,
    };
}