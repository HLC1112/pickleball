<template>
  <!-- 用 isVisible 控制整体挂载 -->
  <div
    v-if="props.isVisible"
    :style="ui.overlay"
    @click="handleOverlayClick"
  >
    <!-- 阻止弹窗内部点击冒泡到遮罩，避免误关闭 -->
    <div
      :style="ui.modal"
      @click.stop
    >
      <h3 :style="ui.title">Restart Game Options</h3>

      <!-- 逐题渲染 -->
      <div
        v-for="question in props.questions"
        :key="question.qid"
        :style="ui.questionRow"
      >
        <div :style="ui.promptContainer">
          <span :style="ui.promptText">{{ question.qPrompt }}</span>

          <!-- 带提示的问号：悬停显示 tooltip -->
          <div
            :style="ui.helpIcon"
            @mouseenter="showTooltip(question.qid)"
            @mouseleave="hideTooltip"
          >
            ?
            <div
              v-if="tooltipState.visible && tooltipState.qid === question.qid"
              :style="[ui.tooltip, ui.tooltipVisible]"
            >
              {{ question.helpText }}
            </div>
          </div>
        </div>

        <!-- 二选一按钮（来自后端 answers 的 is/label/code） -->
        <div :style="ui.toggleContainer">
          <button
            v-if="getYesNoPair(question).yes"
            :style="ui.toggleButton(userAnswers[question.qCode] === getYesNoPair(question).yes!.answerCode)"
            @click="updateAnswer(question.qCode, getYesNoPair(question).yes!.answerCode)"
          >
            {{ getYesNoPair(question).yes!.answerPrompt || 'Yes' }}
          </button>
          <button
            v-if="getYesNoPair(question).no"
            :style="ui.toggleButton(userAnswers[question.qCode] === getYesNoPair(question).no!.answerCode)"
            @click="updateAnswer(question.qCode, getYesNoPair(question).no!.answerCode)"
          >
            {{ getYesNoPair(question).no!.answerPrompt || 'No' }}
          </button>
        </div>
      </div>

      <!-- 按钮区：左 Restart，右 Cancel -->
      <div :style="ui.footer">
        <button
          :style="ui.actionButton('primary', isLoading)"
          :disabled="isLoading"
          @click="handleSubmit"
        >
          Restart
        </button>
        <button
          :style="ui.actionButton('ghost', isLoading)"
          :disabled="isLoading"
          @click="handleClose"
        >
          Cancel
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useControl } from './P_4_C_22_control';
import { useUi } from './P_4_C_22_UI';
import { emitsDef } from './P_4_C_22_STATE';
import type { RestartModalProps } from './P_4_C_22_STATE';

const props = defineProps<RestartModalProps>();
const emit = defineEmits(emitsDef);

const {
  userAnswers,
  isLoading,
  updateAnswer,
  handleSubmit,
  handleClose,
  handleOverlayClick,
  getYesNoPair,
} = useControl(props, emit);

const { ui } = useUi();

// Tooltip 本地状态
const tooltipState = ref({ visible: false, qid: null as number | null });
const showTooltip = (qid: number) => { tooltipState.value = { visible: true, qid }; };
const hideTooltip = () => { tooltipState.value = { visible: false, qid: null }; };
</script>

<style scoped>
.v-enter-active,
.v-leave-active { transition: opacity 0.3s ease; }
.v-enter-from,
.v-leave-to { opacity: 0; }
</style>
