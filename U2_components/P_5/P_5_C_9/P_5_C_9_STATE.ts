// ===================================================================
// FILE: src/U2_components/P_5/P_5_C_9/P_5_C_9_STATE.ts (已修改)
// ===================================================================
export interface IState {
  isSaving: boolean;
}

export interface IProps {
  isSaving?: boolean;
}

export const initialState: IState = {
  isSaving: false,
};

export const emits = ['save_user_settings'];
export type Emits = (event: 'save_user_settings') => void;