// U2_components/P_7/P_7_C_2/P_7_C_2_STATE.ts
export interface IState {
  isSubmitting: boolean;
}

export interface IProps {
  orderId: string;
}

export const initialState: IState = {
  isSubmitting: false,
};