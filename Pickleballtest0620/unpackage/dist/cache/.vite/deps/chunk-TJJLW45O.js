import {
  fromPairs_default,
  isBoolean,
  isEqual_default,
  isPropAbsent,
  isUndefined
} from "./chunk-N447GPHD.js";
import {
  computedEager,
  isClient
} from "./chunk-WCDBKPPX.js";

// ../../../00.前端代码/Pickleball2025/Pickleballtest0613/node_modules/element-plus/es/components/checkbox/src/composables/use-checkbox.mjs
import { computed as computed10 } from "vue";

// ../../../00.前端代码/Pickleball2025/Pickleballtest0613/node_modules/element-plus/es/components/checkbox/src/composables/use-checkbox-disabled.mjs
import { inject as inject3, computed as computed4 } from "vue";

// ../../../00.前端代码/Pickleball2025/Pickleballtest0613/node_modules/element-plus/es/components/checkbox/src/constants.mjs
var checkboxGroupContextKey = Symbol("checkboxGroupContextKey");

// ../../../00.前端代码/Pickleball2025/Pickleballtest0613/node_modules/element-plus/es/components/form/src/hooks/use-form-common-props.mjs
import { computed as computed3, unref as unref2, ref, inject as inject2 } from "vue";

// ../../../00.前端代码/Pickleball2025/Pickleballtest0613/node_modules/element-plus/es/hooks/use-size/index.mjs
import { computed, unref, inject } from "vue";

// ../../../00.前端代码/Pickleball2025/Pickleballtest0613/node_modules/element-plus/es/utils/vue/props/runtime.mjs
import { warn } from "vue";
import { isObject, hasOwn } from "@vue/shared";
var epPropKey = "__epPropKey";
var definePropType = (val) => val;
var isEpProp = (val) => isObject(val) && !!val[epPropKey];
var buildProp = (prop, key) => {
  if (!isObject(prop) || isEpProp(prop))
    return prop;
  const { values, required, default: defaultValue, type, validator } = prop;
  const _validator = values || validator ? (val) => {
    let valid = false;
    let allowedValues = [];
    if (values) {
      allowedValues = Array.from(values);
      if (hasOwn(prop, "default")) {
        allowedValues.push(defaultValue);
      }
      valid || (valid = allowedValues.includes(val));
    }
    if (validator)
      valid || (valid = validator(val));
    if (!valid && allowedValues.length > 0) {
      const allowValuesText = [...new Set(allowedValues)].map((value) => JSON.stringify(value)).join(", ");
      warn(`Invalid prop: validation failed${key ? ` for prop "${key}"` : ""}. Expected one of [${allowValuesText}], got value ${JSON.stringify(val)}.`);
    }
    return valid;
  } : void 0;
  const epProp = {
    type,
    required: !!required,
    validator: _validator,
    [epPropKey]: true
  };
  if (hasOwn(prop, "default"))
    epProp.default = defaultValue;
  return epProp;
};
var buildProps = (props) => fromPairs_default(Object.entries(props).map(([key, option]) => [
  key,
  buildProp(option, key)
]));

// ../../../00.前端代码/Pickleball2025/Pickleballtest0613/node_modules/element-plus/es/constants/size.mjs
var componentSizes = ["", "default", "small", "large"];
var componentSizeMap = {
  large: 40,
  default: 32,
  small: 24
};

// ../../../00.前端代码/Pickleball2025/Pickleballtest0613/node_modules/element-plus/es/hooks/use-size/index.mjs
var useSizeProp = buildProp({
  type: String,
  values: componentSizes,
  required: false
});
var useSizeProps = {
  size: useSizeProp
};
var SIZE_INJECTION_KEY = Symbol("size");
var useGlobalSize = () => {
  const injectedSize = inject(SIZE_INJECTION_KEY, {});
  return computed(() => {
    return unref(injectedSize.size) || "";
  });
};

