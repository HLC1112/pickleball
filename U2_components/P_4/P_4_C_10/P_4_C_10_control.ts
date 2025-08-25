/**
 * 队伍1计分牌的控制器
 * 它只负责从 Store 适配层获取分数，没有主动逻辑。
 */
import { useScore1Store } from './P_4_C_10_U4_STORE';

export function useControl() {
  const { score } = useScore1Store();

  // 直接返回从 store 中获取的响应式 score
  return {
    score,
  };
}