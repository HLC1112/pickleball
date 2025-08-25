export interface AutoSetupButtonDomain {
  label?: string;
  isLoading: boolean;
  isLoggedIn: boolean;
  navigationTarget: 'P_3';
}

export enum AutoSetupButtonClickOutcome {
  REQUIRE_LOGIN,
  NAVIGATE_INTERNAL,
}