// ../../../00.前端代码/Pickleball2025/Pickleballtest0613/node_modules/element-plus/es/hooks/use-prop/index.mjs
import { getCurrentInstance, computed as computed2 } from "vue";
var useProp = (name) => {
  const vm = getCurrentInstance();
  return computed2(() => {
    var _a, _b;
    return (_b = (_a = vm == null ? void 0 : vm.proxy) == null ? void 0 : _a.$props) == null ? void 0 : _b[name];
  });
};

// ../../../00.前端代码/Pickleball2025/Pickleballtest0613/node_modules/element-plus/es/components/form/src/constants.mjs
var formContextKey = Symbol("formContextKey");
var formItemContextKey = Symbol("formItemContextKey");

// ../../../00.前端代码/Pickleball2025/Pickleballtest0613/node_modules/element-plus/es/components/form/src/hooks/use-form-common-props.mjs
var useFormSize = (fallback, ignore = {}) => {
  const emptyRef = ref(void 0);
  const size = ignore.prop ? emptyRef : useProp("size");
  const globalConfig = ignore.global ? emptyRef : useGlobalSize();
  const form = ignore.form ? { size: void 0 } : inject2(formContextKey, void 0);
  const formItem = ignore.formItem ? { size: void 0 } : inject2(formItemContextKey, void 0);
  return computed3(() => size.value || unref2(fallback) || (formItem == null ? void 0 : formItem.size) || (form == null ? void 0 : form.size) || globalConfig.value || "");
};
var useFormDisabled = (fallback) => {
  const disabled = useProp("disabled");
  const form = inject2(formContextKey, void 0);
  return computed3(() => disabled.value || unref2(fallback) || (form == null ? void 0 : form.disabled) || false);
};
var useSize = useFormSize;
var useDisabled = useFormDisabled;

// ../../../00.前端代码/Pickleball2025/Pickleballtest0613/node_modules/element-plus/es/components/checkbox/src/composables/use-checkbox-disabled.mjs
var useCheckboxDisabled = ({
  model,
  isChecked
}) => {
  const checkboxGroup = inject3(checkboxGroupContextKey, void 0);
  const isLimitDisabled = computed4(() => {
    var _a, _b;
    const max = (_a = checkboxGroup == null ? void 0 : checkboxGroup.max) == null ? void 0 : _a.value;
    const min = (_b = checkboxGroup == null ? void 0 : checkboxGroup.min) == null ? void 0 : _b.value;
    return !isUndefined(max) && model.value.length >= max && !isChecked.value || !isUndefined(min) && model.value.length <= min && isChecked.value;
  });
  const isDisabled = useFormDisabled(computed4(() => (checkboxGroup == null ? void 0 : checkboxGroup.disabled.value) || isLimitDisabled.value));
  return {
    isDisabled,
    isLimitDisabled
  };
};

// ../../../00.前端代码/Pickleball2025/Pickleballtest0613/node_modules/element-plus/es/components/checkbox/src/composables/use-checkbox-event.mjs
import { inject as inject7, getCurrentInstance as getCurrentInstance4, computed as computed7, watch as watch2, nextTick } from "vue";

// ../../../00.前端代码/Pickleball2025/Pickleballtest0613/node_modules/element-plus/es/components/form/src/hooks/use-form-item.mjs
import { inject as inject6, ref as ref3, computed as computed6, onMounted, watch, toRef, onUnmounted } from "vue";

// ../../../00.前端代码/Pickleball2025/Pickleballtest0613/node_modules/element-plus/es/hooks/use-id/index.mjs
import { getCurrentInstance as getCurrentInstance3, inject as inject5, unref as unref4 } from "vue";

