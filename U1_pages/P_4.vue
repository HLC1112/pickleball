<template>
  <div class="page-container">
    <div class="content-wrapper" :style="pageStyle">
      <P_4_C_1 />
      <P_4_C_2 />
      <P_4_C_3 @questions-loaded="handleQuestionsLoaded"/>
      <P_4_C_4 />
      <P_4_C_5 />
      <P_4_C_6 />
      <P_4_C_7 />
      <P_4_C_8 />
      <P_4_C_9 />
      <P_4_C_10 />
      <P_4_C_11 />
      <P_4_C_12 />
      <P_4_C_13 />
      <P_4_C_14 />
      <P_4_C_15 />
      <P_4_C_16 />
      <P_4_C_17 />
      <P_4_C_18 />
      <P_4_C_19 />
      <P_4_C_20 />
      <P_4_C_21 />
	  <P_4_C_22
	        :is-visible="isModalVisible"
	        :questions="restartQuestions"
	        @submit="handleModalClose"
	        @close="handleModalClose"
	      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import type { QuestionDTO } from '@/U13_dto/UI_DTO';
import { useViewportScaler } from '../U7_utils/Z_1';

import P_4_C_1 from '../U2_components/P_4/P_4_C_1/P_4_C_1.vue';
import P_4_C_2 from '../U2_components/P_4/P_4_C_2/P_4_C_2.vue';
import P_4_C_3 from '../U2_components/P_4/P_4_C_3/P_4_C_3.vue';
import P_4_C_4 from '../U2_components/P_4/P_4_C_4/P_4_C_4.vue';
import P_4_C_5 from '../U2_components/P_4/P_4_C_5/P_4_C_5.vue';
import P_4_C_6 from '../U2_components/P_4/P_4_C_6/P_4_C_6.vue';
import P_4_C_7 from '../U2_components/P_4/P_4_C_7/P_4_C_7.vue';
import P_4_C_8 from '../U2_components/P_4/P_4_C_8/P_4_C_8.vue';
import P_4_C_9 from '../U2_components/P_4/P_4_C_9/P_4_C_9.vue';
import P_4_C_10 from '../U2_components/P_4/P_4_C_10/P_4_C_10.vue';
import P_4_C_11 from '../U2_components/P_4/P_4_C_11/P_4_C_11.vue';
import P_4_C_12 from '../U2_components/P_4/P_4_C_12/P_4_C_12.vue';
import P_4_C_13 from '../U2_components/P_4/P_4_C_13/P_4_C_13.vue';
import P_4_C_14 from '../U2_components/P_4/P_4_C_14/P_4_C_14.vue';
import P_4_C_15 from '../U2_components/P_4/P_4_C_15/P_4_C_15.vue';
import P_4_C_16 from '../U2_components/P_4/P_4_C_16/P_4_C_16.vue';
import P_4_C_17 from '../U2_components/P_4/P_4_C_17/P_4_C_17.vue';
import P_4_C_18 from '../U2_components/P_4/P_4_C_18/P_4_C_18.vue';
import P_4_C_19 from '../U2_components/P_4/P_4_C_19/P_4_C_19.vue';
import P_4_C_20 from '../U2_components/P_4/P_4_C_20/P_4_C_20.vue';
import P_4_C_21 from '../U2_components/P_4/P_4_C_21/P_4_C_21.vue';
import P_4_C_22 from '../U2_components/P_4/P_4_C_22/P_4_C_22.vue';

const isModalVisible = ref(false);
const restartQuestions = ref<QuestionDTO[]>([]);

// 当按钮(P_4_C_3)加载完问题数据后，此方法被调用
const handleQuestionsLoaded = (questions: QuestionDTO[]) => {
  if (questions && questions.length > 0) {
    restartQuestions.value = questions;
    isModalVisible.value = true;
  } else {
    console.warn("[P_4.vue] Restart button emitted empty questions. Modal not shown.");
  }
};

// 当模态框提交或关闭时，此方法被调用
const handleModalClose = () => {
  isModalVisible.value = false;
};

const { pageStyle } = useViewportScaler(394, 854);

</script>

<style scoped>
.page-container {
  width: 100vw;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #000;
}

.page-container::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: url('/static/images/P_1_E_22.png');
  background-size: cover;
  background-position: center;
  filter: blur(20px);
}

.content-wrapper {
  position: relative;
  width: 394px;
  height: 854px;
  overflow: hidden;
  background-image: url('/static/images/P_4_E_1.png');
  background-size: 100% 100%;
  background-position: center;
  background-repeat: no-repeat;
}

</style>