// U2_components/P_5/P_5_C_10/P_5_C_10_U9_DOMAIN.ts
export function useDomain() {
  const canLogout = (session: any): boolean => {
    return session && session.token;
  };

  return {
    canLogout,
  };
}