// ../../../00.前端代码/Pickleball2025/Pickleballtest0613/node_modules/element-plus/es/hooks/use-namespace/index.mjs
import { getCurrentInstance as getCurrentInstance2, inject as inject4, ref as ref2, computed as computed5, unref as unref3 } from "vue";
var defaultNamespace = "el";
var statePrefix = "is-";
var _bem = (namespace, block, blockSuffix, element, modifier) => {
  let cls = `${namespace}-${block}`;
  if (blockSuffix) {
    cls += `-${blockSuffix}`;
  }
  if (element) {
    cls += `__${element}`;
  }
  if (modifier) {
    cls += `--${modifier}`;
  }
  return cls;
};
var namespaceContextKey = Symbol("namespaceContextKey");
var useGetDerivedNamespace = (namespaceOverrides) => {
  const derivedNamespace = namespaceOverrides || (getCurrentInstance2() ? inject4(namespaceContextKey, ref2(defaultNamespace)) : ref2(defaultNamespace));
  const namespace = computed5(() => {
    return unref3(derivedNamespace) || defaultNamespace;
  });
  return namespace;
};
var useNamespace = (block, namespaceOverrides) => {
  const namespace = useGetDerivedNamespace(namespaceOverrides);
  const b = (blockSuffix = "") => _bem(namespace.value, block, blockSuffix, "", "");
  const e = (element) => element ? _bem(namespace.value, block, "", element, "") : "";
  const m = (modifier) => modifier ? _bem(namespace.value, block, "", "", modifier) : "";
  const be = (blockSuffix, element) => blockSuffix && element ? _bem(namespace.value, block, blockSuffix, element, "") : "";
  const em = (element, modifier) => element && modifier ? _bem(namespace.value, block, "", element, modifier) : "";
  const bm = (blockSuffix, modifier) => blockSuffix && modifier ? _bem(namespace.value, block, blockSuffix, "", modifier) : "";
  const bem = (blockSuffix, element, modifier) => blockSuffix && element && modifier ? _bem(namespace.value, block, blockSuffix, element, modifier) : "";
  const is = (name, ...args) => {
    const state = args.length >= 1 ? args[0] : true;
    return name && state ? `${statePrefix}${name}` : "";
  };
  const cssVar = (object) => {
    const styles = {};
    for (const key in object) {
      if (object[key]) {
        styles[`--${namespace.value}-${key}`] = object[key];
      }
    }
    return styles;
  };
  const cssVarBlock = (object) => {
    const styles = {};
    for (const key in object) {
      if (object[key]) {
        styles[`--${namespace.value}-${block}-${key}`] = object[key];
      }
    }
    return styles;
  };
  const cssVarName = (name) => `--${namespace.value}-${name}`;
  const cssVarBlockName = (name) => `--${namespace.value}-${block}-${name}`;
  return {
    namespace,
    b,
    e,
    m,
    be,
    em,
    bm,
    bem,
    is,
    cssVar,
    cssVarName,
    cssVarBlock,
    cssVarBlockName
  };
};

// ../../../00.前端代码/Pickleball2025/Pickleballtest0613/node_modules/element-plus/es/utils/error.mjs
import { isString } from "@vue/shared";
var ElementPlusError = class extends Error {
  constructor(m) {
    super(m);
    this.name = "ElementPlusError";
  }
};
function throwError(scope, m) {
  throw new ElementPlusError(`[${scope}] ${m}`);
}
function debugWarn(scope, message) {
  if (true) {
    const error = isString(scope) ? new ElementPlusError(`[${scope}] ${message}`) : scope;
    console.warn(error);
  }
}

// ../../../00.前端代码/Pickleball2025/Pickleballtest0613/node_modules/element-plus/es/hooks/use-id/index.mjs
var defaultIdInjection = {
  prefix: Math.floor(Math.random() * 1e4),
  current: 0
};
var ID_INJECTION_KEY = Symbol("elIdInjection");
var useIdInjection = () => {
  return getCurrentInstance3() ? inject5(ID_INJECTION_KEY, defaultIdInjection) : defaultIdInjection;
};
var useId = (deterministicId) => {
  const idInjection = useIdInjection();
  if (!isClient && idInjection === defaultIdInjection) {
    debugWarn("IdInjection", `Looks like you are using server rendering, you must provide a id provider to ensure the hydration process to be succeed
usage: app.provide(ID_INJECTION_KEY, {
  prefix: number,
  current: number,
})`);
  }
  const namespace = useGetDerivedNamespace();
  const idRef = computedEager(() => unref4(deterministicId) || `${namespace.value}-id-${idInjection.prefix}-${idInjection.current++}`);
  return idRef;
};

