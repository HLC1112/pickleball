// ===================================================================
// FILE: src/U2_components/P_4/P_4_C_5/P_4_C_5_control.ts (改造版-不再调用 P_7_D_5)
// 职责: 处理用户交互 -> 直接更新全局 Y_7 store -> 通过 U3 API 本地化持久化 & 预加载。
// ===================================================================
import { ref, computed } from 'vue';
import { useVoiceStore } from './P_4_C_5_U4_STORE';
import { useUserStore } from '@/U4_stores/Y_1';
import { useP_7_store_3Store } from '@/U4_stores/Y_7';
import { useVoiceApi } from './P_4_C_5_U3_API';
import type { Emits } from './P_4_C_5_STATE';
import type { VoiceOption } from '@/U4_stores/Y_7';

export function useControl(emit: Emits) {
  const isMenuOpen = ref(false);

  const { currentVoiceLabel, voiceOptions } = useVoiceStore();
  const userStore = useUserStore();
  const gameStore = useP_7_store_3Store();
  const { persistVoicePreference, preloadVoiceAssets } = useVoiceApi();

  const buttonText = computed(() => currentVoiceLabel.value);

  const toggleMenu = () => {
    isMenuOpen.value = !isMenuOpen.value;
  };

  const handleOptionClick = async (option: VoiceOption) => {
    const userId = userStore.userId;
    const newVoiceValue = option.value;

    // 未登录：提示并关闭菜单（不做持久化）
    if (!userId) {
      console.error('[P_4_C_5 Control] 切换语音失败: 用户未登录。');
      // 仍允许用户浏览列表；点击后给出提示
      try {
        uni?.showToast?.({ title: 'Please log in first', icon: 'none', duration: 1600 });
      } catch {}
      isMenuOpen.value = false;
      return;
    }

    // 若切换的语音与当前一致，直接收起菜单
    if (gameStore.currentVoice === newVoiceValue) {
      isMenuOpen.value = false;
      return;
    }

    // 1) 乐观更新全局 store
    gameStore.setCurrentVoice(newVoiceValue);

    // 2) 预加载常用音频（失败不阻塞）
    try {
      await preloadVoiceAssets(newVoiceValue, ['thescoreis', 'serve1', 'serve2', 'point']);
    } catch (e) {
      console.warn('[P_4_C_5 Control] 预加载语音资源失败（忽略继续）:', e);
    }

    // 3) 本地持久化（localStorage / uni.setStorage）
    try {
      await persistVoicePreference(userId, newVoiceValue);
    } catch (e) {
      console.error('[P_4_C_5 Control] 持久化语音偏好失败:', e);
      try {
        uni?.showToast?.({ title: 'Saved locally. Sync failed.', icon: 'none', duration: 1600 });
      } catch {}
    }

    // 4) 通知父级
    emit('voiceChanged', newVoiceValue);

    // 5) 关闭菜单
    isMenuOpen.value = false;
  };

  return {
    isMenuOpen,
    buttonText,
    voiceOptions,
    toggleMenu,
    handleOptionClick,
  };
}
