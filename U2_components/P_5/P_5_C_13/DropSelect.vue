<template>
  <!-- App-Plus / 小程序：原生 picker 覆盖整个盒子 -->
  <!-- #ifdef APP-PLUS || MP -->
  <view class="select select--picker">
    <picker
      class="picker-box"
      mode="selector"
      :range="rangeLabels"
      :value="selectedIndex"
      @change="onPickerChange"
    >
      <view class="picker-inner">{{ displayLabel }}</view>
    </picker>
    <text class="chev">▾</text>
  </view>
  <!-- #endif -->

  <!-- H5：透明原生 select 全覆盖 + 可视文本层 -->
  <!-- #ifdef H5 -->
  <div class="select select--h5">
    <div class="display-text">{{ displayLabel }}</div>
    <select
      ref="h5Select"
      class="native-select"
      :value="safeValue"
      @change="onH5Change"
    >
      <option
        v-for="opt in uniqueOptions"
        :key="opt.key"
        :value="opt.value"
      >
        {{ opt.label }}
      </option>
    </select>
    <span class="chev">▾</span>
  </div>
  <!-- #endif -->
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';

type RawOption = { code: string | number; label: string };

const props = defineProps<{
  modelValue?: string | number | null | undefined;
  options: RawOption[];
}>();
const emit = defineEmits<{ (e: 'update:modelValue', v: string | number): void }>();

/** 统一去重：用 (answerID 不可用时) code+label 组合保证唯一 */
const uniqueOptions = computed(() => {
  const seen = new Set<string>();
  const out = [] as { key: string; value: string; label: string }[];
  for (const o of props.options || []) {
    const value = String(o.code ?? '');
    const label = String(o.label ?? '');
    const key = value + '|' + label;
    if (value === '') continue;   // 丢弃空 code
    if (seen.has(key)) continue;  // 去重
    seen.add(key);
    out.push({ key, value, label });
  }
  return out;
});

/* -------- 公共：当前展示文本 -------- */
const displayLabel = computed(() => {
  const cur = String(props.modelValue ?? '');
  const hit = uniqueOptions.value.find(o => o.value === cur) || uniqueOptions.value[0];
  return hit?.label ?? '';
});

/* ==================== H5：透明 select 全覆盖 ==================== */
// #ifdef H5
const h5Select = ref<HTMLSelectElement | null>(null);

/** H5 下的“安全值” */
const safeValue = computed<string>(() => {
  if (props.modelValue !== undefined && props.modelValue !== null && String(props.modelValue) !== '') {
    return String(props.modelValue);
  }
  return uniqueOptions.value?.[0]?.value ?? '';
});

/** 选项变化时，如果当前值不在新选项里，修正为第一项 */
watch(
  () => uniqueOptions.value.map(o => o.value),
  (codes) => {
    if (!codes || codes.length === 0) return;
    const cur = safeValue.value;
    if (!codes.includes(cur)) {
      emit('update:modelValue', codes[0]);
      // 同步原生 select 的值（避免少数浏览器显示滞后）
      if (h5Select.value) h5Select.value.value = codes[0];
    }
  },
  { immediate: true }
);

function onH5Change(e: Event) {
  const v = (e.target as HTMLSelectElement).value;
  emit('update:modelValue', v);
}
// #endif

/* ================= App-Plus / 小程序：picker 占满 ================= */
// #ifdef APP-PLUS || MP
const rangeLabels = computed(() => uniqueOptions.value.map(o => o.label));
const selectedIndex = computed(() => {
  const cur = String(props.modelValue ?? '');
  const idx = uniqueOptions.value.findIndex(o => o.value === cur);
  return idx >= 0 ? idx : 0;
});
function onPickerChange(e: any) {
  const idx = Number((e?.detail?.value ?? 0));
  const item = uniqueOptions.value[idx];
  emit('update:modelValue', item?.value ?? '');
}
// #endif
</script>

<style scoped>
.select {
  position: relative;
  width: 160px;
  height: 46px;
  background: #ffffff;
  border: 1px solid #e0e0e0;
  border-radius: 10px;
  display: inline-flex;
  align-items: center;
  padding: 0 34px 0 14px;
  box-sizing: border-box;
}

/* ---------- App-Plus / 小程序 ---------- */
.select--picker .picker-box {
  display: block;
  width: 100%;
  height: 100%;
}
.select--picker .picker-inner {
  display: flex;
  align-items: center;
  width: 100%;
  height: 100%;
  font-size: 16px;
  color: #333;
}

/* ---------- H5：透明原生 select 覆盖整个盒子 ---------- */
.select--h5 .display-text {
  width: 100%;
  line-height: 46px;
  font-size: 16px;
  color: #333;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
/* 透明的原生 select 全覆盖 —— 点击任意处都会触发 */
.select--h5 .native-select {
  position: absolute;
  inset: 0;              /* 等同于 top:0; right:0; bottom:0; left:0 */
  width: 100%;
  height: 100%;
  opacity: 0;
  cursor: pointer;
  -webkit-appearance: none;
  appearance: none;
  border: none;
  outline: none;
  background: transparent;
}

/* 公共：右侧箭头，不拦截点击 */
.chev {
  position: absolute;
  right: 10px;
  pointer-events: none;
  font-size: 12px;
  color: #666;
}
</style>