// ../../../00.前端代码/Pickleball2025/Pickleballtest0613/node_modules/element-plus/es/components/form/src/hooks/use-form-item.mjs
var useFormItem = () => {
  const form = inject6(formContextKey, void 0);
  const formItem = inject6(formItemContextKey, void 0);
  return {
    form,
    formItem
  };
};
var useFormItemInputId = (props, {
  formItemContext,
  disableIdGeneration,
  disableIdManagement
}) => {
  if (!disableIdGeneration) {
    disableIdGeneration = ref3(false);
  }
  if (!disableIdManagement) {
    disableIdManagement = ref3(false);
  }
  const inputId = ref3();
  let idUnwatch = void 0;
  const isLabeledByFormItem = computed6(() => {
    var _a;
    return !!(!(props.label || props.ariaLabel) && formItemContext && formItemContext.inputIds && ((_a = formItemContext.inputIds) == null ? void 0 : _a.length) <= 1);
  });
  onMounted(() => {
    idUnwatch = watch([toRef(props, "id"), disableIdGeneration], ([id, disableIdGeneration2]) => {
      const newId = id != null ? id : !disableIdGeneration2 ? useId().value : void 0;
      if (newId !== inputId.value) {
        if (formItemContext == null ? void 0 : formItemContext.removeInputId) {
          inputId.value && formItemContext.removeInputId(inputId.value);
          if (!(disableIdManagement == null ? void 0 : disableIdManagement.value) && !disableIdGeneration2 && newId) {
            formItemContext.addInputId(newId);
          }
        }
        inputId.value = newId;
      }
    }, { immediate: true });
  });
  onUnmounted(() => {
    idUnwatch && idUnwatch();
    if (formItemContext == null ? void 0 : formItemContext.removeInputId) {
      inputId.value && formItemContext.removeInputId(inputId.value);
    }
  });
  return {
    isLabeledByFormItem,
    inputId
  };
};

// ../../../00.前端代码/Pickleball2025/Pickleballtest0613/node_modules/element-plus/es/constants/event.mjs
var UPDATE_MODEL_EVENT = "update:modelValue";
var CHANGE_EVENT = "change";
var INPUT_EVENT = "input";

// ../../../00.前端代码/Pickleball2025/Pickleballtest0613/node_modules/element-plus/es/components/checkbox/src/composables/use-checkbox-event.mjs
var useCheckboxEvent = (props, {
  model,
  isLimitExceeded,
  hasOwnLabel,
  isDisabled,
  isLabeledByFormItem
}) => {
  const checkboxGroup = inject7(checkboxGroupContextKey, void 0);
  const { formItem } = useFormItem();
  const { emit } = getCurrentInstance4();
  function getLabeledValue(value) {
    var _a, _b, _c, _d;
    return [true, props.trueValue, props.trueLabel].includes(value) ? (_b = (_a = props.trueValue) != null ? _a : props.trueLabel) != null ? _b : true : (_d = (_c = props.falseValue) != null ? _c : props.falseLabel) != null ? _d : false;
  }
  function emitChangeEvent(checked, e) {
    emit(CHANGE_EVENT, getLabeledValue(checked), e);
  }
  function handleChange(e) {
    if (isLimitExceeded.value)
      return;
    const target = e.target;
    emit(CHANGE_EVENT, getLabeledValue(target.checked), e);
  }
  async function onClickRoot(e) {
    if (isLimitExceeded.value)
      return;
    if (!hasOwnLabel.value && !isDisabled.value && isLabeledByFormItem.value) {
      const eventTargets = e.composedPath();
      const hasLabel = eventTargets.some((item) => item.tagName === "LABEL");
      if (!hasLabel) {
        model.value = getLabeledValue([false, props.falseValue, props.falseLabel].includes(model.value));
        await nextTick();
        emitChangeEvent(model.value, e);
      }
    }
  }
  const validateEvent = computed7(() => (checkboxGroup == null ? void 0 : checkboxGroup.validateEvent) || props.validateEvent);
  watch2(() => props.modelValue, () => {
    if (validateEvent.value) {
      formItem == null ? void 0 : formItem.validate("change").catch((err) => debugWarn(err));
    }
  });
  return {
    handleChange,
    onClickRoot
  };
};

