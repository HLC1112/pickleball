<template>
  <div class="page-container">
    <div class="content-wrapper" :style="pageStyle">
      <P_2_C_1 />
      <P_2_C_2 v-model="formData.firstName" placeholder="*First Name" />
      <P_2_C_3 v-model="formData.lastName" placeholder="*Last Name" />
      <P_2_C_4 v-model="formData.email" placeholder="*Please enter your email" />
      <P_2_C_5 v-model="formData.phone" placeholder="*Please enter your phone number" />
      <P_2_C_6 v-model="formData.password" placeholder="*Please enter your password" />
      <P_2_C_7 v-model="formData.confirmPassword" :passwordToMatch="formData.password" placeholder="*Please confirm your password" />
      <P_2_C_8 v-model="formData.rememberMe" />
      
      <P_2_C_9 
        :disabled="isFormInvalid"
        @click="handleRegister" 
      />

      <P_2_C_10 :visible="formError.visible" :text="formError.message" />

      <div id="P_2_E_3">Register a new account</div>
      <div id="P_2_E_4"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { useViewportScaler } from '../U7_utils/Z_1';
// 1. 从 'vue' 中导入 'computed'
import { computed } from 'vue'; 

// 导入 Store 和路由跳转函数
import { useRegisterFormStore } from '../U4_stores/Y_2';
import { appNavigate } from '../U5_router/U5_router';
// 导入所有子组件
import P_2_C_1 from '../U2_components/P_2/P_2_C_1/P_2_C_1.vue';
import P_2_C_2 from '../U2_components/P_2/P_2_C_2/P_2_C_2.vue';
import P_2_C_3 from '../U2_components/P_2/P_2_C_3/P_2_C_3.vue';
import P_2_C_4 from '../U2_components/P_2/P_2_C_4/P_2_C_4.vue';
import P_2_C_5 from '../U2_components/P_2/P_2_C_5/P_2_C_5.vue';
import P_2_C_6 from '../U2_components/P_2/P_2_C_6/P_2_C_6.vue';
import P_2_C_7 from '../U2_components/P_2/P_2_C_7/P_2_C_7.vue';
import P_2_C_8 from '../U2_components/P_2/P_2_C_8/P_2_C_8.vue';
import P_2_C_9 from '../U2_components/P_2/P_2_C_9/P_2_C_9.vue';
import P_2_C_10 from '../U2_components/P_2/P_2_C_10/P_2_C_10.vue';

const { pageStyle } = useViewportScaler(394, 852);

const registerFormStore = useRegisterFormStore();

const { formData, formError } = storeToRefs(registerFormStore);

// 2. 添加这个计算属性，用于判断表单是否填写完整
// 它会响应式地跟踪 formData 中的所有字段
const isFormInvalid = computed(() => {
  const data = formData.value;
  // 使用 '||' (或) 逻辑，只要有任何一个字段为空，就返回 true (表示表单无效)
  return !data.firstName || !data.lastName || !data.email || !data.phone || !data.password || !data.confirmPassword;
});


const handleRegister = async () => {
  if (isFormInvalid.value) {
    registerFormStore.formError.message = '*Please check the registration information.';
    registerFormStore.formError.visible = true;
    return; 
  }

  const success = await registerFormStore.register();
  
  if (success) {
    appNavigate('P_2_C_9');
  }
};
</script>

<style scoped>
.page-container {
  width: 100vw;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(180deg, rgba(233,157,66,1) 0%,rgba(255,255,255,1) 100%);
}

.content-wrapper {
  position: relative;
  width: 394px;
  height: 852px;
  overflow: hidden;
}

#P_2_E_3 {
  position: absolute;
  left: 47px;
  top: 117px;
  width: 320px;
  height: 39px;
  line-height: 39px;
  color: rgba(255, 255, 255, 1);
  font-size: 28px;
  text-align: left;
  font-family: SourceHanSansSC-bold;
  z-index: 2;
}

#P_2_E_4 {
  position: absolute;
  left: 29.5px;
  top: 200px;
  width: 328px;
  height: 446px;
  border-radius: 30px;
  background: linear-gradient(180deg, rgba(255, 255, 255, 1) 0%, rgba(255, 255, 255, 0) 100%);
  z-index: 2;
}
</style>