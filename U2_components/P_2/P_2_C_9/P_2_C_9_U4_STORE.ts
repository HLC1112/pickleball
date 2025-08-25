/**
 * @file U2_components/P_2/C_9/P_2_C_9_U4_store.ts
 * @description 组件专属的 Store 适配层 (订阅代理)。
 * 职责：从全局 U4_stores (Pinia) 导入 `useRegisterFormStore`，并为其提供一个专用的接口，供 control 层使用。
 * 规范：只做 store 的代理转发，不实现任何业务逻辑。
 */

import { useRegisterFormStore } from '../../../U4_stores/Y_2';
import { storeToRefs } from 'pinia';

/**
 * 供 control 层使用的 hook。
 * 它连接到 `useRegisterFormStore` (`Y_2`) 并暴露其状态和 actions。
 */
export function useRegistrationFormAdapter() {
    // 1. 在 hook 内部获取全局 store 实例。
    const registerFormStore = useRegisterFormStore();

    // 2. 使用 storeToRefs 来创建对 state 和 getters 的响应式引用，确保解构后仍保持响应性。
    //    这样 control 层就可以安全地使用这些状态。
    const { formData, formError } = storeToRefs(registerFormStore);

    // 3. 直接引用 store 中的 actions，并可以为了清晰起见重命名。
    const validateForm = registerFormStore.register; // `register` action 在 Y_2 中实际是做验证
    const resetForm = registerFormStore.resetForm;

    // 4. 返回一个包含了所需 state 和 actions 的对象，供 control 层调用。
    return {
        formData,      // 响应式的表单数据
        formError,     // 响应式的错误状态
        validateForm,  // 验证表单的 action
        resetForm,     // 重置表单的 action
    };
}