// ../../../00.前端代码/Pickleball2025/Pickleballtest0613/node_modules/element-plus/es/components/checkbox/src/composables/use-checkbox-model.mjs
import { ref as ref4, getCurrentInstance as getCurrentInstance5, inject as inject8, computed as computed8 } from "vue";
import { isArray } from "@vue/shared";
var useCheckboxModel = (props) => {
  const selfModel = ref4(false);
  const { emit } = getCurrentInstance5();
  const checkboxGroup = inject8(checkboxGroupContextKey, void 0);
  const isGroup = computed8(() => isUndefined(checkboxGroup) === false);
  const isLimitExceeded = ref4(false);
  const model = computed8({
    get() {
      var _a, _b;
      return isGroup.value ? (_a = checkboxGroup == null ? void 0 : checkboxGroup.modelValue) == null ? void 0 : _a.value : (_b = props.modelValue) != null ? _b : selfModel.value;
    },
    set(val) {
      var _a, _b;
      if (isGroup.value && isArray(val)) {
        isLimitExceeded.value = ((_a = checkboxGroup == null ? void 0 : checkboxGroup.max) == null ? void 0 : _a.value) !== void 0 && val.length > (checkboxGroup == null ? void 0 : checkboxGroup.max.value) && val.length > model.value.length;
        isLimitExceeded.value === false && ((_b = checkboxGroup == null ? void 0 : checkboxGroup.changeEvent) == null ? void 0 : _b.call(checkboxGroup, val));
      } else {
        emit(UPDATE_MODEL_EVENT, val);
        selfModel.value = val;
      }
    }
  });
  return {
    model,
    isGroup,
    isLimitExceeded
  };
};

// ../../../00.前端代码/Pickleball2025/Pickleballtest0613/node_modules/element-plus/es/components/checkbox/src/composables/use-checkbox-status.mjs
import { inject as inject9, ref as ref5, computed as computed9, toRaw } from "vue";
import { isArray as isArray2, isObject as isObject2 } from "@vue/shared";
var useCheckboxStatus = (props, slots, { model }) => {
  const checkboxGroup = inject9(checkboxGroupContextKey, void 0);
  const isFocused = ref5(false);
  const actualValue = computed9(() => {
    if (!isPropAbsent(props.value)) {
      return props.value;
    }
    return props.label;
  });
  const isChecked = computed9(() => {
    const value = model.value;
    if (isBoolean(value)) {
      return value;
    } else if (isArray2(value)) {
      if (isObject2(actualValue.value)) {
        return value.map(toRaw).some((o) => isEqual_default(o, actualValue.value));
      } else {
        return value.map(toRaw).includes(actualValue.value);
      }
    } else if (value !== null && value !== void 0) {
      return value === props.trueValue || value === props.trueLabel;
    } else {
      return !!value;
    }
  });
  const checkboxButtonSize = useFormSize(computed9(() => {
    var _a;
    return (_a = checkboxGroup == null ? void 0 : checkboxGroup.size) == null ? void 0 : _a.value;
  }), {
    prop: true
  });
  const checkboxSize = useFormSize(computed9(() => {
    var _a;
    return (_a = checkboxGroup == null ? void 0 : checkboxGroup.size) == null ? void 0 : _a.value;
  }));
  const hasOwnLabel = computed9(() => {
    return !!slots.default || !isPropAbsent(actualValue.value);
  });
  return {
    checkboxButtonSize,
    isChecked,
    isFocused,
    checkboxSize,
    hasOwnLabel,
    actualValue
  };
};

