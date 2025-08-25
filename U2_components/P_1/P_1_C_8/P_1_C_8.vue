<!-- U2_components/P_1/P_1_C_8/P_1_C_8.vue -->
<template>
  <div class="dialog-overlay" @click="handleClose">
    <div class="dialog-content" :style="dialogStyle" @click.stop>
      <div class="dialog-title">Referee on Court</div>
      <slot>
        <!-- 邮箱输入框 -->
        <P_1_C_9 v-model="email"/>      
        <!-- 密码输入框 -->
        <P_1_C_10 v-model="password"/>     
        <!-- 登录按钮，监听成功和失败事件 -->
        <P_1_C_12 
          :email="email" 
          :password="password"
          :remember-me="rememberMe"
          @login-success="onLoginSuccess"
          @login-error="handleLoginError"
        />
        
        <!-- 其他功能按钮 -->
        <P_1_C_13 />
        <P_1_C_14 />
        <P_1_C_15 @login-error="handleLoginError" />
        <P_1_C_16 @login-error="handleLoginError" />
      </slot>

      <!-- 错误信息展示区 -->
      <div v-if="errorMessage" class="error-message">{{ errorMessage }}</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref,nextTick } from 'vue';
// 1. 导入子组件
import P_1_C_9 from '../P_1_C_9/P_1_C_9.vue';
import P_1_C_10 from '../P_1_C_10/P_1_C_10.vue';
import P_1_C_12 from '../P_1_C_12/P_1_C_12.vue';
import P_1_C_13 from '../P_1_C_13/P_1_C_13.vue';
import P_1_C_14 from '../P_1_C_14/P_1_C_14.vue';
import P_1_C_15 from '../P_1_C_15/P_1_C_15.vue';
import P_1_C_16 from '../P_1_C_16/P_1_C_16.vue';

// 2. 导入必要的 hooks
import { useDialogControl } from './P_1_C_8_button_control';
import { useDialogStyle } from './P_1_C_8_button_UI';
import { useUserStore } from '../../../U4_stores/Y_1'; 
import type { LoginResponseDTO } from '@/U13_dto/P_1_DTO';

// 【关键修正】定义一个新的、语义更清晰的事件
const emit = defineEmits(['login-state-change', 'login-error']);

// 3. 定义组件本地状态
const email = ref('');
const password = ref('');
const rememberMe = ref(true); // 新增 "记住我" 状态
const errorMessage = ref(''); // 新增错误信息状态

// 4. 实例化 hooks
const { dialogStyle } = useDialogStyle();
const userStore = useUserStore(); // 【核心修改】实例化 Store

// 5. 定义事件处理器
/**
 * 处理登录成功事件。
 * @param user - 从 P_1_C_12 组件传来的用户信息。
 */
const onLoginSuccess = async (payload: LoginResponseDTO) => {
  console.log('在父组件 P_1_C_8 中监听到登录成功, 准备更新Store和跳转!', payload);

  try {
    // 步骤 1:【关键修正】调用正确的 action: setLoggedInUser
    userStore.setLoggedInUser({
      userId: payload.userID ?? payload.userId,
      authToken: payload.authToken,
      userName: payload.userName,
      userRoles: payload.userRoles,
      expirationTime: payload.expirationTime,
      refreshToken: payload.refreshToken,
    });
    
    console.log('[P_1_C_8 Parent] Store 更新完毕，准备导航...');
	
	// 步骤 2: 【关键修正】等待下一次 DOM 更新循环结束
    // 这确保了 Pinia 状态更新已经完全传播，路由守卫能获取到最新的 isLoggedIn 值
    await nextTick();
  
    // 步骤 3: 【关键修正】向上触发一个事件，通知父组件登录状态已更新
    // 父组件应该监听这个事件来处理后续的导航逻辑。
    emit('login-state-change', true); 
	
  } catch (error) {
    console.error('[P_1_C_8 Parent] 更新 Store 时发生错误:', error);
    // 也可以在这里触发一个失败事件
    emit('login-state-change', false);
  }
};

const handleLoginError = (message: string) => {
    console.error('[P_1_C_8 Parent] Login error event received:', message);
    errorMessage.value = message;
};

// 从 control 文件获取关闭方法 (如果 control 文件只包含这个，也可以直接在这里定义)
const { handleClose } = useDialogControl(emit);
</script>

<style scoped>
.dialog-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 99;
  cursor: pointer;
}

.dialog-content {
  position: relative;
  width: 393px;
  height: 596px;
  background: linear-gradient(180deg, rgba(255,173,76,1) 4%, rgba(108,108,108,0.9) 99%);
  border-radius: 20px;
  overflow: hidden;
  cursor: default;
  box-shadow: 0 4px 20px rgba(0,0,0,0.25);
}

.dialog-title { /* 旧版 P_1_E_11 样式优化 */
  color: white;
  font-size: 24px;
  font-weight: bold;
  text-align: center;
  margin-top: 40px;
  margin-bottom: 20px;
  font-family: 'PingFangSC-bold', sans-serif;
}

.remember-me-label {
    position: absolute;
    left: calc(35% + 25px);
    top: 232px;
    height: 19px;
    line-height: 19px;
    color: white;
    font-size: 13px;
    font-family: 'SourceHanSansSC-light', sans-serif;
    z-index: 5;
}

.error-message {
    position: absolute;
    bottom: 20px;
    left: 0;
    width: 100%;
    text-align: center;
    color: #ff4d4f;
    font-size: 14px;
    font-weight: bold;
    padding: 0 20px;
    box-sizing: border-box;
}
</style>