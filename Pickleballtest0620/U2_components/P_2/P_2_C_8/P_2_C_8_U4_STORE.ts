import { useRegisterFormStore } from '@/U4_stores/Y_2'; 
import { storeToRefs } from 'pinia';

export function useRegisterFormReader() {
    const registerStore = useRegisterFormStore();
        const { formData, formError } = storeToRefs(registerStore);

    return {
        formData,
        formError
    };
}