// ../../../00.前端代码/Pickleball2025/Pickleballtest0613/node_modules/element-plus/es/hooks/use-deprecated/index.mjs
import { watch as watch3, unref as unref5 } from "vue";
var useDeprecated = ({ from, replacement, scope, version, ref: ref6, type = "API" }, condition) => {
  watch3(() => unref5(condition), (val) => {
    if (val) {
      debugWarn(scope, `[${type}] ${from} is about to be deprecated in version ${version}, please use ${replacement} instead.
For more detail, please visit: ${ref6}
`);
    }
  }, {
    immediate: true
  });
};

// ../../../00.前端代码/Pickleball2025/Pickleballtest0613/node_modules/element-plus/es/components/checkbox/src/composables/use-checkbox.mjs
import { isArray as isArray3 } from "@vue/shared";
var useCheckbox = (props, slots) => {
  const { formItem: elFormItem } = useFormItem();
  const { model, isGroup, isLimitExceeded } = useCheckboxModel(props);
  const {
    isFocused,
    isChecked,
    checkboxButtonSize,
    checkboxSize,
    hasOwnLabel,
    actualValue
  } = useCheckboxStatus(props, slots, { model });
  const { isDisabled } = useCheckboxDisabled({ model, isChecked });
  const { inputId, isLabeledByFormItem } = useFormItemInputId(props, {
    formItemContext: elFormItem,
    disableIdGeneration: hasOwnLabel,
    disableIdManagement: isGroup
  });
  const { handleChange, onClickRoot } = useCheckboxEvent(props, {
    model,
    isLimitExceeded,
    hasOwnLabel,
    isDisabled,
    isLabeledByFormItem
  });
  const setStoreValue = () => {
    function addToStore() {
      var _a, _b;
      if (isArray3(model.value) && !model.value.includes(actualValue.value)) {
        model.value.push(actualValue.value);
      } else {
        model.value = (_b = (_a = props.trueValue) != null ? _a : props.trueLabel) != null ? _b : true;
      }
    }
    props.checked && addToStore();
  };
  setStoreValue();
  useDeprecated({
    from: "label act as value",
    replacement: "value",
    version: "3.0.0",
    scope: "el-checkbox",
    ref: "https://element-plus.org/en-US/component/checkbox.html"
  }, computed10(() => isGroup.value && isPropAbsent(props.value)));
  useDeprecated({
    from: "true-label",
    replacement: "true-value",
    version: "3.0.0",
    scope: "el-checkbox",
    ref: "https://element-plus.org/en-US/component/checkbox.html"
  }, computed10(() => !!props.trueLabel));
  useDeprecated({
    from: "false-label",
    replacement: "false-value",
    version: "3.0.0",
    scope: "el-checkbox",
    ref: "https://element-plus.org/en-US/component/checkbox.html"
  }, computed10(() => !!props.falseLabel));
  return {
    inputId,
    isLabeledByFormItem,
    isChecked,
    isDisabled,
    isFocused,
    checkboxButtonSize,
    checkboxSize,
    hasOwnLabel,
    model,
    actualValue,
    handleChange,
    onClickRoot
  };
};

export {
  checkboxGroupContextKey,
  definePropType,
  buildProp,
  buildProps,
  componentSizes,
  componentSizeMap,
  useSizeProp,
  useSizeProps,
  SIZE_INJECTION_KEY,
  useGlobalSize,
  useProp,
  formContextKey,
  formItemContextKey,
  useFormSize,
  useFormDisabled,
  useSize,
  useDisabled,
  defaultNamespace,
  namespaceContextKey,
  useGetDerivedNamespace,
  useNamespace,
  throwError,
  debugWarn,
  ID_INJECTION_KEY,
  useIdInjection,
  useId,
  useFormItem,
  useFormItemInputId,
  UPDATE_MODEL_EVENT,
  CHANGE_EVENT,
  INPUT_EVENT,
  useDeprecated,
  useCheckbox
};
//# sourceMappingURL=chunk-TJJLW45O.js.map
