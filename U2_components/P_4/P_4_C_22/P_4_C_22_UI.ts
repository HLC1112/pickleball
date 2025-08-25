import type { CSSProperties } from 'vue';

export function useUi() {
  const ui = {
    // 遮罩层：使用四边定位，避免 100vh 在部分端不准确
    overlay: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.6)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 1000,
      // 移动端手势下保证点击事件稳定分发
      touchAction: 'none',
    } as CSSProperties,

    // 弹窗主体：居中
    modal: {
      backgroundColor: '#f8f9fa',
      padding: '24px',
      borderRadius: '12px',
      width: '90%',
      maxWidth: '400px',
      boxShadow: '0 5px 15px rgba(0,0,0,0.2)',
      border: '1px solid #dee2e6',
    } as CSSProperties,

    title: {
      marginTop: '0',
      marginBottom: '24px',
      textAlign: 'center',
      color: '#212529',
      fontSize: '20px',
      fontWeight: '600',
    } as CSSProperties,

    questionRow: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '16px',
      padding: '16px',
      backgroundColor: 'white',
      borderRadius: '8px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
    } as CSSProperties,

    promptContainer: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      position: 'relative',
    } as CSSProperties,

    promptText: {
      color: '#495057',
      fontSize: '16px',
      fontWeight: 600,
    } as CSSProperties,

    helpIcon: {
      width: '22px',
      height: '22px',
      borderRadius: '50%',
      backgroundColor: '#007bff',
      color: 'white',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      fontSize: '14px',
      fontWeight: 'bold',
      cursor: 'pointer',
      userSelect: 'none',
    } as CSSProperties,

    tooltip: {
      position: 'absolute',
      bottom: '125%',
      left: '50%',
      transform: 'translateX(-50%)',
      backgroundColor: '#343a40',
      color: 'white',
      padding: '8px 12px',
      borderRadius: '6px',
      fontSize: '13px',
      whiteSpace: 'nowrap',
      boxShadow: '0 2px 5px rgba(0,0,0,0.2)',
      zIndex: 1001,
      pointerEvents: 'none',
      opacity: 0,
      transition: 'opacity 0.2s ease-in-out',
    } as CSSProperties,

    tooltipVisible: {
      opacity: 1,
    } as CSSProperties,

    toggleContainer: {
      display: 'flex',
      border: '1px solid #ced4da',
      borderRadius: '15px',
      overflow: 'hidden',
    } as CSSProperties,

    toggleButton: (isActive: boolean): CSSProperties => ({
      padding: '6px 16px',
      border: 'none',
      cursor: 'pointer',
      backgroundColor: isActive ? '#28a745' : '#e9ecef',
      color: isActive ? 'white' : '#6c757d',
      fontWeight: isActive ? 'bold' : 'normal',
      transition: 'all 0.2s ease',
      fontSize: '14px',
      textTransform: 'capitalize',
    }),

    /* ===== 新增：底部按钮区 & 两种按钮风格 ===== */
    footer: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '16px',
      marginTop: '20px',
    } as CSSProperties,

    /**
     * action 按钮风格
     * @param variant 'primary' | 'ghost'
     * @param disabled 是否禁用（禁用时半透明并禁用指针事件）
     */
    actionButton: (variant: 'primary' | 'ghost', disabled?: boolean): CSSProperties => ({
      height: '42px',
      borderRadius: '10px',
      border: '1.5px solid #333',
      backgroundColor: variant === 'primary' ? '#ffffff' : 'transparent',
      color: '#333',
      fontSize: '16px',
      fontWeight: 600,
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1,
      boxShadow: 'none',
      outline: 'none',
    }),
  };

  return { ui };
}
