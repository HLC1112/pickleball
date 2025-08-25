<template>
  <div class="page">
    <div class="wrap" :style="pageStyle">
      <div class="title">{{ state.title }}</div>

      <div v-if="state.loading" class="loading">Loading Settings...</div>

      <div v-else class="form">
        <!-- 已在控制器排序、去重并清洗 -->
        <div
          v-for="q in orderedQuestions"
          :key="q.qid"
          class="row"
        >
          <div class="left">
            <InfoTip :text="q.helpText || ''" />
          </div>

          <div class="mid">
            <label class="label">{{ q.qPrompt }}</label>
          </div>

          <div class="right">
            <!-- 下拉：跨端选择器（App 走 picker，H5 走 select） -->
            <DropSelect
              v-if="q.qType === 'drop'"
              v-model="state.model[q.qid]"
              :options="q.answers.map(a => ({ code: String(a.answerCode), label: a.answerPrompt }))"
            />

            <!-- Yes/No -->
            <YesNoToggle
              v-else-if="q.qType === 'yesno'"
              v-model="state.model[q.qid]"
            />

            <!-- 未识别类型的兜底展示 -->
            <div v-else class="unknown">
              Unsupported: {{ q.qType }} ({{ q.qCode }})
            </div>
          </div>
        </div>

        <button class="submit" :disabled="state.saving" @click="handleSubmit">
          {{ state.saving ? 'Saving...' : state.saveButtonText }}
        </button>

        <!-- 纯文字 Sign out -->
        <div class="signout" @click="onLogout">Sign out</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useViewportScaler } from '@/U7_utils/Z_1';
import { useSettingsControl } from '@/U2_components/P_5/P_5_control';
import { domainLogout } from '@/U2_components/P_5/P_5_C_10/P_5_C_10_U9_DOMAIN';
import { appNavigate } from '@/U5_router/U5_router';

// 小部件
import InfoTip from '@/U2_components/P_5/P_5_C_13/InfoTip.vue';
import DropSelect from '@/U2_components/P_5/P_5_C_13/DropSelect.vue';
import YesNoToggle from '@/U2_components/P_5/P_5_C_13/YesNoToggle.vue';

const { pageStyle } = useViewportScaler(393, 852);
const { state, orderedQuestions, handleSubmit } = useSettingsControl();

function onLogout() {
  try {
    domainLogout();
    appNavigate('P_5_C_10');
  } catch (err) {
    console.error('[P_5] logout error:', err);
  }
}
</script>

<style scoped>
.page {
  width: 100vw;
  height: 100vh;
  background: #efefef;
  display: flex;
  align-items: center;
  justify-content: center;
}
.wrap {
  width: 393px;
  height: 852px;
  background: #f9f9f9;
  position: relative;
  overflow-y: auto;
  padding: 80px 20px 120px;
  box-sizing: border-box;
  font-family: 'PingFangSC-regular', system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif;
}
.title {
  position: absolute;
  top: 24px;
  left: 20px;
  font-size: 22px;
  font-weight: 700;
}
.loading {
  padding-top: 140px;
  text-align: center;
  color: #888;
  font-size: 16px;
}
.form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.row {
  display: grid;
  grid-template-columns: 26px 1fr 160px;
  align-items: center;
  gap: 10px;
  padding: 8px 10px;
  border: 1px solid #ececec;
  border-radius: 10px;
  background: #fff;
}
.left {
  display: flex;
  align-items: center;
  justify-content: center;
}
.mid .label {
  font-size: 16px;
  color: #333;
}
.right { display: flex; justify-content: flex-end; }

.unknown {
  font-size: 12px;
  color: #999;
  line-height: 46px;
}

.submit {
  margin-top: 10px;
  height: 44px;
  border-radius: 8px;
  border: 1px solid #dcdcdc;
  background: #fff;
  font-size: 16px;
  font-weight: 700;
}
.submit:disabled { opacity: 0.6; }

/* 纯文字 Sign out（无下划线、无边框、无背景） */
.signout {
  margin: 18px auto 6px;
  color: rgba(189,49,36,1);
  font-size: 18px;
  line-height: 24px;
  text-align: center;
  border: none;
  background: transparent;
  outline: none;
  box-shadow: none;
  user-select: none;
}
</style>
