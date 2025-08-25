// U4_stores/Y_2.ts

import { defineStore } from 'pinia';

// 定义表单数据的接口
interface RegisterFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  rememberMe: boolean;
}

// 定义错误状态的接口
interface FormError {
  visible: boolean;
  message: string;
}

// 定义整个 Store 的 state 结构
interface RegisterFormState {
  formData: RegisterFormData;
  formError: FormError;
}

export const useRegisterFormStore = defineStore('registerForm', {
  state: (): RegisterFormState => ({
    // 1. 将表单数据和错误状态作为 store 的 state
    formData: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      password: '',
      confirmPassword: '',
      rememberMe: true,
    },
    formError: {
      visible: false,
      message: '',
    },
  }),
  
  actions: {
    // 2. 创建一个 action 来处理注册逻辑
    async register(): Promise<boolean> {
      // --- 表单验证逻辑 ---
      const { formData } = this;
      if (!formData.firstName || !formData.lastName || !formData.email || !formData.password || !formData.confirmPassword) {
        this.formError.message = '*Information error';
        this.formError.visible = true;
        return false; // 验证失败，返回 false
      }

      if (formData.password !== formData.confirmPassword) {
        this.formError.message = '*Passwords do not match';
        this.formError.visible = true;
        return false; // 验证失败，返回 false
      }
      
      // --- 验证通过 ---
      this.formError.visible = false;
      this.formError.message = '';
      
      console.log('表单验证通过，准备提交注册:', this.formData);
      
      // 在这里可以添加调用API进行注册的逻辑
      // 比如: await registerApi(this.formData);
      
      // 注册成功，返回 true
      return true;
    },
    
    // 用于重置表单的方法
    resetForm() {
      this.$reset();
    }
  },
});