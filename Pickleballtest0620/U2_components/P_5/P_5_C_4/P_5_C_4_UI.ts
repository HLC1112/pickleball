// U2_components/P_5/P_5_C_4/P_5_C_4_UI.ts
import { reactive, computed, CSSProperties } from 'vue';
import { IState } from './P_5_C_4_STATE';

export function useUi(state: IState) {
  const baseButtonStyle: CSSProperties = {
    width: '66px',
    height: '46px',
    lineHeight: '46px',
    borderRadius: '10px',
    fontSize: '18px',
    textAlign: 'center',
    fontFamily: 'PingFangSC-regular',
    position: 'absolute',
    cursor: 'pointer',
    userSelect: 'none',
  };

  const activeStyle: CSSProperties = {
    backgroundColor: 'rgba(233,157,66,1)',
    color: 'rgba(255,255,255,1)',
  };

  const inactiveStyle: CSSProperties = {
    backgroundColor: 'rgba(255,255,255,1)',
    color: 'rgba(154,154,154,1)',
    border: '1px solid rgba(187,187,187,1)',
  };

  const ui = reactive({
    noButtonStyle: computed(() => ({
      ...baseButtonStyle,
      ...(state.currentSelection === 'No' ? activeStyle : inactiveStyle),
      left: '193.5px',
      top: '359px',
    })),
    yesButtonStyle: computed(() => ({
      ...baseButtonStyle,
      ...(state.currentSelection === 'Yes' ? activeStyle : inactiveStyle),
      left: '280.5px',
      top: '359px',
    })),
  });

  return { ui };
}