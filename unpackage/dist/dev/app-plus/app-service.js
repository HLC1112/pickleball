if (typeof Promise !== "undefined" && !Promise.prototype.finally) {
  Promise.prototype.finally = function(callback) {
    const promise = this.constructor;
    return this.then(
      (value) => promise.resolve(callback()).then(() => value),
      (reason) => promise.resolve(callback()).then(() => {
        throw reason;
      })
    );
  };
}
;
if (typeof uni !== "undefined" && uni && uni.requireGlobal) {
  const global2 = uni.requireGlobal();
  ArrayBuffer = global2.ArrayBuffer;
  Int8Array = global2.Int8Array;
  Uint8Array = global2.Uint8Array;
  Uint8ClampedArray = global2.Uint8ClampedArray;
  Int16Array = global2.Int16Array;
  Uint16Array = global2.Uint16Array;
  Int32Array = global2.Int32Array;
  Uint32Array = global2.Uint32Array;
  Float32Array = global2.Float32Array;
  Float64Array = global2.Float64Array;
  BigInt64Array = global2.BigInt64Array;
  BigUint64Array = global2.BigUint64Array;
}
;
if (uni.restoreGlobal) {
  uni.restoreGlobal(Vue, weex, plus, setTimeout, clearTimeout, setInterval, clearInterval);
}
(function(vue) {
  "use strict";
  const ON_SHOW = "onShow";
  const ON_HIDE = "onHide";
  const ON_LAUNCH = "onLaunch";
  function formatAppLog(type, filename, ...args) {
    if (uni.__log__) {
      uni.__log__(type, filename, ...args);
    } else {
      console[type].apply(console, [...args, filename]);
    }
  }
  const createLifeCycleHook = (lifecycle, flag = 0) => (hook, target = vue.getCurrentInstance()) => {
    !vue.isInSSRComponentSetup && vue.injectHook(lifecycle, hook, target);
  };
  const onShow = /* @__PURE__ */ createLifeCycleHook(
    ON_SHOW,
    1 | 2
    /* HookFlags.PAGE */
  );
  const onHide = /* @__PURE__ */ createLifeCycleHook(
    ON_HIDE,
    1 | 2
    /* HookFlags.PAGE */
  );
  const onLaunch = /* @__PURE__ */ createLifeCycleHook(
    ON_LAUNCH,
    1
    /* HookFlags.APP */
  );
  function useViewportScaler(designWidth, designHeight) {
    const viewportWidth = vue.ref(null);
    const viewportHeight = vue.ref(null);
    vue.onMounted(() => {
      const updateViewportSize = () => {
        try {
          const systemInfo = uni.getSystemInfoSync();
          viewportWidth.value = systemInfo.windowWidth;
          viewportHeight.value = systemInfo.windowHeight;
        } catch (e) {
          formatAppLog("error", "at U7_utils/Z_1.ts:27", "获取系统信息失败", e);
        }
      };
      updateViewportSize();
      const handleResize = (res) => {
        if (res.size) {
          viewportWidth.value = res.size.windowWidth;
          viewportHeight.value = res.size.windowHeight;
        }
      };
      uni.onWindowResize(handleResize);
      vue.onUnmounted(() => {
        uni.offWindowResize(handleResize);
      });
    });
    const pageStyle = vue.computed(() => {
      if (viewportWidth.value === null || viewportHeight.value === null) {
        return {
          width: `${designWidth}px`,
          height: `${designHeight}px`,
          visibility: "hidden"
        };
      }
      const scaleX = viewportWidth.value / designWidth;
      const scaleY = viewportHeight.value / designHeight;
      const scale = Math.min(scaleX, scaleY);
      return {
        width: `${designWidth}px`,
        height: `${designHeight}px`,
        // 使用经典的绝对定位+Transform居中方案
        position: "absolute",
        left: "50%",
        top: "50%",
        // 先用 translate(-50%, -50%) 将元素的中心点移动到屏幕中心，然后再进行缩放
        transform: `translate(-50%, -50%) scale(${scale})`,
        // transform-origin 不再需要，或可设为 'center center'
        visibility: "visible"
      };
    });
    return {
      pageStyle
    };
  }
  const visiblePopups = vue.ref(/* @__PURE__ */ new Set());
  function usePopup() {
    const isPopupVisible = (popupId) => {
      return visiblePopups.value.has(popupId);
    };
    const showPopup = (popupId) => {
      visiblePopups.value.add(popupId);
    };
    const hidePopup = (popupId) => {
      visiblePopups.value.delete(popupId);
    };
    return {
      isPopupVisible,
      showPopup,
      hidePopup
    };
  }
  const navigationMap = {
    "P_1_C_1": "P_4",
    "P_1_C_4": "P_3",
    "P_1_C_5": "P_5",
    "P_1_C_8": "P_1",
    "P_1_C_13": "P_2",
    "P_2_C_1": "P_1",
    "P_2_C_9": "P_1",
    "P_3_C_1": "P_1",
    "P_3_C_7": "GO_BACK",
    "P_4_C_1": "P_1",
    "P_4_C_4": "P_5",
    "P_4_C_21": "P_6",
    "P_5_C_9": "GO_BACK",
    "P_5_C_10": "P_1",
    "P_5_C_11": "P_8",
    "P_6_C_5": "GO_BACK",
    "P_8_C_1": "P_1",
    "P_8_C_2": "GO_BACK",
    "P_1_C_2": "EXTERNAL_LINK",
    "P_1_C_3": "EXTERNAL_LINK",
    "P_1_C_6": "EXTERNAL_LINK",
    "P_1_C_7": "EXTERNAL_LINK",
    "P_1_C_15": "EXTERNAL_LINK",
    "P_1_C_16": "EXTERNAL_LINK",
    "P_1_C_17": "EXTERNAL_LINK"
  };
  function appNavigate(componentId) {
    const targetPageId = navigationMap[componentId];
    if (!targetPageId) {
      formatAppLog("warn", "at U5_router/U5_router.ts:11", `未在 navigationMap 中找到组件ID "${componentId}" 的导航目标。`);
      return;
    }
    if (targetPageId === "GO_BACK") {
      uni.navigateBack();
    } else if (targetPageId === "EXTERNAL_LINK") {
      formatAppLog("warn", "at U5_router/U5_router.ts:18", `组件 "${componentId}" 触发了一个外部链接/弹窗操作。请自行实现。`);
    } else {
      const url = `/U1_pages/${targetPageId}`;
      uni.navigateTo({
        url,
        fail: (err) => {
          formatAppLog("error", "at U5_router/U5_router.ts:25", `导航到 ${url} 失败`, err);
        }
      });
    }
  }
  var isVue2 = false;
  function set(target, key, val) {
    if (Array.isArray(target)) {
      target.length = Math.max(target.length, key);
      target.splice(key, 1, val);
      return val;
    }
    target[key] = val;
    return val;
  }
  function del(target, key) {
    if (Array.isArray(target)) {
      target.splice(key, 1);
      return;
    }
    delete target[key];
  }
  function getDevtoolsGlobalHook() {
    return getTarget().__VUE_DEVTOOLS_GLOBAL_HOOK__;
  }
  function getTarget() {
    return typeof navigator !== "undefined" && typeof window !== "undefined" ? window : typeof global !== "undefined" ? global : {};
  }
  const isProxyAvailable = typeof Proxy === "function";
  const HOOK_SETUP = "devtools-plugin:setup";
  const HOOK_PLUGIN_SETTINGS_SET = "plugin:settings:set";
  let supported;
  let perf;
  function isPerformanceSupported() {
    var _a2;
    if (supported !== void 0) {
      return supported;
    }
    if (typeof window !== "undefined" && window.performance) {
      supported = true;
      perf = window.performance;
    } else if (typeof global !== "undefined" && ((_a2 = global.perf_hooks) === null || _a2 === void 0 ? void 0 : _a2.performance)) {
      supported = true;
      perf = global.perf_hooks.performance;
    } else {
      supported = false;
    }
    return supported;
  }
  function now() {
    return isPerformanceSupported() ? perf.now() : Date.now();
  }
  class ApiProxy {
    constructor(plugin, hook) {
      this.target = null;
      this.targetQueue = [];
      this.onQueue = [];
      this.plugin = plugin;
      this.hook = hook;
      const defaultSettings = {};
      if (plugin.settings) {
        for (const id in plugin.settings) {
          const item = plugin.settings[id];
          defaultSettings[id] = item.defaultValue;
        }
      }
      const localSettingsSaveId = `__vue-devtools-plugin-settings__${plugin.id}`;
      let currentSettings = Object.assign({}, defaultSettings);
      try {
        const raw = localStorage.getItem(localSettingsSaveId);
        const data = JSON.parse(raw);
        Object.assign(currentSettings, data);
      } catch (e) {
      }
      this.fallbacks = {
        getSettings() {
          return currentSettings;
        },
        setSettings(value) {
          try {
            localStorage.setItem(localSettingsSaveId, JSON.stringify(value));
          } catch (e) {
          }
          currentSettings = value;
        },
        now() {
          return now();
        }
      };
      if (hook) {
        hook.on(HOOK_PLUGIN_SETTINGS_SET, (pluginId, value) => {
          if (pluginId === this.plugin.id) {
            this.fallbacks.setSettings(value);
          }
        });
      }
      this.proxiedOn = new Proxy({}, {
        get: (_target, prop) => {
          if (this.target) {
            return this.target.on[prop];
          } else {
            return (...args) => {
              this.onQueue.push({
                method: prop,
                args
              });
            };
          }
        }
      });
      this.proxiedTarget = new Proxy({}, {
        get: (_target, prop) => {
          if (this.target) {
            return this.target[prop];
          } else if (prop === "on") {
            return this.proxiedOn;
          } else if (Object.keys(this.fallbacks).includes(prop)) {
            return (...args) => {
              this.targetQueue.push({
                method: prop,
                args,
                resolve: () => {
                }
              });
              return this.fallbacks[prop](...args);
            };
          } else {
            return (...args) => {
              return new Promise((resolve) => {
                this.targetQueue.push({
                  method: prop,
                  args,
                  resolve
                });
              });
            };
          }
        }
      });
    }
    async setRealTarget(target) {
      this.target = target;
      for (const item of this.onQueue) {
        this.target.on[item.method](...item.args);
      }
      for (const item of this.targetQueue) {
        item.resolve(await this.target[item.method](...item.args));
      }
    }
  }
  function setupDevtoolsPlugin(pluginDescriptor, setupFn) {
    const descriptor = pluginDescriptor;
    const target = getTarget();
    const hook = getDevtoolsGlobalHook();
    const enableProxy = isProxyAvailable && descriptor.enableEarlyProxy;
    if (hook && (target.__VUE_DEVTOOLS_PLUGIN_API_AVAILABLE__ || !enableProxy)) {
      hook.emit(HOOK_SETUP, pluginDescriptor, setupFn);
    } else {
      const proxy = enableProxy ? new ApiProxy(descriptor, hook) : null;
      const list = target.__VUE_DEVTOOLS_PLUGINS__ = target.__VUE_DEVTOOLS_PLUGINS__ || [];
      list.push({
        pluginDescriptor: descriptor,
        setupFn,
        proxy
      });
      if (proxy)
        setupFn(proxy.proxiedTarget);
    }
  }
  /*!
   * pinia v2.1.7
   * (c) 2023 Eduardo San Martin Morote
   * @license MIT
   */
  let activePinia;
  const setActivePinia = (pinia) => activePinia = pinia;
  const piniaSymbol = Symbol("pinia");
  function isPlainObject$1(o) {
    return o && typeof o === "object" && Object.prototype.toString.call(o) === "[object Object]" && typeof o.toJSON !== "function";
  }
  var MutationType;
  (function(MutationType2) {
    MutationType2["direct"] = "direct";
    MutationType2["patchObject"] = "patch object";
    MutationType2["patchFunction"] = "patch function";
  })(MutationType || (MutationType = {}));
  const IS_CLIENT = typeof window !== "undefined";
  const USE_DEVTOOLS = IS_CLIENT;
  const _global$1 = /* @__PURE__ */ (() => typeof window === "object" && window.window === window ? window : typeof self === "object" && self.self === self ? self : typeof global === "object" && global.global === global ? global : typeof globalThis === "object" ? globalThis : { HTMLElement: null })();
  function bom(blob, { autoBom = false } = {}) {
    if (autoBom && /^\s*(?:text\/\S*|application\/xml|\S*\/\S*\+xml)\s*;.*charset\s*=\s*utf-8/i.test(blob.type)) {
      return new Blob([String.fromCharCode(65279), blob], { type: blob.type });
    }
    return blob;
  }
  function download(url, name, opts) {
    const xhr = new XMLHttpRequest();
    xhr.open("GET", url);
    xhr.responseType = "blob";
    xhr.onload = function() {
      saveAs(xhr.response, name, opts);
    };
    xhr.onerror = function() {
      console.error("could not download file");
    };
    xhr.send();
  }
  function corsEnabled(url) {
    const xhr = new XMLHttpRequest();
    xhr.open("HEAD", url, false);
    try {
      xhr.send();
    } catch (e) {
    }
    return xhr.status >= 200 && xhr.status <= 299;
  }
  function click(node) {
    try {
      node.dispatchEvent(new MouseEvent("click"));
    } catch (e) {
      const evt = document.createEvent("MouseEvents");
      evt.initMouseEvent("click", true, true, window, 0, 0, 0, 80, 20, false, false, false, false, 0, null);
      node.dispatchEvent(evt);
    }
  }
  const _navigator = typeof navigator === "object" ? navigator : { userAgent: "" };
  const isMacOSWebView = /* @__PURE__ */ (() => /Macintosh/.test(_navigator.userAgent) && /AppleWebKit/.test(_navigator.userAgent) && !/Safari/.test(_navigator.userAgent))();
  const saveAs = !IS_CLIENT ? () => {
  } : (
    // Use download attribute first if possible (#193 Lumia mobile) unless this is a macOS WebView or mini program
    typeof HTMLAnchorElement !== "undefined" && "download" in HTMLAnchorElement.prototype && !isMacOSWebView ? downloadSaveAs : (
      // Use msSaveOrOpenBlob as a second approach
      "msSaveOrOpenBlob" in _navigator ? msSaveAs : (
        // Fallback to using FileReader and a popup
        fileSaverSaveAs
      )
    )
  );
  function downloadSaveAs(blob, name = "download", opts) {
    const a = document.createElement("a");
    a.download = name;
    a.rel = "noopener";
    if (typeof blob === "string") {
      a.href = blob;
      if (a.origin !== location.origin) {
        if (corsEnabled(a.href)) {
          download(blob, name, opts);
        } else {
          a.target = "_blank";
          click(a);
        }
      } else {
        click(a);
      }
    } else {
      a.href = URL.createObjectURL(blob);
      setTimeout(function() {
        URL.revokeObjectURL(a.href);
      }, 4e4);
      setTimeout(function() {
        click(a);
      }, 0);
    }
  }
  function msSaveAs(blob, name = "download", opts) {
    if (typeof blob === "string") {
      if (corsEnabled(blob)) {
        download(blob, name, opts);
      } else {
        const a = document.createElement("a");
        a.href = blob;
        a.target = "_blank";
        setTimeout(function() {
          click(a);
        });
      }
    } else {
      navigator.msSaveOrOpenBlob(bom(blob, opts), name);
    }
  }
  function fileSaverSaveAs(blob, name, opts, popup) {
    popup = popup || open("", "_blank");
    if (popup) {
      popup.document.title = popup.document.body.innerText = "downloading...";
    }
    if (typeof blob === "string")
      return download(blob, name, opts);
    const force = blob.type === "application/octet-stream";
    const isSafari = /constructor/i.test(String(_global$1.HTMLElement)) || "safari" in _global$1;
    const isChromeIOS = /CriOS\/[\d]+/.test(navigator.userAgent);
    if ((isChromeIOS || force && isSafari || isMacOSWebView) && typeof FileReader !== "undefined") {
      const reader = new FileReader();
      reader.onloadend = function() {
        let url = reader.result;
        if (typeof url !== "string") {
          popup = null;
          throw new Error("Wrong reader.result type");
        }
        url = isChromeIOS ? url : url.replace(/^data:[^;]*;/, "data:attachment/file;");
        if (popup) {
          popup.location.href = url;
        } else {
          location.assign(url);
        }
        popup = null;
      };
      reader.readAsDataURL(blob);
    } else {
      const url = URL.createObjectURL(blob);
      if (popup)
        popup.location.assign(url);
      else
        location.href = url;
      popup = null;
      setTimeout(function() {
        URL.revokeObjectURL(url);
      }, 4e4);
    }
  }
  function toastMessage(message, type) {
    const piniaMessage = "🍍 " + message;
    if (typeof __VUE_DEVTOOLS_TOAST__ === "function") {
      __VUE_DEVTOOLS_TOAST__(piniaMessage, type);
    } else if (type === "error") {
      console.error(piniaMessage);
    } else if (type === "warn") {
      console.warn(piniaMessage);
    } else {
      console.log(piniaMessage);
    }
  }
  function isPinia(o) {
    return "_a" in o && "install" in o;
  }
  function checkClipboardAccess() {
    if (!("clipboard" in navigator)) {
      toastMessage(`Your browser doesn't support the Clipboard API`, "error");
      return true;
    }
  }
  function checkNotFocusedError(error) {
    if (error instanceof Error && error.message.toLowerCase().includes("document is not focused")) {
      toastMessage('You need to activate the "Emulate a focused page" setting in the "Rendering" panel of devtools.', "warn");
      return true;
    }
    return false;
  }
  async function actionGlobalCopyState(pinia) {
    if (checkClipboardAccess())
      return;
    try {
      await navigator.clipboard.writeText(JSON.stringify(pinia.state.value));
      toastMessage("Global state copied to clipboard.");
    } catch (error) {
      if (checkNotFocusedError(error))
        return;
      toastMessage(`Failed to serialize the state. Check the console for more details.`, "error");
      console.error(error);
    }
  }
  async function actionGlobalPasteState(pinia) {
    if (checkClipboardAccess())
      return;
    try {
      loadStoresState(pinia, JSON.parse(await navigator.clipboard.readText()));
      toastMessage("Global state pasted from clipboard.");
    } catch (error) {
      if (checkNotFocusedError(error))
        return;
      toastMessage(`Failed to deserialize the state from clipboard. Check the console for more details.`, "error");
      console.error(error);
    }
  }
  async function actionGlobalSaveState(pinia) {
    try {
      saveAs(new Blob([JSON.stringify(pinia.state.value)], {
        type: "text/plain;charset=utf-8"
      }), "pinia-state.json");
    } catch (error) {
      toastMessage(`Failed to export the state as JSON. Check the console for more details.`, "error");
      console.error(error);
    }
  }
  let fileInput;
  function getFileOpener() {
    if (!fileInput) {
      fileInput = document.createElement("input");
      fileInput.type = "file";
      fileInput.accept = ".json";
    }
    function openFile() {
      return new Promise((resolve, reject) => {
        fileInput.onchange = async () => {
          const files = fileInput.files;
          if (!files)
            return resolve(null);
          const file = files.item(0);
          if (!file)
            return resolve(null);
          return resolve({ text: await file.text(), file });
        };
        fileInput.oncancel = () => resolve(null);
        fileInput.onerror = reject;
        fileInput.click();
      });
    }
    return openFile;
  }
  async function actionGlobalOpenStateFile(pinia) {
    try {
      const open2 = getFileOpener();
      const result = await open2();
      if (!result)
        return;
      const { text: text2, file } = result;
      loadStoresState(pinia, JSON.parse(text2));
      toastMessage(`Global state imported from "${file.name}".`);
    } catch (error) {
      toastMessage(`Failed to import the state from JSON. Check the console for more details.`, "error");
      console.error(error);
    }
  }
  function loadStoresState(pinia, state) {
    for (const key in state) {
      const storeState = pinia.state.value[key];
      if (storeState) {
        Object.assign(storeState, state[key]);
      } else {
        pinia.state.value[key] = state[key];
      }
    }
  }
  function formatDisplay(display) {
    return {
      _custom: {
        display
      }
    };
  }
  const PINIA_ROOT_LABEL = "🍍 Pinia (root)";
  const PINIA_ROOT_ID = "_root";
  function formatStoreForInspectorTree(store) {
    return isPinia(store) ? {
      id: PINIA_ROOT_ID,
      label: PINIA_ROOT_LABEL
    } : {
      id: store.$id,
      label: store.$id
    };
  }
  function formatStoreForInspectorState(store) {
    if (isPinia(store)) {
      const storeNames = Array.from(store._s.keys());
      const storeMap = store._s;
      const state2 = {
        state: storeNames.map((storeId) => ({
          editable: true,
          key: storeId,
          value: store.state.value[storeId]
        })),
        getters: storeNames.filter((id) => storeMap.get(id)._getters).map((id) => {
          const store2 = storeMap.get(id);
          return {
            editable: false,
            key: id,
            value: store2._getters.reduce((getters, key) => {
              getters[key] = store2[key];
              return getters;
            }, {})
          };
        })
      };
      return state2;
    }
    const state = {
      state: Object.keys(store.$state).map((key) => ({
        editable: true,
        key,
        value: store.$state[key]
      }))
    };
    if (store._getters && store._getters.length) {
      state.getters = store._getters.map((getterName) => ({
        editable: false,
        key: getterName,
        value: store[getterName]
      }));
    }
    if (store._customProperties.size) {
      state.customProperties = Array.from(store._customProperties).map((key) => ({
        editable: true,
        key,
        value: store[key]
      }));
    }
    return state;
  }
  function formatEventData(events) {
    if (!events)
      return {};
    if (Array.isArray(events)) {
      return events.reduce((data, event) => {
        data.keys.push(event.key);
        data.operations.push(event.type);
        data.oldValue[event.key] = event.oldValue;
        data.newValue[event.key] = event.newValue;
        return data;
      }, {
        oldValue: {},
        keys: [],
        operations: [],
        newValue: {}
      });
    } else {
      return {
        operation: formatDisplay(events.type),
        key: formatDisplay(events.key),
        oldValue: events.oldValue,
        newValue: events.newValue
      };
    }
  }
  function formatMutationType(type) {
    switch (type) {
      case MutationType.direct:
        return "mutation";
      case MutationType.patchFunction:
        return "$patch";
      case MutationType.patchObject:
        return "$patch";
      default:
        return "unknown";
    }
  }
  let isTimelineActive = true;
  const componentStateTypes = [];
  const MUTATIONS_LAYER_ID = "pinia:mutations";
  const INSPECTOR_ID = "pinia";
  const { assign: assign$1 } = Object;
  const getStoreType = (id) => "🍍 " + id;
  function registerPiniaDevtools(app, pinia) {
    setupDevtoolsPlugin({
      id: "dev.esm.pinia",
      label: "Pinia 🍍",
      logo: "https://pinia.vuejs.org/logo.svg",
      packageName: "pinia",
      homepage: "https://pinia.vuejs.org",
      componentStateTypes,
      app
    }, (api) => {
      if (typeof api.now !== "function") {
        toastMessage("You seem to be using an outdated version of Vue Devtools. Are you still using the Beta release instead of the stable one? You can find the links at https://devtools.vuejs.org/guide/installation.html.");
      }
      api.addTimelineLayer({
        id: MUTATIONS_LAYER_ID,
        label: `Pinia 🍍`,
        color: 15064968
      });
      api.addInspector({
        id: INSPECTOR_ID,
        label: "Pinia 🍍",
        icon: "storage",
        treeFilterPlaceholder: "Search stores",
        actions: [
          {
            icon: "content_copy",
            action: () => {
              actionGlobalCopyState(pinia);
            },
            tooltip: "Serialize and copy the state"
          },
          {
            icon: "content_paste",
            action: async () => {
              await actionGlobalPasteState(pinia);
              api.sendInspectorTree(INSPECTOR_ID);
              api.sendInspectorState(INSPECTOR_ID);
            },
            tooltip: "Replace the state with the content of your clipboard"
          },
          {
            icon: "save",
            action: () => {
              actionGlobalSaveState(pinia);
            },
            tooltip: "Save the state as a JSON file"
          },
          {
            icon: "folder_open",
            action: async () => {
              await actionGlobalOpenStateFile(pinia);
              api.sendInspectorTree(INSPECTOR_ID);
              api.sendInspectorState(INSPECTOR_ID);
            },
            tooltip: "Import the state from a JSON file"
          }
        ],
        nodeActions: [
          {
            icon: "restore",
            tooltip: 'Reset the state (with "$reset")',
            action: (nodeId) => {
              const store = pinia._s.get(nodeId);
              if (!store) {
                toastMessage(`Cannot reset "${nodeId}" store because it wasn't found.`, "warn");
              } else if (typeof store.$reset !== "function") {
                toastMessage(`Cannot reset "${nodeId}" store because it doesn't have a "$reset" method implemented.`, "warn");
              } else {
                store.$reset();
                toastMessage(`Store "${nodeId}" reset.`);
              }
            }
          }
        ]
      });
      api.on.inspectComponent((payload, ctx) => {
        const proxy = payload.componentInstance && payload.componentInstance.proxy;
        if (proxy && proxy._pStores) {
          const piniaStores = payload.componentInstance.proxy._pStores;
          Object.values(piniaStores).forEach((store) => {
            payload.instanceData.state.push({
              type: getStoreType(store.$id),
              key: "state",
              editable: true,
              value: store._isOptionsAPI ? {
                _custom: {
                  value: vue.toRaw(store.$state),
                  actions: [
                    {
                      icon: "restore",
                      tooltip: "Reset the state of this store",
                      action: () => store.$reset()
                    }
                  ]
                }
              } : (
                // NOTE: workaround to unwrap transferred refs
                Object.keys(store.$state).reduce((state, key) => {
                  state[key] = store.$state[key];
                  return state;
                }, {})
              )
            });
            if (store._getters && store._getters.length) {
              payload.instanceData.state.push({
                type: getStoreType(store.$id),
                key: "getters",
                editable: false,
                value: store._getters.reduce((getters, key) => {
                  try {
                    getters[key] = store[key];
                  } catch (error) {
                    getters[key] = error;
                  }
                  return getters;
                }, {})
              });
            }
          });
        }
      });
      api.on.getInspectorTree((payload) => {
        if (payload.app === app && payload.inspectorId === INSPECTOR_ID) {
          let stores = [pinia];
          stores = stores.concat(Array.from(pinia._s.values()));
          payload.rootNodes = (payload.filter ? stores.filter((store) => "$id" in store ? store.$id.toLowerCase().includes(payload.filter.toLowerCase()) : PINIA_ROOT_LABEL.toLowerCase().includes(payload.filter.toLowerCase())) : stores).map(formatStoreForInspectorTree);
        }
      });
      api.on.getInspectorState((payload) => {
        if (payload.app === app && payload.inspectorId === INSPECTOR_ID) {
          const inspectedStore = payload.nodeId === PINIA_ROOT_ID ? pinia : pinia._s.get(payload.nodeId);
          if (!inspectedStore) {
            return;
          }
          if (inspectedStore) {
            payload.state = formatStoreForInspectorState(inspectedStore);
          }
        }
      });
      api.on.editInspectorState((payload, ctx) => {
        if (payload.app === app && payload.inspectorId === INSPECTOR_ID) {
          const inspectedStore = payload.nodeId === PINIA_ROOT_ID ? pinia : pinia._s.get(payload.nodeId);
          if (!inspectedStore) {
            return toastMessage(`store "${payload.nodeId}" not found`, "error");
          }
          const { path } = payload;
          if (!isPinia(inspectedStore)) {
            if (path.length !== 1 || !inspectedStore._customProperties.has(path[0]) || path[0] in inspectedStore.$state) {
              path.unshift("$state");
            }
          } else {
            path.unshift("state");
          }
          isTimelineActive = false;
          payload.set(inspectedStore, path, payload.state.value);
          isTimelineActive = true;
        }
      });
      api.on.editComponentState((payload) => {
        if (payload.type.startsWith("🍍")) {
          const storeId = payload.type.replace(/^🍍\s*/, "");
          const store = pinia._s.get(storeId);
          if (!store) {
            return toastMessage(`store "${storeId}" not found`, "error");
          }
          const { path } = payload;
          if (path[0] !== "state") {
            return toastMessage(`Invalid path for store "${storeId}":
${path}
Only state can be modified.`);
          }
          path[0] = "$state";
          isTimelineActive = false;
          payload.set(store, path, payload.state.value);
          isTimelineActive = true;
        }
      });
    });
  }
  function addStoreToDevtools(app, store) {
    if (!componentStateTypes.includes(getStoreType(store.$id))) {
      componentStateTypes.push(getStoreType(store.$id));
    }
    setupDevtoolsPlugin({
      id: "dev.esm.pinia",
      label: "Pinia 🍍",
      logo: "https://pinia.vuejs.org/logo.svg",
      packageName: "pinia",
      homepage: "https://pinia.vuejs.org",
      componentStateTypes,
      app,
      settings: {
        logStoreChanges: {
          label: "Notify about new/deleted stores",
          type: "boolean",
          defaultValue: true
        }
        // useEmojis: {
        //   label: 'Use emojis in messages ⚡️',
        //   type: 'boolean',
        //   defaultValue: true,
        // },
      }
    }, (api) => {
      const now2 = typeof api.now === "function" ? api.now.bind(api) : Date.now;
      store.$onAction(({ after, onError, name, args }) => {
        const groupId = runningActionId++;
        api.addTimelineEvent({
          layerId: MUTATIONS_LAYER_ID,
          event: {
            time: now2(),
            title: "🛫 " + name,
            subtitle: "start",
            data: {
              store: formatDisplay(store.$id),
              action: formatDisplay(name),
              args
            },
            groupId
          }
        });
        after((result) => {
          activeAction = void 0;
          api.addTimelineEvent({
            layerId: MUTATIONS_LAYER_ID,
            event: {
              time: now2(),
              title: "🛬 " + name,
              subtitle: "end",
              data: {
                store: formatDisplay(store.$id),
                action: formatDisplay(name),
                args,
                result
              },
              groupId
            }
          });
        });
        onError((error) => {
          activeAction = void 0;
          api.addTimelineEvent({
            layerId: MUTATIONS_LAYER_ID,
            event: {
              time: now2(),
              logType: "error",
              title: "💥 " + name,
              subtitle: "end",
              data: {
                store: formatDisplay(store.$id),
                action: formatDisplay(name),
                args,
                error
              },
              groupId
            }
          });
        });
      }, true);
      store._customProperties.forEach((name) => {
        vue.watch(() => vue.unref(store[name]), (newValue, oldValue) => {
          api.notifyComponentUpdate();
          api.sendInspectorState(INSPECTOR_ID);
          if (isTimelineActive) {
            api.addTimelineEvent({
              layerId: MUTATIONS_LAYER_ID,
              event: {
                time: now2(),
                title: "Change",
                subtitle: name,
                data: {
                  newValue,
                  oldValue
                },
                groupId: activeAction
              }
            });
          }
        }, { deep: true });
      });
      store.$subscribe(({ events, type }, state) => {
        api.notifyComponentUpdate();
        api.sendInspectorState(INSPECTOR_ID);
        if (!isTimelineActive)
          return;
        const eventData = {
          time: now2(),
          title: formatMutationType(type),
          data: assign$1({ store: formatDisplay(store.$id) }, formatEventData(events)),
          groupId: activeAction
        };
        if (type === MutationType.patchFunction) {
          eventData.subtitle = "⤵️";
        } else if (type === MutationType.patchObject) {
          eventData.subtitle = "🧩";
        } else if (events && !Array.isArray(events)) {
          eventData.subtitle = events.type;
        }
        if (events) {
          eventData.data["rawEvent(s)"] = {
            _custom: {
              display: "DebuggerEvent",
              type: "object",
              tooltip: "raw DebuggerEvent[]",
              value: events
            }
          };
        }
        api.addTimelineEvent({
          layerId: MUTATIONS_LAYER_ID,
          event: eventData
        });
      }, { detached: true, flush: "sync" });
      const hotUpdate = store._hotUpdate;
      store._hotUpdate = vue.markRaw((newStore) => {
        hotUpdate(newStore);
        api.addTimelineEvent({
          layerId: MUTATIONS_LAYER_ID,
          event: {
            time: now2(),
            title: "🔥 " + store.$id,
            subtitle: "HMR update",
            data: {
              store: formatDisplay(store.$id),
              info: formatDisplay(`HMR update`)
            }
          }
        });
        api.notifyComponentUpdate();
        api.sendInspectorTree(INSPECTOR_ID);
        api.sendInspectorState(INSPECTOR_ID);
      });
      const { $dispose } = store;
      store.$dispose = () => {
        $dispose();
        api.notifyComponentUpdate();
        api.sendInspectorTree(INSPECTOR_ID);
        api.sendInspectorState(INSPECTOR_ID);
        api.getSettings().logStoreChanges && toastMessage(`Disposed "${store.$id}" store 🗑`);
      };
      api.notifyComponentUpdate();
      api.sendInspectorTree(INSPECTOR_ID);
      api.sendInspectorState(INSPECTOR_ID);
      api.getSettings().logStoreChanges && toastMessage(`"${store.$id}" store installed 🆕`);
    });
  }
  let runningActionId = 0;
  let activeAction;
  function patchActionForGrouping(store, actionNames, wrapWithProxy) {
    const actions = actionNames.reduce((storeActions, actionName) => {
      storeActions[actionName] = vue.toRaw(store)[actionName];
      return storeActions;
    }, {});
    for (const actionName in actions) {
      store[actionName] = function() {
        const _actionId = runningActionId;
        const trackedStore = wrapWithProxy ? new Proxy(store, {
          get(...args) {
            activeAction = _actionId;
            return Reflect.get(...args);
          },
          set(...args) {
            activeAction = _actionId;
            return Reflect.set(...args);
          }
        }) : store;
        activeAction = _actionId;
        const retValue = actions[actionName].apply(trackedStore, arguments);
        activeAction = void 0;
        return retValue;
      };
    }
  }
  function devtoolsPlugin({ app, store, options }) {
    if (store.$id.startsWith("__hot:")) {
      return;
    }
    store._isOptionsAPI = !!options.state;
    patchActionForGrouping(store, Object.keys(options.actions), store._isOptionsAPI);
    const originalHotUpdate = store._hotUpdate;
    vue.toRaw(store)._hotUpdate = function(newStore) {
      originalHotUpdate.apply(this, arguments);
      patchActionForGrouping(store, Object.keys(newStore._hmrPayload.actions), !!store._isOptionsAPI);
    };
    addStoreToDevtools(
      app,
      // FIXME: is there a way to allow the assignment from Store<Id, S, G, A> to StoreGeneric?
      store
    );
  }
  function createPinia() {
    const scope = vue.effectScope(true);
    const state = scope.run(() => vue.ref({}));
    let _p = [];
    let toBeInstalled = [];
    const pinia = vue.markRaw({
      install(app) {
        setActivePinia(pinia);
        {
          pinia._a = app;
          app.provide(piniaSymbol, pinia);
          app.config.globalProperties.$pinia = pinia;
          if (USE_DEVTOOLS) {
            registerPiniaDevtools(app, pinia);
          }
          toBeInstalled.forEach((plugin) => _p.push(plugin));
          toBeInstalled = [];
        }
      },
      use(plugin) {
        if (!this._a && !isVue2) {
          toBeInstalled.push(plugin);
        } else {
          _p.push(plugin);
        }
        return this;
      },
      _p,
      // it's actually undefined here
      // @ts-expect-error
      _a: null,
      _e: scope,
      _s: /* @__PURE__ */ new Map(),
      state
    });
    if (USE_DEVTOOLS && typeof Proxy !== "undefined") {
      pinia.use(devtoolsPlugin);
    }
    return pinia;
  }
  function patchObject(newState, oldState) {
    for (const key in oldState) {
      const subPatch = oldState[key];
      if (!(key in newState)) {
        continue;
      }
      const targetValue = newState[key];
      if (isPlainObject$1(targetValue) && isPlainObject$1(subPatch) && !vue.isRef(subPatch) && !vue.isReactive(subPatch)) {
        newState[key] = patchObject(targetValue, subPatch);
      } else {
        {
          newState[key] = subPatch;
        }
      }
    }
    return newState;
  }
  const noop$1 = () => {
  };
  function addSubscription(subscriptions, callback, detached, onCleanup = noop$1) {
    subscriptions.push(callback);
    const removeSubscription = () => {
      const idx = subscriptions.indexOf(callback);
      if (idx > -1) {
        subscriptions.splice(idx, 1);
        onCleanup();
      }
    };
    if (!detached && vue.getCurrentScope()) {
      vue.onScopeDispose(removeSubscription);
    }
    return removeSubscription;
  }
  function triggerSubscriptions(subscriptions, ...args) {
    subscriptions.slice().forEach((callback) => {
      callback(...args);
    });
  }
  const fallbackRunWithContext = (fn) => fn();
  function mergeReactiveObjects(target, patchToApply) {
    if (target instanceof Map && patchToApply instanceof Map) {
      patchToApply.forEach((value, key) => target.set(key, value));
    }
    if (target instanceof Set && patchToApply instanceof Set) {
      patchToApply.forEach(target.add, target);
    }
    for (const key in patchToApply) {
      if (!patchToApply.hasOwnProperty(key))
        continue;
      const subPatch = patchToApply[key];
      const targetValue = target[key];
      if (isPlainObject$1(targetValue) && isPlainObject$1(subPatch) && target.hasOwnProperty(key) && !vue.isRef(subPatch) && !vue.isReactive(subPatch)) {
        target[key] = mergeReactiveObjects(targetValue, subPatch);
      } else {
        target[key] = subPatch;
      }
    }
    return target;
  }
  const skipHydrateSymbol = Symbol("pinia:skipHydration");
  function shouldHydrate(obj) {
    return !isPlainObject$1(obj) || !obj.hasOwnProperty(skipHydrateSymbol);
  }
  const { assign: assign$2 } = Object;
  function isComputed(o) {
    return !!(vue.isRef(o) && o.effect);
  }
  function createOptionsStore(id, options, pinia, hot) {
    const { state, actions, getters } = options;
    const initialState2 = pinia.state.value[id];
    let store;
    function setup() {
      if (!initialState2 && !hot) {
        {
          pinia.state.value[id] = state ? state() : {};
        }
      }
      const localState = hot ? (
        // use ref() to unwrap refs inside state TODO: check if this is still necessary
        vue.toRefs(vue.ref(state ? state() : {}).value)
      ) : vue.toRefs(pinia.state.value[id]);
      return assign$2(localState, actions, Object.keys(getters || {}).reduce((computedGetters, name) => {
        if (name in localState) {
          console.warn(`[🍍]: A getter cannot have the same name as another state property. Rename one of them. Found with "${name}" in store "${id}".`);
        }
        computedGetters[name] = vue.markRaw(vue.computed(() => {
          setActivePinia(pinia);
          const store2 = pinia._s.get(id);
          return getters[name].call(store2, store2);
        }));
        return computedGetters;
      }, {}));
    }
    store = createSetupStore(id, setup, options, pinia, hot, true);
    return store;
  }
  function createSetupStore($id, setup, options = {}, pinia, hot, isOptionsStore) {
    let scope;
    const optionsForPlugin = assign$2({ actions: {} }, options);
    if (!pinia._e.active) {
      throw new Error("Pinia destroyed");
    }
    const $subscribeOptions = {
      deep: true
      // flush: 'post',
    };
    {
      $subscribeOptions.onTrigger = (event) => {
        if (isListening) {
          debuggerEvents = event;
        } else if (isListening == false && !store._hotUpdating) {
          if (Array.isArray(debuggerEvents)) {
            debuggerEvents.push(event);
          } else {
            console.error("🍍 debuggerEvents should be an array. This is most likely an internal Pinia bug.");
          }
        }
      };
    }
    let isListening;
    let isSyncListening;
    let subscriptions = [];
    let actionSubscriptions = [];
    let debuggerEvents;
    const initialState2 = pinia.state.value[$id];
    if (!isOptionsStore && !initialState2 && !hot) {
      {
        pinia.state.value[$id] = {};
      }
    }
    const hotState = vue.ref({});
    let activeListener;
    function $patch(partialStateOrMutator) {
      let subscriptionMutation;
      isListening = isSyncListening = false;
      {
        debuggerEvents = [];
      }
      if (typeof partialStateOrMutator === "function") {
        partialStateOrMutator(pinia.state.value[$id]);
        subscriptionMutation = {
          type: MutationType.patchFunction,
          storeId: $id,
          events: debuggerEvents
        };
      } else {
        mergeReactiveObjects(pinia.state.value[$id], partialStateOrMutator);
        subscriptionMutation = {
          type: MutationType.patchObject,
          payload: partialStateOrMutator,
          storeId: $id,
          events: debuggerEvents
        };
      }
      const myListenerId = activeListener = Symbol();
      vue.nextTick().then(() => {
        if (activeListener === myListenerId) {
          isListening = true;
        }
      });
      isSyncListening = true;
      triggerSubscriptions(subscriptions, subscriptionMutation, pinia.state.value[$id]);
    }
    const $reset = isOptionsStore ? function $reset2() {
      const { state } = options;
      const newState = state ? state() : {};
      this.$patch(($state) => {
        assign$2($state, newState);
      });
    } : (
      /* istanbul ignore next */
      () => {
        throw new Error(`🍍: Store "${$id}" is built using the setup syntax and does not implement $reset().`);
      }
    );
    function $dispose() {
      scope.stop();
      subscriptions = [];
      actionSubscriptions = [];
      pinia._s.delete($id);
    }
    function wrapAction(name, action) {
      return function() {
        setActivePinia(pinia);
        const args = Array.from(arguments);
        const afterCallbackList = [];
        const onErrorCallbackList = [];
        function after(callback) {
          afterCallbackList.push(callback);
        }
        function onError(callback) {
          onErrorCallbackList.push(callback);
        }
        triggerSubscriptions(actionSubscriptions, {
          args,
          name,
          store,
          after,
          onError
        });
        let ret;
        try {
          ret = action.apply(this && this.$id === $id ? this : store, args);
        } catch (error) {
          triggerSubscriptions(onErrorCallbackList, error);
          throw error;
        }
        if (ret instanceof Promise) {
          return ret.then((value) => {
            triggerSubscriptions(afterCallbackList, value);
            return value;
          }).catch((error) => {
            triggerSubscriptions(onErrorCallbackList, error);
            return Promise.reject(error);
          });
        }
        triggerSubscriptions(afterCallbackList, ret);
        return ret;
      };
    }
    const _hmrPayload = /* @__PURE__ */ vue.markRaw({
      actions: {},
      getters: {},
      state: [],
      hotState
    });
    const partialStore = {
      _p: pinia,
      // _s: scope,
      $id,
      $onAction: addSubscription.bind(null, actionSubscriptions),
      $patch,
      $reset,
      $subscribe(callback, options2 = {}) {
        const removeSubscription = addSubscription(subscriptions, callback, options2.detached, () => stopWatcher());
        const stopWatcher = scope.run(() => vue.watch(() => pinia.state.value[$id], (state) => {
          if (options2.flush === "sync" ? isSyncListening : isListening) {
            callback({
              storeId: $id,
              type: MutationType.direct,
              events: debuggerEvents
            }, state);
          }
        }, assign$2({}, $subscribeOptions, options2)));
        return removeSubscription;
      },
      $dispose
    };
    const store = vue.reactive(assign$2(
      {
        _hmrPayload,
        _customProperties: vue.markRaw(/* @__PURE__ */ new Set())
        // devtools custom properties
      },
      partialStore
      // must be added later
      // setupStore
    ));
    pinia._s.set($id, store);
    const runWithContext = pinia._a && pinia._a.runWithContext || fallbackRunWithContext;
    const setupStore = runWithContext(() => pinia._e.run(() => (scope = vue.effectScope()).run(setup)));
    for (const key in setupStore) {
      const prop = setupStore[key];
      if (vue.isRef(prop) && !isComputed(prop) || vue.isReactive(prop)) {
        if (hot) {
          set(hotState.value, key, vue.toRef(setupStore, key));
        } else if (!isOptionsStore) {
          if (initialState2 && shouldHydrate(prop)) {
            if (vue.isRef(prop)) {
              prop.value = initialState2[key];
            } else {
              mergeReactiveObjects(prop, initialState2[key]);
            }
          }
          {
            pinia.state.value[$id][key] = prop;
          }
        }
        {
          _hmrPayload.state.push(key);
        }
      } else if (typeof prop === "function") {
        const actionValue = hot ? prop : wrapAction(key, prop);
        {
          setupStore[key] = actionValue;
        }
        {
          _hmrPayload.actions[key] = prop;
        }
        optionsForPlugin.actions[key] = prop;
      } else {
        if (isComputed(prop)) {
          _hmrPayload.getters[key] = isOptionsStore ? (
            // @ts-expect-error
            options.getters[key]
          ) : prop;
          if (IS_CLIENT) {
            const getters = setupStore._getters || // @ts-expect-error: same
            (setupStore._getters = vue.markRaw([]));
            getters.push(key);
          }
        }
      }
    }
    {
      assign$2(store, setupStore);
      assign$2(vue.toRaw(store), setupStore);
    }
    Object.defineProperty(store, "$state", {
      get: () => hot ? hotState.value : pinia.state.value[$id],
      set: (state) => {
        if (hot) {
          throw new Error("cannot set hotState");
        }
        $patch(($state) => {
          assign$2($state, state);
        });
      }
    });
    {
      store._hotUpdate = vue.markRaw((newStore) => {
        store._hotUpdating = true;
        newStore._hmrPayload.state.forEach((stateKey) => {
          if (stateKey in store.$state) {
            const newStateTarget = newStore.$state[stateKey];
            const oldStateSource = store.$state[stateKey];
            if (typeof newStateTarget === "object" && isPlainObject$1(newStateTarget) && isPlainObject$1(oldStateSource)) {
              patchObject(newStateTarget, oldStateSource);
            } else {
              newStore.$state[stateKey] = oldStateSource;
            }
          }
          set(store, stateKey, vue.toRef(newStore.$state, stateKey));
        });
        Object.keys(store.$state).forEach((stateKey) => {
          if (!(stateKey in newStore.$state)) {
            del(store, stateKey);
          }
        });
        isListening = false;
        isSyncListening = false;
        pinia.state.value[$id] = vue.toRef(newStore._hmrPayload, "hotState");
        isSyncListening = true;
        vue.nextTick().then(() => {
          isListening = true;
        });
        for (const actionName in newStore._hmrPayload.actions) {
          const action = newStore[actionName];
          set(store, actionName, wrapAction(actionName, action));
        }
        for (const getterName in newStore._hmrPayload.getters) {
          const getter = newStore._hmrPayload.getters[getterName];
          const getterValue = isOptionsStore ? (
            // special handling of options api
            vue.computed(() => {
              setActivePinia(pinia);
              return getter.call(store, store);
            })
          ) : getter;
          set(store, getterName, getterValue);
        }
        Object.keys(store._hmrPayload.getters).forEach((key) => {
          if (!(key in newStore._hmrPayload.getters)) {
            del(store, key);
          }
        });
        Object.keys(store._hmrPayload.actions).forEach((key) => {
          if (!(key in newStore._hmrPayload.actions)) {
            del(store, key);
          }
        });
        store._hmrPayload = newStore._hmrPayload;
        store._getters = newStore._getters;
        store._hotUpdating = false;
      });
    }
    if (USE_DEVTOOLS) {
      const nonEnumerable = {
        writable: true,
        configurable: true,
        // avoid warning on devtools trying to display this property
        enumerable: false
      };
      ["_p", "_hmrPayload", "_getters", "_customProperties"].forEach((p) => {
        Object.defineProperty(store, p, assign$2({ value: store[p] }, nonEnumerable));
      });
    }
    pinia._p.forEach((extender) => {
      if (USE_DEVTOOLS) {
        const extensions = scope.run(() => extender({
          store,
          app: pinia._a,
          pinia,
          options: optionsForPlugin
        }));
        Object.keys(extensions || {}).forEach((key) => store._customProperties.add(key));
        assign$2(store, extensions);
      } else {
        assign$2(store, scope.run(() => extender({
          store,
          app: pinia._a,
          pinia,
          options: optionsForPlugin
        })));
      }
    });
    if (store.$state && typeof store.$state === "object" && typeof store.$state.constructor === "function" && !store.$state.constructor.toString().includes("[native code]")) {
      console.warn(`[🍍]: The "state" must be a plain object. It cannot be
	state: () => new MyClass()
Found in store "${store.$id}".`);
    }
    if (initialState2 && isOptionsStore && options.hydrate) {
      options.hydrate(store.$state, initialState2);
    }
    isListening = true;
    isSyncListening = true;
    return store;
  }
  function defineStore(idOrOptions, setup, setupOptions) {
    let id;
    let options;
    const isSetupStore = typeof setup === "function";
    if (typeof idOrOptions === "string") {
      id = idOrOptions;
      options = isSetupStore ? setupOptions : setup;
    } else {
      options = idOrOptions;
      id = idOrOptions.id;
      if (typeof id !== "string") {
        throw new Error(`[🍍]: "defineStore()" must be passed a store id as its first argument.`);
      }
    }
    function useStore2(pinia, hot) {
      const hasContext = vue.hasInjectionContext();
      pinia = // in test mode, ignore the argument provided as we can always retrieve a
      // pinia instance with getActivePinia()
      pinia || (hasContext ? vue.inject(piniaSymbol, null) : null);
      if (pinia)
        setActivePinia(pinia);
      if (!activePinia) {
        throw new Error(`[🍍]: "getActivePinia()" was called but there was no active Pinia. Are you trying to use a store before calling "app.use(pinia)"?
See https://pinia.vuejs.org/core-concepts/outside-component-usage.html for help.
This will fail in production.`);
      }
      pinia = activePinia;
      if (!pinia._s.has(id)) {
        if (isSetupStore) {
          createSetupStore(id, setup, options, pinia);
        } else {
          createOptionsStore(id, options, pinia);
        }
        {
          useStore2._pinia = pinia;
        }
      }
      const store = pinia._s.get(id);
      if (hot) {
        const hotId = "__hot:" + id;
        const newStore = isSetupStore ? createSetupStore(hotId, setup, options, pinia, true) : createOptionsStore(hotId, assign$2({}, options), pinia, true);
        hot._hotUpdate(newStore);
        delete pinia.state.value[hotId];
        pinia._s.delete(hotId);
      }
      if (IS_CLIENT) {
        const currentInstance = vue.getCurrentInstance();
        if (currentInstance && currentInstance.proxy && // avoid adding stores that are just built for hot module replacement
        !hot) {
          const vm = currentInstance.proxy;
          const cache2 = "_pStores" in vm ? vm._pStores : vm._pStores = {};
          cache2[id] = store;
        }
      }
      return store;
    }
    useStore2.$id = id;
    return useStore2;
  }
  function storeToRefs(store) {
    {
      store = vue.toRaw(store);
      const refs = {};
      for (const key in store) {
        const value = store[key];
        if (vue.isRef(value) || vue.isReactive(value)) {
          refs[key] = // ---
          vue.toRef(store, key);
        }
      }
      return refs;
    }
  }
  const AUDIO_EXT_RE = /\.(mp3|wav|aac|m4a|ogg)$/i;
  function resolveAudioPaths(playAudioField, currentVoice) {
    if (!playAudioField)
      return [];
    const rawItems = Array.isArray(playAudioField) ? playAudioField : [playAudioField];
    const tokens = [];
    for (const item of rawItems) {
      if (!item)
        continue;
      const s = String(item).trim();
      if (!s)
        continue;
      const parts = s.split(/[;,|\/]/).map((p) => p.trim()).filter(Boolean);
      for (const part of parts) {
        let filename = part;
        if (!isNaN(Number(filename))) {
          filename = `n${filename}.mp3`;
        } else if (!AUDIO_EXT_RE.test(filename)) {
          filename = `${filename}.mp3`;
        }
        tokens.push(filename);
      }
    }
    const uniqueFilenames = Array.from(new Set(tokens));
    return uniqueFilenames.map((name) => `/static/audio/${currentVoice}/${name}`);
  }
  const GAME_STATE_KEY_PREFIX = "funtime_game_state_manual_";
  const useP_7_store_3Store = defineStore("p_7_s_3_game", {
    state: () => ({
      gameID: null,
      inputCount: 0,
      rallyCount: 0,
      gameStatus: "I",
      // Initial
      score12: 0,
      score34: 0,
      pos1: 0,
      pos2: 0,
      pos3: 0,
      pos4: 0,
      serverPositionIndex: 0,
      serveCount: 0,
      team1Name: "Team One",
      team2Name: "Team Two",
      playersById: {},
      // Starts empty
      playerIdByPositionIndex: {},
      // Starts empty
      team1BatteryLevel: 100,
      team2BatteryLevel: 100,
      audioSequence: [],
      currentVoice: "USM1",
      voiceOptions: [
        { value: "USM1", label: "English Male" },
        { value: "USF1", label: "English Female" },
        { value: "SPM1", label: "Hombre Español" },
        { value: "SPF1", label: "Mujer Espanol" }
      ]
    }),
    actions: {
      // 【修改】保存逻辑现在与当前用户绑定
      saveStateToStorage() {
        const userStore2 = useUserStore();
        const userId = userStore2.userId;
        if (!userId) {
          formatAppLog("warn", "at U4_stores/Y_7.ts:91", "[GameStore] No user logged in, skipping save state.");
          return;
        }
        const userSpecificKey = `${GAME_STATE_KEY_PREFIX}${userId}`;
        try {
          const stateToSave = { ...this.$state, audioSequence: [] };
          uni.setStorageSync(userSpecificKey, JSON.stringify(stateToSave));
          formatAppLog("log", "at U4_stores/Y_7.ts:98", `[GameStore] Game state for user ${userId} saved.`);
        } catch (error) {
          formatAppLog("error", "at U4_stores/Y_7.ts:100", `[GameStore] Failed to save game state for user ${userId}:`, error);
        }
      },
      // 【修改】加载逻辑现在需要一个 userId 来查找正确的数据
      loadStateFromStorage(userId) {
        if (!userId) {
          formatAppLog("warn", "at U4_stores/Y_7.ts:107", "[GameStore] No userId provided, cannot load state.");
          return;
        }
        const userSpecificKey = `${GAME_STATE_KEY_PREFIX}${userId}`;
        try {
          const savedStateJSON = uni.getStorageSync(userSpecificKey);
          if (savedStateJSON) {
            const savedState = JSON.parse(savedStateJSON);
            this.$patch(savedState);
            formatAppLog("log", "at U4_stores/Y_7.ts:116", `[GameStore] Game state for user ${userId} loaded from local storage.`);
          } else {
            formatAppLog("log", "at U4_stores/Y_7.ts:118", `[GameStore] No saved game state found for user ${userId}.`);
          }
        } catch (error) {
          formatAppLog("error", "at U4_stores/Y_7.ts:121", `[GameStore] Failed to load or parse game state for user ${userId}:`, error);
        }
      },
      // 【新增】一个用于清空状态和本地存储的 action
      clearGameState(userId) {
        this.$reset();
        if (userId) {
          const userSpecificKey = `${GAME_STATE_KEY_PREFIX}${userId}`;
          uni.removeStorageSync(userSpecificKey);
          formatAppLog("log", "at U4_stores/Y_7.ts:131", `[GameStore] Cleared game state and removed local storage for user ${userId}.`);
        }
      },
      /**
       * [修正] 专门用于处理 StartNew API 响应 DTO 的 Action
       * @param newGameData - 来自 /v2/ROCGame/StartNew 的完整响应 DTO
       */
      initializeNewGame(newGameData) {
        formatAppLog("log", "at U4_stores/Y_7.ts:140", "[GameStore] Initializing new game state from server DTO:", newGameData);
        this.gameID = newGameData.gameID;
        this.score12 = 0;
        this.score34 = 0;
        this.serverPositionIndex = 0;
        this.serveCount = 0;
        this.gameStatus = "P";
        const newPlayersById = {};
        const newPlayerIdByPosIndex = {};
        if (Array.isArray(newGameData.teams)) {
          newGameData.teams.forEach((team) => {
            if (team.teamIndex === 1) {
              this.team1Name = team.teamName || "Team One";
            } else if (team.teamIndex === 2) {
              this.team2Name = team.teamName || "Team Two";
            }
            if (Array.isArray(team.players)) {
              team.players.forEach((player) => {
                newPlayersById[player.playerID] = player;
                newPlayerIdByPosIndex[player.positionIndex] = player.playerID;
              });
            }
          });
        }
        this.playersById = newPlayersById;
        this.playerIdByPositionIndex = newPlayerIdByPosIndex;
        if (Array.isArray(newGameData.pos) && newGameData.pos.length === 4) {
          this.pos1 = newGameData.pos[0];
          this.pos2 = newGameData.pos[1];
          this.pos3 = newGameData.pos[2];
          this.pos4 = newGameData.pos[3];
        }
        if (newGameData.playAudio) {
          const audioFiles = resolveAudioPaths(newGameData.playAudio, this.currentVoice);
          this.appendAudioSequence(audioFiles);
        }
        this.saveStateToStorage();
      },
      setCurrentVoice(voice) {
        this.currentVoice = voice;
        this.saveStateToStorage();
      },
      updateGameState(gameUpdateData) {
        formatAppLog("log", "at U4_stores/Y_7.ts:195", "[GameStore] Updating state from server response:", gameUpdateData);
        const assignIf = (k) => {
          if (Object.prototype.hasOwnProperty.call(gameUpdateData, k) && gameUpdateData[k] !== void 0) {
            this[k] = gameUpdateData[k];
          }
        };
        assignIf("gameID");
        assignIf("inputCount");
        assignIf("rallyCount");
        assignIf("gameStatus");
        assignIf("score12");
        assignIf("score34");
        assignIf("pos1");
        assignIf("pos2");
        assignIf("pos3");
        assignIf("pos4");
        assignIf("serverPositionIndex");
        assignIf("serveCount");
        assignIf("currentVoice");
        this.saveStateToStorage();
      },
      appendAudioSequence(paths) {
        if (!Array.isArray(paths) || paths.length === 0)
          return;
        this.audioSequence = [...this.audioSequence || [], ...paths];
      },
      clearAudioSequence() {
        this.audioSequence = [];
      },
      mergeLocalState(partial) {
        Object.assign(this, partial);
      }
    }
  });
  const NEW_USER_AUTH_STORAGE_KEY$1 = "funtime_user_auth_manual";
  const OLD_USER_AUTH_STORAGE_KEY$1 = "auth";
  const useUserStore = defineStore("userStore", {
    state: () => ({
      authToken: "",
      userId: "",
      userName: "",
      userRoles: [],
      expirationTime: null,
      refreshToken: "",
      firstName: "",
      lastName: "",
      displayAs: "",
      lastFastLoginStatus: null,
      lastFastLoginMessage: null,
      appleIdResponse: { authToken: "", userId: "", userName: "", userRoles: [], expirationTime: null, refreshToken: "" },
      facebookLoginResponse: { authToken: "", userId: "", userName: "", userRoles: [], expirationTime: null, refreshToken: "" }
    }),
    getters: {
      isLoggedIn(state) {
        const hasCredentials = !!state.authToken && !!state.userId;
        if (!hasCredentials)
          return false;
        if (state.expirationTime) {
          return (/* @__PURE__ */ new Date()).getTime() <= state.expirationTime;
        }
        return true;
      }
    },
    actions: {
      /** 把用户会话保存到本地（双写：主键 & 兼容键） */
      saveUserToStorage() {
        const sessionData = {
          userId: this.userId,
          funTimeID: this.userId,
          // 兼容 apiClient 读取 funTimeID
          authToken: this.authToken,
          refreshToken: this.refreshToken,
          expirationTime: this.expirationTime,
          fName: this.firstName,
          lName: this.lastName,
          displayAs: this.displayAs || this.userName,
          userName: this.userName,
          // 最近一次 FastLogin 原文（按你的日志字段名保存）
          status: this.lastFastLoginStatus,
          message: this.lastFastLoginMessage
        };
        try {
          uni.setStorageSync(NEW_USER_AUTH_STORAGE_KEY$1, JSON.stringify(sessionData));
          uni.setStorageSync(OLD_USER_AUTH_STORAGE_KEY$1, JSON.stringify(sessionData));
          formatAppLog("log", "at U4_stores/Y_1.ts:93", "[UserStore] User session saved to local storage (both keys).");
        } catch (error) {
          formatAppLog("error", "at U4_stores/Y_1.ts:95", "[UserStore] Failed to save user session:", error);
        }
      },
      /** 从本地加载用户会话（双键读取，先主后辅） */
      loadUserFromStorage() {
        const tryParse = (raw) => {
          if (!raw)
            return void 0;
          if (typeof raw === "string") {
            try {
              return JSON.parse(raw);
            } catch {
              return void 0;
            }
          }
          return raw;
        };
        try {
          const rawMain = uni.getStorageSync(NEW_USER_AUTH_STORAGE_KEY$1);
          const rawCompat = uni.getStorageSync(OLD_USER_AUTH_STORAGE_KEY$1);
          const data = tryParse(rawMain) || tryParse(rawCompat);
          if (data) {
            if (data.expirationTime && (/* @__PURE__ */ new Date()).getTime() > data.expirationTime) {
              formatAppLog("log", "at U4_stores/Y_1.ts:117", "[UserStore] Saved session has expired. Clearing storage.");
              uni.removeStorageSync(NEW_USER_AUTH_STORAGE_KEY$1);
              if (rawCompat)
                uni.removeStorageSync(OLD_USER_AUTH_STORAGE_KEY$1);
              return;
            }
            const displayName = typeof data.userName === "string" && data.userName.trim() || [data.fName, data.lName].filter(Boolean).join(" ").trim() || "";
            this.setLoggedInUser({
              authToken: data.authToken || "",
              refreshToken: data.refreshToken || "",
              expirationTime: data.expirationTime ?? null,
              userId: String(data.userId ?? data.userID ?? data.funTimeID ?? "").trim(),
              userName: displayName,
              firstName: data.fName || "",
              lastName: data.lName || "",
              displayAs: data.displayAs || displayName,
              lastFastLoginStatus: typeof data.status === "number" ? data.status : typeof data.lastFastLoginStatus === "number" ? data.lastFastLoginStatus : null,
              lastFastLoginMessage: data.message ?? data.lastFastLoginMessage ?? null
            });
            formatAppLog("log", "at U4_stores/Y_1.ts:145", "[UserStore] User session loaded from local storage.");
          } else {
            formatAppLog("log", "at U4_stores/Y_1.ts:147", "[UserStore] No saved user session found.");
          }
        } catch (error) {
          formatAppLog("error", "at U4_stores/Y_1.ts:150", "[UserStore] Failed to load or parse user session:", error);
        }
      },
      /**
           * 登录成功：更新状态 + 立刻持久化（双写）
           */
      setLoggedInUser(userData) {
        const processedUserData = { ...userData };
        if (processedUserData.userId != null) {
          processedUserData.userId = String(processedUserData.userId).trim();
        }
        formatAppLog("log", "at U4_stores/Y_1.ts:163", "[Store Action] setLoggedInUser 被调用", processedUserData);
        this.$patch(processedUserData);
        this.saveUserToStorage();
        if (processedUserData.userId) {
          const gameStore = useP_7_store_3Store();
          gameStore.loadStateFromStorage(processedUserData.userId);
        }
      },
      /**
           * 登出：清空状态 + 移除两份本地会话
           */
      logoutUser() {
        formatAppLog("log", "at U4_stores/Y_1.ts:179", "[Store Action] logoutUser 被调用，清空会话...");
        const userIdToClear = this.userId;
        this.$reset();
        uni.removeStorageSync(NEW_USER_AUTH_STORAGE_KEY$1);
        uni.removeStorageSync(OLD_USER_AUTH_STORAGE_KEY$1);
        formatAppLog("log", "at U4_stores/Y_1.ts:185", "[UserStore] User session removed from local storage (both keys).");
        if (userIdToClear) {
          const gameStore = useP_7_store_3Store();
          gameStore.clearGameState(userIdToClear);
        }
        formatAppLog("log", "at U4_stores/Y_1.ts:191", "[Store Action] 用户会话已清空。");
      }
    }
  });
  var _a;
  const isClient = typeof window !== "undefined";
  const isFunction = (val) => typeof val === "function";
  const isString$1 = (val) => typeof val === "string";
  const noop = () => {
  };
  isClient && ((_a = window == null ? void 0 : window.navigator) == null ? void 0 : _a.userAgent) && /iP(ad|hone|od)/.test(window.navigator.userAgent);
  function resolveUnref(r) {
    return typeof r === "function" ? r() : vue.unref(r);
  }
  function createFilterWrapper(filter, fn) {
    function wrapper2(...args) {
      return new Promise((resolve, reject) => {
        Promise.resolve(filter(() => fn.apply(this, args), { fn, thisArg: this, args })).then(resolve).catch(reject);
      });
    }
    return wrapper2;
  }
  const bypassFilter = (invoke) => {
    return invoke();
  };
  function pausableFilter(extendFilter = bypassFilter) {
    const isActive = vue.ref(true);
    function pause() {
      isActive.value = false;
    }
    function resume() {
      isActive.value = true;
    }
    const eventFilter = (...args) => {
      if (isActive.value)
        extendFilter(...args);
    };
    return { isActive: vue.readonly(isActive), pause, resume, eventFilter };
  }
  function identity(arg) {
    return arg;
  }
  function tryOnScopeDispose(fn) {
    if (vue.getCurrentScope()) {
      vue.onScopeDispose(fn);
      return true;
    }
    return false;
  }
  var __getOwnPropSymbols$6 = Object.getOwnPropertySymbols;
  var __hasOwnProp$6 = Object.prototype.hasOwnProperty;
  var __propIsEnum$6 = Object.prototype.propertyIsEnumerable;
  var __objRest$5 = (source, exclude) => {
    var target = {};
    for (var prop in source)
      if (__hasOwnProp$6.call(source, prop) && exclude.indexOf(prop) < 0)
        target[prop] = source[prop];
    if (source != null && __getOwnPropSymbols$6)
      for (var prop of __getOwnPropSymbols$6(source)) {
        if (exclude.indexOf(prop) < 0 && __propIsEnum$6.call(source, prop))
          target[prop] = source[prop];
      }
    return target;
  };
  function watchWithFilter(source, cb, options = {}) {
    const _a2 = options, {
      eventFilter = bypassFilter
    } = _a2, watchOptions = __objRest$5(_a2, [
      "eventFilter"
    ]);
    return vue.watch(source, createFilterWrapper(eventFilter, cb), watchOptions);
  }
  var __defProp$2 = Object.defineProperty;
  var __defProps$2 = Object.defineProperties;
  var __getOwnPropDescs$2 = Object.getOwnPropertyDescriptors;
  var __getOwnPropSymbols$2 = Object.getOwnPropertySymbols;
  var __hasOwnProp$2 = Object.prototype.hasOwnProperty;
  var __propIsEnum$2 = Object.prototype.propertyIsEnumerable;
  var __defNormalProp$2 = (obj, key, value) => key in obj ? __defProp$2(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __spreadValues$2 = (a, b) => {
    for (var prop in b || (b = {}))
      if (__hasOwnProp$2.call(b, prop))
        __defNormalProp$2(a, prop, b[prop]);
    if (__getOwnPropSymbols$2)
      for (var prop of __getOwnPropSymbols$2(b)) {
        if (__propIsEnum$2.call(b, prop))
          __defNormalProp$2(a, prop, b[prop]);
      }
    return a;
  };
  var __spreadProps$2 = (a, b) => __defProps$2(a, __getOwnPropDescs$2(b));
  var __objRest$1 = (source, exclude) => {
    var target = {};
    for (var prop in source)
      if (__hasOwnProp$2.call(source, prop) && exclude.indexOf(prop) < 0)
        target[prop] = source[prop];
    if (source != null && __getOwnPropSymbols$2)
      for (var prop of __getOwnPropSymbols$2(source)) {
        if (exclude.indexOf(prop) < 0 && __propIsEnum$2.call(source, prop))
          target[prop] = source[prop];
      }
    return target;
  };
  function watchPausable(source, cb, options = {}) {
    const _a2 = options, {
      eventFilter: filter
    } = _a2, watchOptions = __objRest$1(_a2, [
      "eventFilter"
    ]);
    const { eventFilter, pause, resume, isActive } = pausableFilter(filter);
    const stop = watchWithFilter(source, cb, __spreadProps$2(__spreadValues$2({}, watchOptions), {
      eventFilter
    }));
    return { stop, pause, resume, isActive };
  }
  function unrefElement(elRef) {
    var _a2;
    const plain = resolveUnref(elRef);
    return (_a2 = plain == null ? void 0 : plain.$el) != null ? _a2 : plain;
  }
  const defaultWindow = isClient ? window : void 0;
  function useEventListener(...args) {
    let target;
    let events;
    let listeners;
    let options;
    if (isString$1(args[0]) || Array.isArray(args[0])) {
      [events, listeners, options] = args;
      target = defaultWindow;
    } else {
      [target, events, listeners, options] = args;
    }
    if (!target)
      return noop;
    if (!Array.isArray(events))
      events = [events];
    if (!Array.isArray(listeners))
      listeners = [listeners];
    const cleanups = [];
    const cleanup = () => {
      cleanups.forEach((fn) => fn());
      cleanups.length = 0;
    };
    const register = (el, event, listener, options2) => {
      el.addEventListener(event, listener, options2);
      return () => el.removeEventListener(event, listener, options2);
    };
    const stopWatch = vue.watch(() => [unrefElement(target), resolveUnref(options)], ([el, options2]) => {
      cleanup();
      if (!el)
        return;
      cleanups.push(...events.flatMap((event) => {
        return listeners.map((listener) => register(el, event, listener, options2));
      }));
    }, { immediate: true, flush: "post" });
    const stop = () => {
      stopWatch();
      cleanup();
    };
    tryOnScopeDispose(stop);
    return stop;
  }
  const _global = typeof globalThis !== "undefined" ? globalThis : typeof window !== "undefined" ? window : typeof global !== "undefined" ? global : typeof self !== "undefined" ? self : {};
  const globalKey = "__vueuse_ssr_handlers__";
  _global[globalKey] = _global[globalKey] || {};
  const handlers = _global[globalKey];
  function getSSRHandler(key, fallback) {
    return handlers[key] || fallback;
  }
  function guessSerializerType(rawInit) {
    return rawInit == null ? "any" : rawInit instanceof Set ? "set" : rawInit instanceof Map ? "map" : rawInit instanceof Date ? "date" : typeof rawInit === "boolean" ? "boolean" : typeof rawInit === "string" ? "string" : typeof rawInit === "object" ? "object" : !Number.isNaN(rawInit) ? "number" : "any";
  }
  var __defProp$k = Object.defineProperty;
  var __getOwnPropSymbols$m = Object.getOwnPropertySymbols;
  var __hasOwnProp$m = Object.prototype.hasOwnProperty;
  var __propIsEnum$m = Object.prototype.propertyIsEnumerable;
  var __defNormalProp$k = (obj, key, value) => key in obj ? __defProp$k(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __spreadValues$k = (a, b) => {
    for (var prop in b || (b = {}))
      if (__hasOwnProp$m.call(b, prop))
        __defNormalProp$k(a, prop, b[prop]);
    if (__getOwnPropSymbols$m)
      for (var prop of __getOwnPropSymbols$m(b)) {
        if (__propIsEnum$m.call(b, prop))
          __defNormalProp$k(a, prop, b[prop]);
      }
    return a;
  };
  const StorageSerializers = {
    boolean: {
      read: (v) => v === "true",
      write: (v) => String(v)
    },
    object: {
      read: (v) => JSON.parse(v),
      write: (v) => JSON.stringify(v)
    },
    number: {
      read: (v) => Number.parseFloat(v),
      write: (v) => String(v)
    },
    any: {
      read: (v) => v,
      write: (v) => String(v)
    },
    string: {
      read: (v) => v,
      write: (v) => String(v)
    },
    map: {
      read: (v) => new Map(JSON.parse(v)),
      write: (v) => JSON.stringify(Array.from(v.entries()))
    },
    set: {
      read: (v) => new Set(JSON.parse(v)),
      write: (v) => JSON.stringify(Array.from(v))
    },
    date: {
      read: (v) => new Date(v),
      write: (v) => v.toISOString()
    }
  };
  const customStorageEventName = "vueuse-storage";
  function useStorage(key, defaults, storage, options = {}) {
    var _a2;
    const {
      flush = "pre",
      deep = true,
      listenToStorageChanges = true,
      writeDefaults = true,
      mergeDefaults = false,
      shallow,
      window: window2 = defaultWindow,
      eventFilter,
      onError = (e) => {
        formatAppLog("error", "at node_modules/@vueuse/core/index.mjs:1087", e);
      }
    } = options;
    const data = (shallow ? vue.shallowRef : vue.ref)(defaults);
    if (!storage) {
      try {
        storage = getSSRHandler("getDefaultStorage", () => {
          var _a22;
          return (_a22 = defaultWindow) == null ? void 0 : _a22.localStorage;
        })();
      } catch (e) {
        onError(e);
      }
    }
    if (!storage)
      return data;
    const rawInit = resolveUnref(defaults);
    const type = guessSerializerType(rawInit);
    const serializer = (_a2 = options.serializer) != null ? _a2 : StorageSerializers[type];
    const { pause: pauseWatch, resume: resumeWatch } = watchPausable(data, () => write(data.value), { flush, deep, eventFilter });
    if (window2 && listenToStorageChanges) {
      useEventListener(window2, "storage", update);
      useEventListener(window2, customStorageEventName, updateFromCustomEvent);
    }
    update();
    return data;
    function write(v) {
      try {
        if (v == null) {
          storage.removeItem(key);
        } else {
          const serialized = serializer.write(v);
          const oldValue = storage.getItem(key);
          if (oldValue !== serialized) {
            storage.setItem(key, serialized);
            if (window2) {
              window2.dispatchEvent(new CustomEvent(customStorageEventName, {
                detail: {
                  key,
                  oldValue,
                  newValue: serialized,
                  storageArea: storage
                }
              }));
            }
          }
        }
      } catch (e) {
        onError(e);
      }
    }
    function read(event) {
      const rawValue = event ? event.newValue : storage.getItem(key);
      if (rawValue == null) {
        if (writeDefaults && rawInit !== null)
          storage.setItem(key, serializer.write(rawInit));
        return rawInit;
      } else if (!event && mergeDefaults) {
        const value = serializer.read(rawValue);
        if (isFunction(mergeDefaults))
          return mergeDefaults(value, rawInit);
        else if (type === "object" && !Array.isArray(value))
          return __spreadValues$k(__spreadValues$k({}, rawInit), value);
        return value;
      } else if (typeof rawValue !== "string") {
        return rawValue;
      } else {
        return serializer.read(rawValue);
      }
    }
    function updateFromCustomEvent(event) {
      update(event.detail);
    }
    function update(event) {
      if (event && event.storageArea !== storage)
        return;
      if (event && event.key == null) {
        data.value = rawInit;
        return;
      }
      if (event && event.key !== key)
        return;
      pauseWatch();
      try {
        data.value = read(event);
      } catch (e) {
        onError(e);
      } finally {
        if (event)
          vue.nextTick(resumeWatch);
        else
          resumeWatch();
      }
    }
  }
  var SwipeDirection;
  (function(SwipeDirection2) {
    SwipeDirection2["UP"] = "UP";
    SwipeDirection2["RIGHT"] = "RIGHT";
    SwipeDirection2["DOWN"] = "DOWN";
    SwipeDirection2["LEFT"] = "LEFT";
    SwipeDirection2["NONE"] = "NONE";
  })(SwipeDirection || (SwipeDirection = {}));
  var __defProp = Object.defineProperty;
  var __getOwnPropSymbols = Object.getOwnPropertySymbols;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __propIsEnum = Object.prototype.propertyIsEnumerable;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __spreadValues = (a, b) => {
    for (var prop in b || (b = {}))
      if (__hasOwnProp.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    if (__getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(b)) {
        if (__propIsEnum.call(b, prop))
          __defNormalProp(a, prop, b[prop]);
      }
    return a;
  };
  const _TransitionPresets = {
    easeInSine: [0.12, 0, 0.39, 0],
    easeOutSine: [0.61, 1, 0.88, 1],
    easeInOutSine: [0.37, 0, 0.63, 1],
    easeInQuad: [0.11, 0, 0.5, 0],
    easeOutQuad: [0.5, 1, 0.89, 1],
    easeInOutQuad: [0.45, 0, 0.55, 1],
    easeInCubic: [0.32, 0, 0.67, 0],
    easeOutCubic: [0.33, 1, 0.68, 1],
    easeInOutCubic: [0.65, 0, 0.35, 1],
    easeInQuart: [0.5, 0, 0.75, 0],
    easeOutQuart: [0.25, 1, 0.5, 1],
    easeInOutQuart: [0.76, 0, 0.24, 1],
    easeInQuint: [0.64, 0, 0.78, 0],
    easeOutQuint: [0.22, 1, 0.36, 1],
    easeInOutQuint: [0.83, 0, 0.17, 1],
    easeInExpo: [0.7, 0, 0.84, 0],
    easeOutExpo: [0.16, 1, 0.3, 1],
    easeInOutExpo: [0.87, 0, 0.13, 1],
    easeInCirc: [0.55, 0, 1, 0.45],
    easeOutCirc: [0, 0.55, 0.45, 1],
    easeInOutCirc: [0.85, 0, 0.15, 1],
    easeInBack: [0.36, 0, 0.66, -0.56],
    easeOutBack: [0.34, 1.56, 0.64, 1],
    easeInOutBack: [0.68, -0.6, 0.32, 1.6]
  };
  __spreadValues({
    linear: identity
  }, _TransitionPresets);
  function normalizeTeamName(name) {
    if (!name)
      return "";
    const trimmedName = name.trim();
    if (trimmedName && !trimmedName.toLowerCase().includes("team")) {
      const capitalized = trimmedName.charAt(0).toUpperCase() + trimmedName.slice(1);
      return `${capitalized} Team`;
    }
    return trimmedName;
  }
  const useBluetoothStore = defineStore("bluetooth", {
    state: () => ({
      leftDevice: useStorage("roc_left_device_v6", {
        deviceId: null,
        name: null,
        teamName: "Blue Team",
        isConnected: false,
        position: 1,
        colorCode: "#0000FF"
      }),
      rightDevice: useStorage("roc_right_device_v6", {
        deviceId: null,
        name: null,
        teamName: "Red Team",
        isConnected: false,
        position: 2,
        colorCode: "#FF0000"
      }),
      availableTeams: ["Blue Team", "Red Team", "Black Team", "White Team", "Orange Team", "Pink Team"],
      availableColors: [],
      // ★★★ 初始化为空数组 ★★★
      unconnectedDevices: [],
      isScanning: false
    }),
    getters: {
      getDeviceById: (state) => (deviceId) => {
        if (state.leftDevice.deviceId === deviceId)
          return state.leftDevice;
        if (state.rightDevice.deviceId === deviceId)
          return state.rightDevice;
        return null;
      }
    },
    actions: {
      // --- 纯粹的状态变更器 ---
      /**
             * @description 新增：设置设备的颜色代码
             */
      setDeviceColor(position, colorCode) {
        if (position === 1) {
          this.leftDevice.colorCode = colorCode;
        } else {
          this.rightDevice.colorCode = colorCode;
        }
      },
      setScanningState(scanning) {
        this.isScanning = scanning;
      },
      addUnconnectedDevice(device) {
        const isExisting = this.unconnectedDevices.some((d) => d.deviceId === device.deviceId);
        const isConnected = this.leftDevice.deviceId === device.deviceId || this.rightDevice.deviceId === device.deviceId;
        if (!isExisting && !isConnected) {
          this.unconnectedDevices.push(device);
        }
      },
      clearUnconnectedList() {
        this.unconnectedDevices = [];
      },
      setDeviceConnectionStatus(deviceId, isConnected) {
        if (this.leftDevice.deviceId === deviceId)
          this.leftDevice.isConnected = isConnected;
        else if (this.rightDevice.deviceId === deviceId)
          this.rightDevice.isConnected = isConnected;
      },
      assignDeviceToLeftSlot(device) {
        this.leftDevice.deviceId = device.deviceId;
        this.leftDevice.name = device.name || null;
        this.leftDevice.isConnected = true;
        this.unconnectedDevices = this.unconnectedDevices.filter((d) => d.deviceId !== device.deviceId);
      },
      assignDeviceToRightSlot(device) {
        this.rightDevice.deviceId = device.deviceId;
        this.rightDevice.name = device.name || null;
        this.rightDevice.isConnected = true;
        this.unconnectedDevices = this.unconnectedDevices.filter((d) => d.deviceId !== device.deviceId);
      },
      clearLeftSlot() {
        this.leftDevice.deviceId = null;
        this.leftDevice.name = null;
        this.leftDevice.isConnected = false;
      },
      clearRightSlot() {
        this.rightDevice.deviceId = null;
        this.rightDevice.name = null;
        this.rightDevice.isConnected = false;
      },
      // 新增一个 action 用于彻底清除设备槽位信息。
      clearDeviceSlot(deviceId) {
        if (this.leftDevice.deviceId === deviceId) {
          formatAppLog("log", "at U4_stores/Y_3.ts:123", `[BluetoothStore] Clearing left device slot (was ${deviceId}).`);
          this.leftDevice.deviceId = null;
          this.leftDevice.name = null;
          this.leftDevice.isConnected = false;
        } else if (this.rightDevice.deviceId === deviceId) {
          formatAppLog("log", "at U4_stores/Y_3.ts:129", `[BluetoothStore] Clearing right device slot (was ${deviceId}).`);
          this.rightDevice.deviceId = null;
          this.rightDevice.name = null;
          this.rightDevice.isConnected = false;
        }
      },
      selectLeftTeam(teamName) {
        this.leftDevice.teamName = normalizeTeamName(teamName);
      },
      selectRightTeam(teamName) {
        this.rightDevice.teamName = normalizeTeamName(teamName);
      },
      /**
       * ★★★ 新增 Action: 设置可选的颜色列表 ★★★
       */
      setAvailableColors(colors) {
        formatAppLog("log", "at U4_stores/Y_3.ts:142", "[BluetoothStore] Setting available colors:", colors);
        this.availableColors = colors;
      },
      // ★★★ 核心修复: 将自我修正逻辑移入 action ★★★
      selfCorrectState() {
        if (this.leftDevice.teamName === this.rightDevice.teamName) {
          formatAppLog("warn", "at U4_stores/Y_3.ts:150", `[Store Self-Correction] Detected invalid state. Resetting right team name.`);
          const newRightTeamName = this.availableTeams.find((name) => name !== this.leftDevice.teamName) || "Red Team";
          this.rightDevice.teamName = newRightTeamName;
        }
      }
    }
  });
  function useButtonState$9() {
    const props = vue.reactive({
      label: "Let's ROC!"
    });
    const isLoading = vue.ref(false);
    return {
      props,
      isLoading
    };
  }
  function useUserStatus$6() {
    const userStore2 = useUserStore();
    const isLoggedIn = vue.computed(() => userStore2.isLoggedIn);
    return {
      isLoggedIn
    };
  }
  function useButtonControl$b(emit2) {
    const { isLoggedIn } = useUserStatus$6();
    const handleClick = () => {
      if (isLoggedIn.value) {
        appNavigate("P_1_C_1");
      } else {
        emit2("show-login-popup");
      }
    };
    return {
      handleClick
    };
  }
  function useButtonStyle$a() {
    const buttonStyle = vue.computed(() => ({
      position: "absolute",
      left: "40px",
      top: "290px",
      width: "300px",
      height: "46px",
      lineHeight: "46px",
      borderRadius: "10px",
      backgroundColor: "rgba(255,138,0,1)",
      color: "rgba(255,255,255,1)",
      fontSize: "18px",
      textAlign: "center",
      fontFamily: "PingFangSC-regular",
      zIndex: 2
    }));
    return {
      buttonStyle
    };
  }
  const _sfc_main$1e = /* @__PURE__ */ vue.defineComponent({
    __name: "P_1_C_1",
    emits: ["show-login-popup"],
    setup(__props, { expose: __expose, emit: __emit }) {
      __expose();
      const { props, isLoading } = useButtonState$9();
      const { label } = props;
      const emit2 = __emit;
      const { handleClick } = useButtonControl$b(emit2);
      const { buttonStyle } = useButtonStyle$a();
      const __returned__ = { props, isLoading, label, emit: emit2, handleClick, buttonStyle };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  const _export_sfc = (sfc, props) => {
    const target = sfc.__vccOpts || sfc;
    for (const [key, val] of props) {
      target[key] = val;
    }
    return target;
  };
  function _sfc_render$1e(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("button", {
      class: "uni-button-reset",
      style: vue.normalizeStyle($setup.buttonStyle),
      loading: $setup.isLoading,
      onClick: _cache[0] || (_cache[0] = (...args) => $setup.handleClick && $setup.handleClick(...args))
    }, vue.toDisplayString($setup.label), 13, ["loading"]);
  }
  const P_1_C_1 = /* @__PURE__ */ _export_sfc(_sfc_main$1e, [["render", _sfc_render$1e], ["__scopeId", "data-v-1bfa3390"], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U2_components/P_1/P_1_C_1/P_1_C_1.vue"]]);
  function useButtonState$8() {
    const props = vue.reactive({
      url: "",
      icon: void 0
    });
    return {
      props
    };
  }
  function useUserStatus$5() {
    const userStore2 = useUserStore();
    const isLoggedIn = vue.computed(() => userStore2.isLoggedIn);
    return {
      isLoggedIn
    };
  }
  function useButtonControl$a(props, emit2) {
    const { isLoggedIn } = useUserStatus$5();
    const handleClick = () => {
      if (isLoggedIn.value) {
        emit2("show-url-popup", props.url);
      } else {
        emit2("show-login-popup");
      }
    };
    return {
      handleClick
    };
  }
  function useButtonStyle$9() {
    const buttonStyle = vue.computed(() => ({
      position: "absolute",
      left: "40px",
      top: "364px",
      width: "300px",
      height: "46px",
      lineHeight: "46px",
      borderRadius: "10px",
      background: "linear-gradient(180deg, rgba(255,255,255,1) 0%, rgba(206,206,206,0.9) 97%)",
      color: "rgba(16,16,16,1)",
      fontSize: "18px",
      textAlign: "center",
      fontFamily: "PingFangSC-regular",
      zIndex: 2
    }));
    return {
      buttonStyle
    };
  }
  const _sfc_main$1d = /* @__PURE__ */ vue.defineComponent({
    __name: "P_1_C_2",
    emits: ["show-login-popup", "show-url-popup"],
    setup(__props, { expose: __expose, emit: __emit }) {
      __expose();
      const { props, isLoading } = useButtonState$8();
      const { icon: icon2 } = props;
      const emit2 = __emit;
      const { handleClick } = useButtonControl$a(props, emit2);
      const { buttonStyle } = useButtonStyle$9();
      const __returned__ = { props, isLoading, icon: icon2, emit: emit2, handleClick, buttonStyle };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$1d(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("button", {
      class: "uni-button-reset",
      style: vue.normalizeStyle($setup.buttonStyle),
      loading: $setup.isLoading,
      onClick: _cache[0] || (_cache[0] = (...args) => $setup.handleClick && $setup.handleClick(...args))
    }, " My Profile ", 12, ["loading"]);
  }
  const P_1_C_2 = /* @__PURE__ */ _export_sfc(_sfc_main$1d, [["render", _sfc_render$1d], ["__scopeId", "data-v-c5e6a0a4"], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U2_components/P_1/P_1_C_2/P_1_C_2.vue"]]);
  function useButtonState$7() {
    const props = vue.reactive({
      url: "",
      icon: void 0
    });
    return {
      props
    };
  }
  function useUserStatus$4() {
    const userStore2 = useUserStore();
    const isLoggedIn = vue.computed(() => userStore2.isLoggedIn);
    return {
      isLoggedIn
    };
  }
  function useButtonControl$9(props, emit2) {
    const { isLoggedIn } = useUserStatus$4();
    const handleClick = () => {
      if (isLoggedIn.value) {
        emit2("show-url-popup", props.url);
      } else {
        emit2("show-login-popup");
      }
    };
    return {
      handleClick
    };
  }
  function useButtonStyle$8() {
    const buttonStyle = vue.computed(() => ({
      position: "absolute",
      left: "40px",
      top: "437px",
      width: "300px",
      height: "46px",
      lineHeight: "46px",
      borderRadius: "10px",
      background: "linear-gradient(180deg, rgba(255,255,255,1) 0%, rgba(206,206,206,0.9) 100%)",
      color: "rgba(16,16,16,1)",
      fontSize: "18px",
      textAlign: "center",
      fontFamily: "PingFangSC-regular",
      zIndex: 2
    }));
    return {
      buttonStyle
    };
  }
  const _sfc_main$1c = /* @__PURE__ */ vue.defineComponent({
    __name: "P_1_C_3",
    emits: ["show-login-popup", "show-url-popup"],
    setup(__props, { expose: __expose, emit: __emit }) {
      __expose();
      const { props, isLoading } = useButtonState$7();
      const { icon: icon2 } = props;
      const emit2 = __emit;
      const { handleClick } = useButtonControl$9(props, emit2);
      const { buttonStyle } = useButtonStyle$8();
      const __returned__ = { props, isLoading, icon: icon2, emit: emit2, handleClick, buttonStyle };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$1c(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("button", {
      class: "uni-button-reset",
      style: vue.normalizeStyle($setup.buttonStyle),
      loading: $setup.isLoading,
      onClick: _cache[0] || (_cache[0] = (...args) => $setup.handleClick && $setup.handleClick(...args))
    }, "     Tournament ", 12, ["loading"]);
  }
  const P_1_C_3 = /* @__PURE__ */ _export_sfc(_sfc_main$1c, [["render", _sfc_render$1c], ["__scopeId", "data-v-8463d708"], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U2_components/P_1/P_1_C_3/P_1_C_3.vue"]]);
  function useButtonState$6() {
    const props = vue.reactive({
      label: "Auto Setup"
    });
    const isLoading = vue.ref(false);
    return {
      props,
      isLoading
    };
  }
  function useUserStatus$3() {
    const userStore2 = useUserStore();
    const isLoggedIn = vue.computed(() => userStore2.isLoggedIn);
    return {
      isLoggedIn
    };
  }
  function useButtonControl$8(emit2) {
    const { isLoggedIn } = useUserStatus$3();
    const handleClick = () => {
      if (isLoggedIn.value) {
        appNavigate("P_1_C_4");
      } else {
        emit2("show-login-popup");
      }
    };
    return {
      handleClick
    };
  }
  function useButtonStyle$7() {
    const buttonStyle = vue.computed(() => ({
      position: "absolute",
      left: "40px",
      top: "510px",
      width: "300px",
      height: "46px",
      lineHeight: "46px",
      borderRadius: "10px",
      background: "linear-gradient(180deg, rgba(255,255,255,1) 0%, rgba(206,206,206,0.9) 100%)",
      color: "rgba(16,16,16,1)",
      fontSize: "18px",
      textAlign: "center",
      fontFamily: "PingFangSC-regular",
      zIndex: 2
    }));
    return {
      buttonStyle
    };
  }
  const _sfc_main$1b = /* @__PURE__ */ vue.defineComponent({
    __name: "P_1_C_4",
    emits: ["show-login-popup"],
    setup(__props, { expose: __expose, emit: __emit }) {
      __expose();
      const { props, isLoading } = useButtonState$6();
      const { label } = props;
      const emit2 = __emit;
      const { handleClick } = useButtonControl$8(emit2);
      const { buttonStyle } = useButtonStyle$7();
      const __returned__ = { props, isLoading, label, emit: emit2, handleClick, buttonStyle };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$1b(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("button", {
      class: "uni-button-reset",
      style: vue.normalizeStyle($setup.buttonStyle),
      loading: $setup.isLoading,
      onClick: _cache[0] || (_cache[0] = (...args) => $setup.handleClick && $setup.handleClick(...args))
    }, vue.toDisplayString($setup.label), 13, ["loading"]);
  }
  const P_1_C_4 = /* @__PURE__ */ _export_sfc(_sfc_main$1b, [["render", _sfc_render$1b], ["__scopeId", "data-v-4095fcc2"], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U2_components/P_1/P_1_C_4/P_1_C_4.vue"]]);
  function useButtonState$5() {
    const props = vue.reactive({
      label: ""
    });
    const isLoading = vue.ref(false);
    return {
      props,
      isLoading
    };
  }
  function useUserStatus$2() {
    const userStore2 = useUserStore();
    const isLoggedIn = vue.computed(() => userStore2.isLoggedIn);
    return {
      isLoggedIn
    };
  }
  function useButtonControl$7(emit2) {
    const { isLoggedIn } = useUserStatus$2();
    const handleClick = () => {
      if (isLoggedIn.value) {
        appNavigate("P_1_C_5");
      } else {
        emit2("show-login-popup");
      }
    };
    return {
      handleClick
    };
  }
  function useButtonStyle$6() {
    const buttonStyle = vue.computed(() => ({
      position: "absolute",
      left: "40px",
      top: "583px",
      width: "300px",
      height: "46px",
      lineHeight: "46px",
      borderRadius: "10px",
      background: "linear-gradient(180deg, rgba(255,255,255,1) 0%, rgba(206,206,206,0.9) 100%)",
      color: "rgba(16,16,16,1)",
      fontSize: "18px",
      textAlign: "center",
      fontFamily: "PingFangSC-regular",
      zIndex: 2
    }));
    return {
      buttonStyle
    };
  }
  const _sfc_main$1a = /* @__PURE__ */ vue.defineComponent({
    __name: "P_1_C_5",
    emits: ["show-login-popup"],
    setup(__props, { expose: __expose, emit: __emit }) {
      __expose();
      const { props, isLoading } = useButtonState$5();
      const { label } = props;
      const emit2 = __emit;
      const { handleClick } = useButtonControl$7(emit2);
      const { buttonStyle } = useButtonStyle$6();
      const __returned__ = { props, isLoading, label, emit: emit2, handleClick, buttonStyle };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$1a(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("button", {
      class: "uni-button-reset",
      style: vue.normalizeStyle($setup.buttonStyle),
      loading: $setup.isLoading,
      onClick: _cache[0] || (_cache[0] = (...args) => $setup.handleClick && $setup.handleClick(...args))
    }, " Settings ", 12, ["loading"]);
  }
  const P_1_C_5 = /* @__PURE__ */ _export_sfc(_sfc_main$1a, [["render", _sfc_render$1a], ["__scopeId", "data-v-55745153"], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U2_components/P_1/P_1_C_5/P_1_C_5.vue"]]);
  function useButtonState$4() {
    const props = vue.reactive({
      url: "",
      label: "Feedback"
    });
    return {
      props
    };
  }
  function useUserStatus$1() {
    const userStore2 = useUserStore();
    const isLoggedIn = vue.computed(() => userStore2.isLoggedIn);
    return {
      isLoggedIn
    };
  }
  function useButtonControl$6(props, emit2) {
    const { isLoggedIn } = useUserStatus$1();
    const handleClick = () => {
      if (isLoggedIn.value) {
        emit2("show-url-popup", props.url);
      } else {
        emit2("show-login-popup");
      }
    };
    return {
      handleClick
    };
  }
  function useButtonStyle$5() {
    const buttonStyle = vue.computed(() => ({
      position: "absolute",
      left: "40px",
      top: "655px",
      width: "300px",
      height: "46px",
      lineHeight: "46px",
      borderRadius: "10px",
      background: "linear-gradient(180deg, rgba(173, 173, 173, 1) 0%, rgba(91, 91, 91, 0.9) 100%)",
      color: "rgba(255, 255, 255, 1)",
      fontSize: "18px",
      textAlign: "center",
      fontFamily: "'PingFangSC-regular', sans-serif",
      zIndex: 2
    }));
    return {
      buttonStyle
    };
  }
  const _sfc_main$19 = /* @__PURE__ */ vue.defineComponent({
    __name: "P_1_C_6",
    emits: ["show-login-popup", "show-url-popup"],
    setup(__props, { expose: __expose, emit: __emit }) {
      __expose();
      const { props, isLoading } = useButtonState$4();
      const { label } = props;
      const emit2 = __emit;
      const { handleClick } = useButtonControl$6(props, emit2);
      const { buttonStyle } = useButtonStyle$5();
      const __returned__ = { props, isLoading, label, emit: emit2, handleClick, buttonStyle };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$19(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("button", {
      class: "uni-button-reset",
      style: vue.normalizeStyle($setup.buttonStyle),
      loading: $setup.isLoading,
      onClick: _cache[0] || (_cache[0] = (...args) => $setup.handleClick && $setup.handleClick(...args))
    }, vue.toDisplayString($setup.label), 13, ["loading"]);
  }
  const P_1_C_6 = /* @__PURE__ */ _export_sfc(_sfc_main$19, [["render", _sfc_render$19], ["__scopeId", "data-v-e75d4552"], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U2_components/P_1/P_1_C_6/P_1_C_6.vue"]]);
  function useButtonState$3() {
    const props = vue.reactive({
      url: "",
      label: "F. A. Q."
    });
    return {
      props
    };
  }
  function useUserStatus() {
    const userStore2 = useUserStore();
    const isLoggedIn = vue.computed(() => userStore2.isLoggedIn);
    return {
      isLoggedIn
    };
  }
  function useButtonControl$5(props, emit2) {
    const { isLoggedIn } = useUserStatus();
    const handleClick = () => {
      if (isLoggedIn.value) {
        emit2("show-url-popup", props.url);
      } else {
        emit2("show-login-popup");
      }
    };
    return {
      handleClick
    };
  }
  function useButtonStyle$4() {
    const buttonStyle = vue.computed(() => ({
      position: "absolute",
      left: "40px",
      top: "729px",
      width: "300px",
      height: "46px",
      lineHeight: "46px",
      borderRadius: "10px",
      background: "linear-gradient(180deg, rgba(173,173,173,1) 0%, rgba(91,91,91,0.9) 100%)",
      color: "rgba(255,255,255,1)",
      fontSize: "18px",
      textAlign: "center",
      fontFamily: "PingFangSC-regular",
      zIndex: 2
    }));
    return {
      buttonStyle
    };
  }
  const _sfc_main$18 = /* @__PURE__ */ vue.defineComponent({
    __name: "P_1_C_7",
    emits: ["show-login-popup", "show-url-popup"],
    setup(__props, { expose: __expose, emit: __emit }) {
      __expose();
      const { props, isLoading } = useButtonState$3();
      const { label } = props;
      const emit2 = __emit;
      const { handleClick } = useButtonControl$5(props, emit2);
      const { buttonStyle } = useButtonStyle$4();
      const __returned__ = { props, isLoading, label, emit: emit2, handleClick, buttonStyle };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$18(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("button", {
      class: "uni-button-reset",
      style: vue.normalizeStyle($setup.buttonStyle),
      loading: $setup.isLoading,
      onClick: _cache[0] || (_cache[0] = (...args) => $setup.handleClick && $setup.handleClick(...args))
    }, vue.toDisplayString($setup.label), 13, ["loading"]);
  }
  const P_1_C_7 = /* @__PURE__ */ _export_sfc(_sfc_main$18, [["render", _sfc_render$18], ["__scopeId", "data-v-7c309673"], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U2_components/P_1/P_1_C_7/P_1_C_7.vue"]]);
  function useInputStyle$1() {
    const containerStyle = vue.computed(() => ({
      position: "absolute",
      left: "6%",
      top: "100px",
      width: "350px",
      height: "47.93px",
      lineHeight: "22px",
      backgroundColor: "rgba(206,140,73,1)",
      color: "rgba(255,255,255,1)",
      fontSize: "15px",
      textAlign: "center",
      fontFamily: "PingFangSC-regular",
      border: "1px solid rgba(255,255,255,1)",
      zIndex: 4,
      boxSizing: "border-box",
      padding: "12px"
    }));
    return {
      containerStyle
    };
  }
  const _sfc_main$17 = /* @__PURE__ */ vue.defineComponent({
    __name: "P_1_C_9",
    props: /* @__PURE__ */ vue.mergeModels({
      placeholder: {
        type: String,
        default: "*Please enter your email"
      }
    }, {
      "modelValue": { type: String },
      "modelModifiers": {}
    }),
    emits: /* @__PURE__ */ vue.mergeModels(["focus", "blur", "input", "change"], ["update:modelValue"]),
    setup(__props, { expose: __expose, emit: __emit }) {
      __expose();
      const props = __props;
      const model = vue.useModel(__props, "modelValue");
      const emit2 = __emit;
      const handleEvent = (eventName, event) => {
        emit2(eventName, event);
      };
      const { containerStyle } = useInputStyle$1();
      const __returned__ = { props, model, emit: emit2, handleEvent, containerStyle };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$17(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      "div",
      {
        style: vue.normalizeStyle($setup.containerStyle)
      },
      [
        vue.withDirectives(vue.createElementVNode("input", {
          "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.model = $event),
          class: "input-element",
          placeholder: $setup.props.placeholder,
          type: "email",
          onInput: _cache[1] || (_cache[1] = ($event) => $setup.handleEvent("input", $event)),
          onChange: _cache[2] || (_cache[2] = ($event) => $setup.handleEvent("change", $event)),
          onFocus: _cache[3] || (_cache[3] = ($event) => $setup.handleEvent("focus", $event)),
          onBlur: _cache[4] || (_cache[4] = ($event) => $setup.handleEvent("blur", $event))
        }, null, 40, ["placeholder"]), [
          [vue.vModelText, $setup.model]
        ])
      ],
      4
      /* STYLE */
    );
  }
  const P_1_C_9 = /* @__PURE__ */ _export_sfc(_sfc_main$17, [["render", _sfc_render$17], ["__scopeId", "data-v-d21012f5"], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U2_components/P_1/P_1_C_9/P_1_C_9.vue"]]);
  function useInputStyle() {
    const containerStyle = vue.computed(() => ({
      position: "absolute",
      left: "6%",
      top: "170px",
      width: "350px",
      height: "47.93px",
      lineHeight: "22px",
      backgroundColor: "rgba(206,140,73,1)",
      color: "rgba(255,255,255,1)",
      fontSize: "15px",
      textAlign: "center",
      fontFamily: "PingFangSC-regular",
      border: "1px solid rgba(255,255,255,1)",
      zIndex: 4,
      boxSizing: "border-box",
      padding: "12px"
    }));
    return {
      containerStyle
    };
  }
  const _sfc_main$16 = /* @__PURE__ */ vue.defineComponent({
    __name: "P_1_C_10",
    props: /* @__PURE__ */ vue.mergeModels({
      placeholder: {
        type: String,
        default: "*Please enter your password"
      }
    }, {
      "modelValue": { type: String },
      "modelModifiers": {}
    }),
    emits: /* @__PURE__ */ vue.mergeModels(["focus", "blur", "input", "change"], ["update:modelValue"]),
    setup(__props, { expose: __expose, emit: __emit }) {
      __expose();
      const props = __props;
      const model = vue.useModel(__props, "modelValue");
      const emit2 = __emit;
      const handleEvent = (eventName, event) => {
        emit2(eventName, event);
      };
      const { containerStyle } = useInputStyle();
      const __returned__ = { props, model, emit: emit2, handleEvent, containerStyle };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$16(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      "div",
      {
        style: vue.normalizeStyle($setup.containerStyle)
      },
      [
        vue.withDirectives(vue.createElementVNode("input", {
          "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.model = $event),
          class: "input-element",
          placeholder: $setup.props.placeholder,
          password: true,
          onInput: _cache[1] || (_cache[1] = ($event) => $setup.handleEvent("input", $event)),
          onChange: _cache[2] || (_cache[2] = ($event) => $setup.handleEvent("change", $event)),
          onFocus: _cache[3] || (_cache[3] = ($event) => $setup.handleEvent("focus", $event)),
          onBlur: _cache[4] || (_cache[4] = ($event) => $setup.handleEvent("blur", $event))
        }, null, 40, ["placeholder"]), [
          [vue.vModelText, $setup.model]
        ])
      ],
      4
      /* STYLE */
    );
  }
  const P_1_C_10 = /* @__PURE__ */ _export_sfc(_sfc_main$16, [["render", _sfc_render$16], ["__scopeId", "data-v-e013f8d7"], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U2_components/P_1/P_1_C_10/P_1_C_10.vue"]]);
  class T_5_0_1 {
    constructor(value) {
      this.value = value;
    }
  }
  class T_5_0_2 {
    constructor(value) {
      this.value = value;
    }
  }
  class T_5_0_3 {
    constructor(value) {
      this.value = value;
    }
  }
  class T_5_0_4 {
    constructor(value) {
      this.value = value;
    }
  }
  class T_5_0_5 {
    constructor(value) {
      this.value = value;
    }
  }
  class T_5_0_6 {
    constructor(value) {
      this.value = value;
    }
  }
  class T_5_0_7 {
    constructor(value) {
      this.value = value;
    }
  }
  class T_5_0_8 {
    constructor(value) {
      this.value = value;
    }
  }
  class T_5_0_9 {
    constructor(value) {
      this.value = value;
    }
  }
  class T_5_0_10 {
    constructor(value) {
      this.value = value;
    }
  }
  class T_5_0_11 {
    constructor(value) {
      this.value = value;
    }
  }
  class T_5_0_12 {
    constructor(value) {
      this.value = value;
    }
  }
  class T_5_0_13 {
    constructor(value) {
      this.value = value;
    }
  }
  class E_1_10 {
    constructor(authToken, userId, userName, userRoles, expirationTime, refreshToken) {
      this.authToken = authToken;
      this.userId = userId;
      this.userName = userName;
      this.userRoles = userRoles;
      this.expirationTime = expirationTime;
      this.refreshToken = refreshToken;
    }
  }
  function generateAuthToken() {
    return "generated_auth_token";
  }
  function generateRefreshToken() {
    return "generated_refresh_token";
  }
  function calculateExpirationTime(remember) {
    return remember ? 7 * 24 * 60 * 60 * 1e3 : 24 * 60 * 60 * 1e3;
  }
  class T_5_0_0 {
    constructor(email, password, userId, username, role, authToken, refreshToken, expiresAt, rememberMe, firstName, lastName, phoneNumber, rememberAccountPassword) {
      this.email = email;
      this.password = password;
      this.userId = userId;
      this.username = username;
      this.role = role;
      this.authToken = authToken;
      this.refreshToken = refreshToken;
      this.expiresAt = expiresAt;
      this.rememberMe = rememberMe;
      this.firstName = firstName;
      this.lastName = lastName;
      this.phoneNumber = phoneNumber;
      this.rememberAccountPassword = rememberAccountPassword;
    }
    /**
     * 聚合根静态工厂方法：注册新用户并进行必要校验
     * @param firstName - 用户名字 (string，对应 T_5_0_10)
     * @param lastName - 用户姓氏 (string，对应 T_5_0_11)
     * @param email - 用户邮箱 (string，对应 T_5_0_1)
     * @param phoneNumber - 用户电话号码 (string，对应 T_5_0_12)
     * @param password - 用户密码 (string，对应 T_5_0_2)
     * @param confirmPassword - 用于校验密码一致性 (string)
     * @param existingUser - 通过仓储加载到的聚合根实例（若已存在则为非 null）
     * @param rememberAccountAndPassword - 是否记住账号和密码 (boolean，对应 T_5_0_13)
     * @returns 新创建的用户聚合根 T_5_0_0 实例
     * @throws Error 如果密码不一致、邮箱格式不正确或邮箱已注册时抛出异常
     */
    static register(firstName, lastName, email, phoneNumber, password, confirmPassword, existingUser, rememberAccountAndPassword) {
      if (password !== confirmPassword) {
        throw new Error("密码与确认密码不一致");
      }
      const emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
      if (!emailRegex.test(email)) {
        throw new Error("邮箱格式不正确");
      }
      if (existingUser) {
        throw new Error("该邮箱已被注册");
      }
      const t_email = new T_5_0_1(email);
      const t_password = new T_5_0_2(password);
      const t_userId = new T_5_0_3(T_5_0_0.generateUserId());
      const t_username = new T_5_0_4(`${firstName} ${lastName}`);
      const t_role = new T_5_0_5("user");
      const t_authToken = new T_5_0_6("");
      const t_refreshToken = new T_5_0_7("");
      const t_expiresAt = new T_5_0_8(0);
      const t_rememberMe = new T_5_0_9(false);
      const t_firstName = new T_5_0_10(firstName);
      const t_lastName = new T_5_0_11(lastName);
      const t_phoneNumber = new T_5_0_12(phoneNumber);
      const t_rememberAccountPassword = new T_5_0_13(rememberAccountAndPassword);
      return new T_5_0_0(
        t_email,
        t_password,
        t_userId,
        t_username,
        t_role,
        t_authToken,
        t_refreshToken,
        t_expiresAt,
        t_rememberMe,
        t_firstName,
        t_lastName,
        t_phoneNumber,
        t_rememberAccountPassword
      );
    }
    // 内部辅助方法：生成新用户ID，可替换为 UUID 或其他生成机制
    static generateUserId() {
      return Math.random().toString(36).substring(2, 10);
    }
    /**
     * 用户登录业务方法（S1_T_5_0_0 验证），接收值对象参数。
     * @param inputPassword - 请求的密码（值对象 T_5_0_2）
     * @param inputRememberMe - 请求记住状态（值对象 T_5_0_9）
     * @returns 登录成功领域事件 E_1_10
     * @throws Error 当密码验证失败时抛出异常
     */
    authenticate(inputPassword, inputRememberMe) {
      if (this.password.value !== inputPassword.value) {
        throw new Error("密码不正确");
      }
      const newAuthToken = generateAuthToken();
      const newRefreshToken = generateRefreshToken();
      const newExpirationTime = calculateExpirationTime(inputRememberMe.value);
      this.authToken = new T_5_0_6(newAuthToken);
      this.refreshToken = new T_5_0_7(newRefreshToken);
      this.expiresAt = new T_5_0_8(newExpirationTime);
      return new E_1_10(
        new T_5_0_6(newAuthToken),
        this.userId,
        this.username,
        this.role,
        new T_5_0_8(newExpirationTime),
        new T_5_0_7(newRefreshToken)
      );
    }
    /**
     * 用户登录包装方法，接受基本类型参数，
     * 内部构造相应值对象后调用 authenticate() 方法。
     * @param inputPassword - 请求密码 (string)
     * @param inputRememberMe - 请求记住状态 (boolean)
     * @returns 登录成功领域事件 E_1_10
     */
    authenticatePlain(inputPassword, inputRememberMe) {
      return this.authenticate(
        new T_5_0_2(inputPassword),
        new T_5_0_9(inputRememberMe)
      );
    }
  }
  class E_1_11 {
    constructor(reason) {
      this.reason = reason;
    }
  }
  const LS_KEY = "CICD_MONITOR_BASE";
  function normalizeBase(x) {
    if (!x)
      return "";
    const trimmed = x.replace(/\/+$/, "");
    return /^https?:\/\//i.test(trimmed) ? trimmed : `http://${trimmed}`;
  }
  const DEFAULT_BASE = "http://127.0.0.1:8901";
  let BASE = normalizeBase(uni.getStorageSync(LS_KEY) || DEFAULT_BASE);
  try {
    formatAppLog("log", "at U7_utils/cicd_reporter.ts:40", "[CICDReporter] BASE init =", BASE);
  } catch {
  }
  function setBase(url) {
    BASE = normalizeBase(url);
    uni.setStorageSync(LS_KEY, BASE);
    try {
      formatAppLog("log", "at U7_utils/cicd_reporter.ts:45", "[CICDReporter] BASE set to", BASE);
    } catch {
    }
  }
  function getBase() {
    return BASE;
  }
  function sanitize(x) {
    try {
      const s = JSON.stringify(x ?? {});
      return JSON.parse(
        s.replace(/authToken"\s*:\s*".*?"/gi, 'authToken":"***"').replace(/password"\s*:\s*".*?"/gi, 'password":"***"').replace(/authorization"\s*:\s*".*?"/gi, 'authorization":"***"')
      );
    } catch {
      return x;
    }
  }
  const traces = {};
  function newTrace(key) {
    const id = `app-${key}-${Date.now().toString(36)}-${Math.random().toString(16).slice(2, 6)}`;
    traces[key] = id;
    return id;
  }
  function getTrace(key) {
    return traces[key] || newTrace(key);
  }
  async function emit(events) {
    const payload = Array.isArray(events) ? events : [events];
    try {
      await uni.request({
        url: `${BASE}/api/emit`,
        method: "POST",
        header: { "Content-Type": "application/json" },
        data: payload.map((e) => ({ ...e, data: sanitize(e.data) })),
        timeout: 5e3
      });
    } catch (err) {
      try {
        formatAppLog("warn", "at U7_utils/cicd_reporter.ts:84", "[CICDReporter] emit fail ->", BASE, err);
      } catch {
      }
    }
  }
  const CICDReporter = {
    setBase,
    getBase,
    newTrace,
    getTrace,
    /** 上报 CMD（running） */
    cmd(name, key, meta, data) {
      const traceId = meta.traceId || getTrace(key);
      return emit({
        ts: Date.now(),
        type: "CMD",
        name,
        status: "running",
        traceId,
        traceKey: key,
        parentId: meta.parentId,
        span: meta.span,
        origin: meta.origin,
        data
      });
    },
    /** 上报 EVT（默认 success） */
    evt(name, key, status = "success", meta, data) {
      const traceId = meta.traceId || getTrace(key);
      return emit({
        ts: Date.now(),
        type: "EVT",
        name,
        status,
        traceId,
        traceKey: key,
        parentId: meta.parentId,
        span: meta.span,
        handler: meta.handler,
        data
      });
    },
    /** API start/end（严格按 API 类型上报，绝不伪装成 CMD/EVT） */
    apiStart(method, path, key, meta, body) {
      const traceId = meta.traceId || getTrace(key);
      return emit({
        ts: Date.now(),
        type: "API",
        name: `${method} ${path}`,
        status: "running",
        traceId,
        traceKey: key,
        parentId: meta.parentId,
        span: meta.span,
        origin: meta.origin,
        data: { body: sanitize(body) }
      });
    },
    apiEnd(method, path, key, ok, meta, resp) {
      const traceId = meta.traceId || getTrace(key);
      return emit({
        ts: Date.now(),
        type: "API",
        name: `${method} ${path}`,
        status: ok ? "success" : "failure",
        traceId,
        traceKey: key,
        parentId: meta.parentId,
        span: meta.span,
        handler: meta.handler,
        data: { data: sanitize(resp) }
      });
    },
    log(line, key = "log") {
      return emit({
        ts: Date.now(),
        type: "LOG",
        name: `LOG: ${line}`,
        status: "running",
        traceId: getTrace(key),
        traceKey: key
      });
    }
  };
  const APP_ID = "2154411f-a9a1-451e-9b92-d8db15037faf";
  const BASE_URL = "https://pietest.funtimepb.com/v2";
  const NEW_USER_AUTH_STORAGE_KEY = "funtime_user_auth_manual";
  const OLD_USER_AUTH_STORAGE_KEY = "auth";
  function isPlainObject(val) {
    return val != null && typeof val === "object" && !Array.isArray(val);
  }
  function toQueryString(obj) {
    if (!isPlainObject(obj))
      return "";
    const parts = [];
    for (const key of Object.keys(obj)) {
      const v = obj[key];
      if (v === void 0 || v === null || v === "")
        continue;
      const k = encodeURIComponent(key);
      if (Array.isArray(v)) {
        for (const item of v) {
          if (item === void 0 || item === null || item === "")
            continue;
          parts.push(`${k}=${encodeURIComponent(String(item))}`);
        }
      } else if (isPlainObject(v)) {
        parts.push(`${k}=${encodeURIComponent(JSON.stringify(v))}`);
      } else {
        parts.push(`${k}=${encodeURIComponent(String(v))}`);
      }
    }
    return parts.join("&");
  }
  class SoftCancelToken {
    constructor() {
      this._canceled = false;
    }
    cancel() {
      this._canceled = true;
    }
    get canceled() {
      return this._canceled;
    }
  }
  const nextId = /* @__PURE__ */ (() => {
    let i = 1;
    return () => `req_${(i++).toString(36)}_${Date.now().toString(36)}`;
  })();
  function redact$1(value) {
    try {
      const maskToken = (s) => typeof s === "string" && s.length > 8 ? `${s.slice(0, 4)}****${s.slice(-4)}` : "****";
      const deep = (obj) => {
        if (!isPlainObject(obj))
          return obj;
        const out = {};
        for (const k of Object.keys(obj)) {
          const key = k.toLowerCase();
          const v = obj[k];
          if (v == null) {
            out[k] = v;
            continue;
          }
          if (["authorization", "authtoken", "x-auth-token", "token", "password"].includes(key))
            out[k] = maskToken(String(v));
          else if (isPlainObject(v))
            out[k] = deep(v);
          else
            out[k] = v;
        }
        return out;
      };
      return Array.isArray(value) ? value.map((v) => redact$1(v)) : deep(value);
    } catch {
      return value;
    }
  }
  function shouldLogFullForConsole() {
    var _a2;
    try {
      const g = globalThis.__UNSAFE_DEBUG_FULL_HEADERS__;
      if (typeof g === "boolean")
        return g;
    } catch {
    }
    try {
      const s = (_a2 = uni.getStorageSync) == null ? void 0 : _a2.call(uni, "__UNSAFE_DEBUG_FULL_HEADERS__");
      if (s === "1" || s === 1 || s === true)
        return true;
      if (s === "0" || s === 0 || s === false)
        return false;
    } catch {
    }
    return true;
  }
  function dumpJSON$1(name, val) {
    try {
      const v = shouldLogFullForConsole() ? val : redact$1(val);
      formatAppLog("log", "at U3_api/apiClient.ts:130", `${name}(JSON)=
` + JSON.stringify(v, null, 2));
    } catch {
      formatAppLog("log", "at U3_api/apiClient.ts:132", name + "=", val);
    }
  }
  function buildTraceKey(method, path) {
    return `${method}_${path.replace(/^\/+/, "").replace(/[^\w]+/g, "_").replace(/_+/g, "_").toLowerCase()}`;
  }
  function reportAPI(phase, method, path, meta, data) {
    var _a2, _b;
    const key = meta.traceKey || buildTraceKey(method, path);
    if (phase === "running") {
      return (_a2 = CICDReporter.apiStart) == null ? void 0 : _a2.call(CICDReporter, method, path, key, {
        traceId: meta.traceId,
        parentId: meta.parentId,
        span: meta.span,
        origin: meta.origin
      }, data);
    }
    return (_b = CICDReporter.apiEnd) == null ? void 0 : _b.call(CICDReporter, method, path, key, phase === "success", {
      traceId: meta.traceId,
      parentId: meta.parentId,
      span: meta.span,
      handler: meta.handler || meta.origin
    }, data);
  }
  const META_KEYS = /* @__PURE__ */ new Set(["_traceId", "_traceKey", "_parentId", "_span", "_origin", "_handler"]);
  function extractTraceAndSanitize(payload) {
    if (!isPlainObject(payload))
      return { clean: payload, metaFromPayload: {} };
    const clean = {};
    const metaFromPayload = {};
    for (const k of Object.keys(payload)) {
      if (META_KEYS.has(k)) {
        if (k === "_traceId")
          metaFromPayload.traceId = payload[k];
        if (k === "_traceKey")
          metaFromPayload.traceKey = payload[k];
        if (k === "_parentId")
          metaFromPayload.parentId = payload[k];
        if (k === "_span")
          metaFromPayload.span = payload[k];
        if (k === "_origin")
          metaFromPayload.origin = payload[k];
        if (k === "_handler")
          metaFromPayload.handler = payload[k];
      } else {
        clean[k] = payload[k];
      }
    }
    return { clean, metaFromPayload };
  }
  function ambient() {
    const g = globalThis.__APP_TRACE_CTX__ || void 0;
    return g;
  }
  function has$2(fn) {
    return typeof fn === "function";
  }
  function openGroup$2(label) {
    if (has$2(console.groupCollapsed))
      console.groupCollapsed(label);
    else
      formatAppLog("log", "at U3_api/apiClient.ts:190", label);
  }
  function closeGroup$2() {
    if (has$2(console.groupEnd))
      console.groupEnd();
  }
  class ApiClient {
    constructor(baseURL = BASE_URL, appID = APP_ID) {
      var _a2;
      this.baseURL = baseURL;
      this.appID = appID;
      try {
        const info = (_a2 = uni.getSystemInfoSync) == null ? void 0 : _a2.call(uni);
        this.deviceId = info && info.deviceId ? info.deviceId : this.appID;
      } catch (e) {
        formatAppLog("error", "at U3_api/apiClient.ts:201", "[ApiClient] Failed to get deviceId, using APP_ID as fallback.", e);
        this.deviceId = this.appID;
      }
      formatAppLog("info", "at U3_api/apiClient.ts:204", `[ApiClient] Initialized with baseURL: ${this.baseURL} and Device-ID: ${this.deviceId}`);
    }
    createCancelToken() {
      return new SoftCancelToken();
    }
    async request(method, path, rawPayload, cancelToken) {
      var _a2;
      const url = `${this.baseURL}${path}`;
      const headers = {
        "Content-Type": "application/json",
        "X-Device-ID": this.deviceId
      };
      try {
        const sys = (_a2 = uni.getSystemInfoSync) == null ? void 0 : _a2.call(uni);
        headers["X-Platform"] = (sys == null ? void 0 : sys.platform) ? String(sys.platform) : "H5";
      } catch {
        headers["X-Platform"] = "H5";
      }
      try {
        const parseMaybe = (v) => {
          if (!v)
            return void 0;
          if (typeof v === "string") {
            try {
              return JSON.parse(v);
            } catch {
              return void 0;
            }
          }
          return v;
        };
        const a = parseMaybe(uni.getStorageSync(NEW_USER_AUTH_STORAGE_KEY));
        const b = parseMaybe(uni.getStorageSync(OLD_USER_AUTH_STORAGE_KEY));
        const authData = a || b || {};
        const rawToken = (authData == null ? void 0 : authData.authToken) ?? (authData == null ? void 0 : authData.token) ?? "";
        const uidVal = (authData == null ? void 0 : authData.userId) ?? (authData == null ? void 0 : authData.userID) ?? (authData == null ? void 0 : authData.UserID) ?? (authData == null ? void 0 : authData.funTimeID) ?? (authData == null ? void 0 : authData.FunTimeID) ?? (authData == null ? void 0 : authData.uid) ?? "";
        const uid = uidVal !== void 0 && uidVal !== null ? String(uidVal) : "";
        if (rawToken) {
          headers["Authorization"] = rawToken.startsWith("Bearer ") ? rawToken : `Bearer ${rawToken}`;
          headers["AuthToken"] = rawToken;
          headers["X-Auth-Token"] = rawToken;
        } else {
          headers["Authorization"] = "";
        }
        headers["X-User-ID"] = uid || "0";
      } catch (e) {
        formatAppLog("error", "at U3_api/apiClient.ts:249", "[ApiClient] Failed to read auth storage, sending as logged out.", e);
        headers["Authorization"] = "";
        headers["X-User-ID"] = "0";
      }
      const { clean: payload, metaFromPayload } = extractTraceAndSanitize(rawPayload);
      let requestUrl = url;
      let body = void 0;
      if (method === "GET") {
        const hasParams = payload && Object.keys(payload).length > 0;
        if (hasParams) {
          const qs = toQueryString(payload);
          if (qs)
            requestUrl = `${url}?${qs}`;
        }
      } else {
        body = { APPID: this.appID, ...payload || {} };
      }
      const requestId = nextId();
      const defaultKey = buildTraceKey(method, path);
      const amb = ambient();
      const traceKey = metaFromPayload.traceKey || (amb == null ? void 0 : amb.traceKey) || defaultKey;
      const traceId = metaFromPayload.traceId || (amb == null ? void 0 : amb.traceId) || `${traceKey}-${requestId}`;
      const parentId = metaFromPayload.parentId || (amb == null ? void 0 : amb.span);
      const span = metaFromPayload.span || void 0;
      const origin = metaFromPayload.origin || (amb == null ? void 0 : amb.origin) || { module: "src/U3_api/apiClient.ts", fn: "request" };
      if (traceId)
        headers["X-Trace-Id"] = traceId;
      const t0 = typeof performance !== "undefined" && typeof performance.now === "function" ? performance.now() : Date.now();
      const titleBase = `[ApiClient] ${method} ${path} #${requestId} (traceId=${traceId || "-"})`;
      openGroup$2(`${titleBase} ▶ Request`);
      formatAppLog("log", "at U3_api/apiClient.ts:285", "URL    =", requestUrl);
      dumpJSON$1("HEADERS", headers);
      if (method === "GET") {
        dumpJSON$1("QUERY", isPlainObject(payload) ? payload : {});
      } else {
        dumpJSON$1("BODY", body ?? {});
      }
      closeGroup$2();
      reportAPI("running", method, path, {
        traceId,
        traceKey,
        parentId,
        span,
        origin,
        requestId,
        requestUrl,
        headers: redact$1(headers)
      }, method === "GET" ? { query: payload } : redact$1(body));
      return new Promise((resolve, reject) => {
        if (cancelToken == null ? void 0 : cancelToken.canceled) {
          const err = new Error("Request canceled (soft) before send");
          openGroup$2(`${titleBase} ✖ Error (canceled before send)`);
          formatAppLog("error", "at U3_api/apiClient.ts:305", "error =", err.message);
          closeGroup$2();
          reportAPI("failure", method, path, { traceId, traceKey, parentId, span, origin, requestId }, { error: err.message });
          return reject(err);
        }
        uni.request({
          url: requestUrl,
          method,
          header: headers,
          data: body,
          dataType: "json",
          timeout: 1e4,
          success: (res) => {
            const t1 = typeof performance !== "undefined" && typeof performance.now === "function" ? performance.now() : Date.now();
            const dur = (t1 - t0).toFixed(1);
            if (cancelToken == null ? void 0 : cancelToken.canceled) {
              const err = new Error("Request canceled (soft) after response");
              openGroup$2(`${titleBase} ✖ Error (after response, ${dur}ms)`);
              formatAppLog("error", "at U3_api/apiClient.ts:326", "error =", err.message);
              closeGroup$2();
              reportAPI("failure", method, path, { traceId, traceKey, parentId, span, origin, requestId, statusCode: res.statusCode }, { error: err.message });
              return reject(err);
            }
            const okHttp = res.statusCode >= 200 && res.statusCode < 300;
            openGroup$2(`${titleBase} ◀ Response (${dur}ms)`);
            formatAppLog("log", "at U3_api/apiClient.ts:336", "status =", res.statusCode);
            dumpJSON$1("data", res.data);
            closeGroup$2();
            if (okHttp) {
              const resp = res.data;
              reportAPI("success", method, path, { traceId, traceKey, parentId, span, origin, requestId, statusCode: res.statusCode }, redact$1(resp));
              resolve(resp);
            } else {
              reportAPI("failure", method, path, { traceId, traceKey, parentId, span, origin, requestId, statusCode: res.statusCode }, redact$1(res.data));
              reject(new Error(`HTTP Error ${res.statusCode}`));
            }
          },
          fail: (err) => {
            const t1 = typeof performance !== "undefined" && typeof performance.now === "function" ? performance.now() : Date.now();
            const dur = (t1 - t0).toFixed(1);
            openGroup$2(`${titleBase} ✖ Error (${dur}ms)`);
            dumpJSON$1("headers", headers);
            formatAppLog("error", "at U3_api/apiClient.ts:357", "error   =", (err == null ? void 0 : err.errMsg) || "network failure");
            closeGroup$2();
            formatAppLog("error", "at U3_api/apiClient.ts:360", `[ApiClient] Request failed for ${requestUrl}`, err);
            reportAPI("failure", method, path, { traceId, traceKey, parentId, span, origin, requestId }, { error: (err == null ? void 0 : err.errMsg) || "network failure" });
            reject(new Error(`Network request failed: ${(err == null ? void 0 : err.errMsg) || "unknown error"}`));
          }
        });
      });
    }
    async handleRequest(method, path, payload, cancelToken) {
      try {
        const resp = await this.request(method, path, payload, cancelToken);
        return resp;
      } catch (error) {
        throw error;
      }
    }
    async get(path, params, cancelToken) {
      return this.handleRequest("GET", path, params, cancelToken);
    }
    async post(path, body, cancelToken) {
      return this.handleRequest("POST", path, body, cancelToken);
    }
    async put(path, body, cancelToken) {
      return this.handleRequest("PUT", path, body, cancelToken);
    }
    async delete(path, body, cancelToken) {
      return this.handleRequest("DELETE", path, body, cancelToken);
    }
  }
  const apiClient = new ApiClient();
  function identityShorten(raw) {
    return String(raw ?? "");
  }
  function extractServerMessageRaw(payload) {
    var _a2, _b;
    try {
      const candidate = (payload == null ? void 0 : payload.message) ?? ((_a2 = payload == null ? void 0 : payload.data) == null ? void 0 : _a2.message) ?? ((_b = payload == null ? void 0 : payload.Data) == null ? void 0 : _b.message) ?? (payload == null ? void 0 : payload.errMsg) ?? (payload == null ? void 0 : payload.statusText);
      if (candidate == null)
        return void 0;
      const s = String(candidate);
      const trimmed = s.trim();
      return trimmed.length > 0 ? trimmed : void 0;
    } catch {
      return void 0;
    }
  }
  function parseMessageTag(raw) {
    const s = String(raw ?? "");
    if (s.startsWith("$1"))
      return { tag: "$1", text: s.slice(2).trimStart() };
    if (s.startsWith("$2"))
      return { tag: "$2", text: s.slice(2).trimStart() };
    return { tag: null, text: s };
  }
  function canUseDom() {
    return typeof window !== "undefined" && typeof document !== "undefined";
  }
  let hostEl = null;
  let stackEl = null;
  let styleInjected = false;
  function ensureStyle() {
    if (!canUseDom() || styleInjected)
      return;
    const style = document.createElement("style");
    style.setAttribute("type", "text/css");
    style.setAttribute("data-u7-toast", "1");
    style.textContent = `
  .u7t-host{position:fixed;inset:0;pointer-events:none;z-index:999999;}
  .u7t-stack{position:absolute;left:50%;bottom:64px;transform:translateX(-50%);
    display:flex;flex-direction:column;gap:10px;max-width:92vw;}
  .u7t-toast{background:rgba(0,0,0,0.78);color:#fff;border-radius:12px;
    padding:10px 14px;box-shadow:0 6px 18px rgba(0,0,0,0.25);pointer-events:none;
    max-width:92vw;max-height:68vh;overflow:auto;white-space:pre-wrap;word-break:break-word;
    font-size:14px;line-height:20px;opacity:0;transform:translateY(6px);
    transition:opacity 160ms ease, transform 160ms ease;}
  .u7t-toast.show{opacity:1;transform:translateY(0);}
  .u7t-toast.leave{opacity:0;transform:translateY(6px);}
  .u7t-toast.k-success{background:rgba(18,134,58,0.85);}
  .u7t-toast.k-error{background:rgba(176,40,40,0.85);}
  .u7t-toast.k-info{background:rgba(0,0,0,0.78);}
  `;
    document.head.appendChild(style);
    styleInjected = true;
  }
  function ensureHost() {
    if (!canUseDom())
      return;
    if (!hostEl) {
      hostEl = document.createElement("div");
      hostEl.className = "u7t-host";
      document.body.appendChild(hostEl);
    }
    if (!stackEl) {
      stackEl = document.createElement("div");
      stackEl.className = "u7t-stack";
      hostEl.appendChild(stackEl);
    }
  }
  function calcDurationByText(text2, fixed) {
    if (typeof fixed === "number" && fixed > 0)
      return fixed;
    const len = (text2 ?? "").length;
    const ms = 2200 + Math.ceil(len / 10) * 250;
    return Math.max(2e3, Math.min(ms, 1e4));
  }
  function showOverlayToast(text2, kind, opts) {
    if (!canUseDom()) {
      const duration2 = calcDurationByText(text2, opts == null ? void 0 : opts.duration);
      try {
        uni.showToast({ title: text2, icon: "none", duration: duration2 });
      } catch {
        formatAppLog("log", "at U7_utils/toast.ts:173", "[toast]", kind, text2);
      }
      return;
    }
    ensureStyle();
    ensureHost();
    const div = document.createElement("div");
    div.className = `u7t-toast k-${kind}`;
    div.textContent = text2 ?? "";
    stackEl.appendChild(div);
    requestAnimationFrame(() => div.classList.add("show"));
    const duration = calcDurationByText(text2, opts == null ? void 0 : opts.duration);
    const leaveAt = duration - 160;
    const leaveTimer = window.setTimeout(() => div.classList.add("leave"), Math.max(0, leaveAt));
    const removeTimer = window.setTimeout(() => {
      try {
        stackEl.removeChild(div);
      } catch {
      }
      window.clearTimeout(leaveTimer);
      window.clearTimeout(removeTimer);
    }, duration);
  }
  function showModalBox(text2, opts) {
    const title = (opts == null ? void 0 : opts.modalTitle) ?? "Tips";
    try {
      uni.showModal({ title, content: text2, showCancel: false });
    } catch {
      if (typeof window !== "undefined") {
        window.alert(`${title}

${text2}`);
      } else {
        formatAppLog("log", "at U7_utils/toast.ts:210", "[modal]", title, text2);
      }
    }
  }
  function handleToastOnSuccess(resp, opts) {
    var _a2;
    const o = typeof opts === "string" ? { mode: opts } : opts ?? {};
    if ((_a2 = o.suppressWhen) == null ? void 0 : _a2.call(o))
      return;
    const msgRaw = extractServerMessageRaw(resp);
    if (!msgRaw)
      return;
    const { tag, text: text2 } = parseMessageTag((o.shorten ?? identityShorten)(msgRaw));
    if (tag === "$1") {
      const kind = o.kindOverride ?? "success";
      showOverlayToast(text2, kind, o);
    } else if (tag === "$2") {
      showModalBox(text2, o);
    } else {
      return;
    }
  }
  function handleToastOnError(err, opts) {
    var _a2;
    const o = typeof opts === "string" ? { mode: opts } : opts ?? {};
    if ((_a2 = o.suppressWhen) == null ? void 0 : _a2.call(o))
      return;
    const msgRaw = extractServerMessageRaw(err);
    if (!msgRaw)
      return;
    const { tag, text: text2 } = parseMessageTag((o.shorten ?? identityShorten)(msgRaw));
    if (tag === "$1") {
      const kind = o.kindOverride ?? "error";
      showOverlayToast(text2, kind, o);
    } else if (tag === "$2") {
      showModalBox(text2, o);
    } else {
      return;
    }
  }
  async function getWithToast(url, params, toast) {
    try {
      const resp = await apiClient.get(url, params);
      handleToastOnSuccess(resp, toast);
      return resp;
    } catch (err) {
      handleToastOnError(err, toast);
      throw err;
    }
  }
  async function postWithToast(url, data, toast) {
    try {
      const resp = await apiClient.post(url, data);
      handleToastOnSuccess(resp, toast);
      return resp;
    } catch (err) {
      handleToastOnError(err, toast);
      throw err;
    }
  }
  async function login(payload) {
    if (!payload.email || !payload.password) {
      throw new Error("Email 和 Password 不能为空");
    }
    const maskedPwd = "*".repeat(Math.min(payload.password.length, 3));
    formatAppLog("log", "at U3_api/P_2_api.ts:19", "[Login API] Calling /auth/Login", { Email: payload.email, Password: maskedPwd });
    const response = await postWithToast(
      "/auth/Login",
      { Email: payload.email, Password: payload.password },
      { mode: "auto" }
    );
    return response;
  }
  async function fastLogin(payload) {
    formatAppLog("log", "at U3_api/P_2_api.ts:35", "[Auth_api] Calling /auth/FastLogin");
    const body = {};
    if (payload == null ? void 0 : payload.authToken)
      body.authToken = payload.authToken;
    if (payload == null ? void 0 : payload.userID)
      body.userID = payload.userID;
    const resp = await postWithToast("/auth/FastLogin", body, { mode: "auto" });
    const top = resp ?? {};
    const dat = (resp == null ? void 0 : resp.Data) ?? {};
    const get = (k) => top[k] !== void 0 ? top[k] : dat[k];
    return {
      status: Number(get("status") ?? 0),
      message: get("message") ?? "",
      authToken: get("authToken") ?? get("token") ?? "",
      userID: get("userID") ?? get("userId") ?? get("funTimeID") ?? get("FunTimeID") ?? "",
      fName: get("fName") ?? "",
      lName: get("lName") ?? "",
      displayAs: get("displayAs") ?? ""
    };
  }
  async function loginWithGoogle(payload) {
    formatAppLog("log", "at U3_api/P_2_api.ts:63", "[Auth_api] Calling /auth/Other/Google...");
    const response = await postWithToast(
      "/auth/Other/Google",
      { IdToken: payload.idToken },
      { mode: "auto" }
    );
    return response;
  }
  class UserAuthService {
    constructor(repository) {
      this.repository = repository;
    }
    async D_1_10(credentials) {
      var _a2, _b, _c, _d, _e, _f, _g;
      const { email, password, rememberMe } = credentials;
      formatAppLog("log", "at U9_domain/U9_1_services/P_2_D_1.ts:39", `UserAuthService.D_1_10: 尝试邮箱/密码登录: ${email}`);
      let user = null;
      try {
        user = await this.repository.getAggregate(email, T_5_0_0);
        if (user && user.password.value === password) {
          formatAppLog("log", "at U9_domain/U9_1_services/P_2_D_1.ts:47", `UserAuthService.D_1_10: 本地密码验证成功，直接进行本地登录: ${email}`);
          return new E_1_10(
            user.authToken,
            user.userId,
            user.username,
            user.role,
            user.expiresAt,
            user.refreshToken
          );
        } else if (user) {
          formatAppLog("warn", "at U9_domain/U9_1_services/P_2_D_1.ts:58", `UserAuthService.D_1_10: 本地找到用户记录 (${email}) 但密码不匹配，将尝试远程登录。`);
        } else {
          formatAppLog("log", "at U9_domain/U9_1_services/P_2_D_1.ts:60", `UserAuthService.D_1_10: 本地未找到用户记录 (${email})，将尝试远程登录。`);
        }
      } catch (loadError) {
        formatAppLog("warn", "at U9_domain/U9_1_services/P_2_D_1.ts:63", `UserAuthService.D_1_10: 加载用户聚合根失败 (可能为新用户或本地无记录): ${loadError}`);
      }
      try {
        const apiResponse = await login({ email, password });
        if (apiResponse.status < 0 || !apiResponse.userID) {
          const errorMessage = apiResponse.message || "Login failed";
          formatAppLog("error", "at U9_domain/U9_1_services/P_2_D_1.ts:71", `UserAuthService.D_1_10: Login failed for ${email}: ${errorMessage}`);
          return new E_1_11(errorMessage);
        } else {
          const userId = apiResponse.userID.toString();
          const authToken = apiResponse.authToken;
          const updatedUser = new T_5_0_0(
            new T_5_0_1(email),
            new T_5_0_2(password),
            new T_5_0_3(userId),
            new T_5_0_4(((_a2 = user == null ? void 0 : user.username) == null ? void 0 : _a2.value) || "default_user"),
            new T_5_0_5(((_b = user == null ? void 0 : user.role) == null ? void 0 : _b.value) || "default_role"),
            new T_5_0_6(authToken),
            new T_5_0_7(((_c = user == null ? void 0 : user.refreshToken) == null ? void 0 : _c.value) || "default_refreshToken"),
            new T_5_0_8(((_d = user == null ? void 0 : user.expiresAt) == null ? void 0 : _d.value) || Date.now() + 24 * 3600 * 1e3),
            new T_5_0_9(rememberMe),
            new T_5_0_10(((_e = user == null ? void 0 : user.firstName) == null ? void 0 : _e.value) || ""),
            new T_5_0_11(((_f = user == null ? void 0 : user.lastName) == null ? void 0 : _f.value) || ""),
            new T_5_0_12(((_g = user == null ? void 0 : user.phoneNumber) == null ? void 0 : _g.value) || ""),
            new T_5_0_13(rememberMe)
          );
          await this.repository.saveAggregate(updatedUser);
          formatAppLog("log", "at U9_domain/U9_1_services/P_2_D_1.ts:94", `UserAuthService.D_1_10: Login successful for ${email}, UserID: ${userId}`);
          if (updatedUser.userId && updatedUser.userId.value) {
            uni.setStorageSync("funtime_user_auth_manual", {
              funTimeID: updatedUser.userId.value,
              authToken: updatedUser.authToken.value,
              expiresAt: updatedUser.expiresAt.value
            });
            formatAppLog("log", "at U9_domain/U9_1_services/P_2_D_1.ts:104", `UserAuthService.D_1_10: 已将认证信息 (funTimeID) 存入本地存储 'auth' key.`);
          }
          return new E_1_10(
            updatedUser.authToken,
            updatedUser.userId,
            updatedUser.username,
            updatedUser.role,
            updatedUser.expiresAt,
            updatedUser.refreshToken
          );
        }
      } catch (error) {
        formatAppLog("error", "at U9_domain/U9_1_services/P_2_D_1.ts:117", `UserAuthService.D_1_10: 邮箱/密码登录请求发生异常:`, error);
        return new E_1_11(error.message || "登录请求发生未知错误。");
      }
    }
  }
  class T_2_0_1 {
    // 存储趣味时间ID（字符串）
    constructor(value) {
      this.value = value;
    }
  }
  class T_2_0_2 {
    // 存储语音选项（字符串数组）
    constructor(value) {
      this.value = value;
    }
  }
  class T_2_0_3 {
    // 存储当前语音（字符串）
    constructor(value) {
      this.value = value;
    }
  }
  class T_2_0_4 {
    // 存储结束分数（整数）
    constructor(value) {
      this.value = value;
    }
  }
  class T_2_0_5 {
    // 存储净胜分数（整数）
    constructor(value) {
      this.value = value;
    }
  }
  class T_2_0_6 {
    // 存储封顶分（整数）
    constructor(value) {
      this.value = value;
    }
  }
  class T_2_0_7 {
    // 存储是否换边（布尔值）
    constructor(value) {
      this.value = value;
    }
  }
  class T_2_0_8 {
    // 存储遮罩层显示时间（整数，单位：毫秒或秒，根据业务设定）
    constructor(value) {
      this.value = value;
    }
  }
  class T_2_0_9 {
    // 存储是否锁定摇杆（布尔值）
    constructor(value) {
      this.value = value;
    }
  }
  class T_2_0_10 {
    // 存储低电量报警百分比（整数）
    constructor(value) {
      this.value = value;
    }
  }
  class T_2_0_0 {
    // 低电量报警百分比
    constructor(funTimeId, voiceOptions, currentVoice, finishScore, netVictoryScore, topScore, needSwapSide, maskDisplayTime, isJoystickLocked, lowPowerAlertPercentage) {
      this.funTimeId = funTimeId;
      this.voiceOptions = voiceOptions;
      this.currentVoice = currentVoice;
      this.finishScore = finishScore;
      this.netVictoryScore = netVictoryScore;
      this.topScore = topScore;
      this.needSwapSide = needSwapSide;
      this.maskDisplayTime = maskDisplayTime;
      this.isJoystickLocked = isJoystickLocked;
      this.lowPowerAlertPercentage = lowPowerAlertPercentage;
    }
    // 静态工厂：生成默认的趣味时间设置
    static createInitialFunTime(funTimeId) {
      return new T_2_0_0(
        new T_2_0_1(funTimeId),
        new T_2_0_2(["USF1", "SPF1", "USM1", "SPM1"]),
        // 默认语音选项
        new T_2_0_3("USF1"),
        // 默认当前语音
        new T_2_0_4(9),
        // 默认 9 分结束
        new T_2_0_5(1),
        // 默认净胜 1 分
        new T_2_0_6(0),
        // 默认封顶分,暂不使用
        new T_2_0_7(false),
        // 默认不换边
        new T_2_0_8(3),
        // 默认遮罩层显示 3
        new T_2_0_9(false),
        // 默认不锁定摇杆
        new T_2_0_10(15)
        // 默认低电量报警阈值 15%
      );
    }
    /**
     * updateFunTimeSettings：批量更新趣味时间设置（保持旧实现）
     * —— 返回新的聚合根实例以维持不可变
     */
    updateFunTimeSettings(voiceOptions, currentVoice, finishScore, netVictoryScore, topScore, needSwapSide, maskDisplayTime, isJoystickLocked, lowPowerAlertPercentage) {
      return new T_2_0_0(
        this.funTimeId,
        // funTimeId 不变
        new T_2_0_2(voiceOptions),
        new T_2_0_3(currentVoice),
        new T_2_0_4(finishScore),
        new T_2_0_5(netVictoryScore),
        new T_2_0_6(topScore),
        new T_2_0_7(needSwapSide),
        new T_2_0_8(maskDisplayTime),
        new T_2_0_9(isJoystickLocked),
        new T_2_0_10(lowPowerAlertPercentage)
      );
    }
    // ------------------------------------------------------------------
    // ⭐ 新增：仅更新“语音选项 + 当前语音”的聚合根方法
    // ------------------------------------------------------------------
    /**
     * updateVoice：更新语音选项与当前语音
     *
     * @param newVoiceOptions - 新的语音选项数组（基础类型 string[]）
     * @param newCurrentVoice - 新的当前语音字符串（基础类型 string）
     *
     * 逻辑：
     *   ① 参数校验（非空）；
     *   ② 使用新的值对象重建 voiceOptions / currentVoice 字段；
     *   ③ 输出调试日志。
     */
    updateVoice(newVoiceOptions, newCurrentVoice) {
      if (!Array.isArray(newVoiceOptions) || newVoiceOptions.length === 0) {
        throw new Error("updateVoice: newVoiceOptions 不能为空");
      }
      if (!(newCurrentVoice == null ? void 0 : newCurrentVoice.trim())) {
        throw new Error("updateVoice: newCurrentVoice 不能为空");
      }
      this.voiceOptions = new T_2_0_2(newVoiceOptions);
      this.currentVoice = new T_2_0_3(newCurrentVoice);
      formatAppLog(
        "log",
        "at U9_domain/U9_2_aggregates/T_2_0_0.ts:146",
        `[T_2_0_0] funTimeId=${this.funTimeId.value} -> voiceOptions 已更新 (${newVoiceOptions.length} 条), currentVoice="${newCurrentVoice}"`
      );
    }
  }
  class T_1_0_1 {
    constructor(value) {
      this.value = value;
    }
  }
  class T_1_0_2 {
    constructor(value) {
      this.value = value;
    }
  }
  class T_1_0_3 {
    constructor(value) {
      this.value = value;
    }
  }
  class T_1_0_4 {
    constructor(value) {
      this.value = value;
    }
  }
  class T_1_0_5 {
    constructor(value) {
      this.value = value;
    }
  }
  class T_1_0_6 {
    constructor(value) {
      this.value = value;
    }
  }
  class T_1_0_7 {
    constructor(value) {
      this.value = value;
    }
  }
  class T_1_0_8 {
    constructor(value) {
      this.value = value;
    }
  }
  class T_1_0_9 {
    constructor(value) {
      this.value = value;
    }
  }
  class T_1_0_10 {
    constructor(value) {
      this.value = value;
    }
  }
  class T_1_0_11 {
    constructor(value) {
      this.value = value;
    }
  }
  class T_1_0_12 {
    constructor(value) {
      this.value = value;
    }
  }
  class T_1_0_13 {
    /**
     * 构造函数
     * @param status 比赛状态（字符串）
     * @param gameEvent 比赛事件（字符串）
     * @param score1 选手1得分（数字）
     * @param score2 选手2得分（数字）
     * @param curServerId 当前发球方队员ID（数字）
     * @param curServerTeam 当前发球方队伍（数字）
     * @param currentServeNumber 当前发球是第几发（数字）
     * @param r1 队伍1右侧队员ID（数字）
     * @param r2 队伍2右侧队员ID（数字）
     * @param inputSequence 当前输入次序（字符串）
     * @param previous 前一个快照（T_1_0_13 或 null），默认为 null
     */
    constructor(status, gameEvent, score1, score2, curServerId, curServerTeam, currentServeNumber, r1, r2, inputSequence, previous = null) {
      this.status = status;
      this.gameEvent = gameEvent;
      this.score1 = score1;
      this.score2 = score2;
      this.curServerId = curServerId;
      this.curServerTeam = curServerTeam;
      this.currentServeNumber = currentServeNumber;
      this.r1 = r1;
      this.r2 = r2;
      this.inputSequence = inputSequence;
      this.previous = previous;
    }
    /**
     * 将当前 T_1_0_13 对象及链式快照转换为纯 JSON 对象，方便缓存存储
     * @returns 返回一个 JSON 对象，包含当前对象所有属性，previous 字段为嵌套的 JSON 对象或 null
     */
    toJSON() {
      return {
        status: this.status,
        gameEvent: this.gameEvent,
        score1: this.score1,
        score2: this.score2,
        curServerId: this.curServerId,
        curServerTeam: this.curServerTeam,
        currentServeNumber: this.currentServeNumber,
        r1: this.r1,
        r2: this.r2,
        inputSequence: this.inputSequence,
        // 如果存在前一个快照，则递归调用 toJSON；否则为 null
        previous: this.previous ? this.previous.toJSON() : null
      };
    }
    /**
     * 静态方法：从 JSON 数据还原 T_1_0_13 对象及其链式结构
     * @param json JSON 对象，必须包含当前对象所有属性，previous 字段可为嵌套 JSON 或 null
     * @returns 返回新创建的 T_1_0_13 对象
     */
    static fromJSON(json) {
      if (!json)
        return null;
      const previous = json.previous ? T_1_0_13.fromJSON(json.previous) : null;
      return new T_1_0_13(
        json.status,
        json.gameEvent,
        json.score1,
        json.score2,
        json.curServerId,
        json.curServerTeam,
        json.currentServeNumber,
        json.r1,
        json.r2,
        json.inputSequence,
        previous
      );
    }
  }
  class T_1_0_14 {
    constructor(value) {
      this.value = value;
    }
  }
  class T_1_0_15 {
    constructor(value) {
      this.value = value;
    }
  }
  class T_1_0_16 {
    constructor(value) {
      this.value = value;
    }
  }
  class T_1_0_17 {
    constructor(value) {
      this.value = value;
    }
  }
  class T_1_0_18 {
    constructor(value) {
      this.value = value;
    }
  }
  class T_0_1_1 {
    constructor(value) {
      this.value = value;
    }
  }
  class T_0_1_2 {
    constructor(value) {
      this.value = value;
    }
  }
  class T_0_1_3 {
    constructor(value) {
      this.value = value;
    }
  }
  class T_0_1_4 {
    constructor(id, name) {
      this.id = id;
      this.name = name;
    }
  }
  class T_0_1_5 {
    constructor(id, name) {
      this.id = id;
      this.name = name;
    }
  }
  class T_0_1_6 {
    // 定义只读属性 value，类型为 string
    constructor(value) {
      this.value = value;
    }
  }
  class T_0_1_7 {
    // 定义只读字符串属性
    constructor(value) {
      this.value = value;
    }
  }
  class T_0_1_8 {
    // 定义只读属性，类型为 string
    constructor(value) {
      this.value = value;
    }
  }
  class T_0_1_9 {
    // 定义只读属性，类型为 string 数组
    constructor(value) {
      this.value = value;
    }
  }
  class T_0_1_0 {
    constructor(t_0_1_1, t_0_1_2, t_0_1_3, t_0_1_4, t_0_1_5, t_0_1_6, t_0_1_7, t_0_1_8, t_0_1_9) {
      this.t_0_1_1 = new T_0_1_1(t_0_1_1);
      this.t_0_1_2 = new T_0_1_2(t_0_1_2);
      this.t_0_1_3 = new T_0_1_3(t_0_1_3);
      this.t_0_1_4 = new T_0_1_4(t_0_1_4.id, t_0_1_4.name);
      this.t_0_1_5 = new T_0_1_5(t_0_1_5.id, t_0_1_5.name);
      this.t_0_1_6 = new T_0_1_6(t_0_1_6);
      this.t_0_1_7 = new T_0_1_7(t_0_1_7);
      this.t_0_1_8 = new T_0_1_8(t_0_1_8);
      this.t_0_1_9 = new T_0_1_9(t_0_1_9);
    }
    /**
     * 静态工厂方法：生成带默认硬编码数据的 T_0_1_0 实例
     */
    static initialize() {
      const teamNames = [
        "Blue Team",
        "Red Team",
        "Black Team",
        "Pink Team",
        "White Team",
        "Orange Team",
        "Team One",
        "Team Two",
        "Team A",
        "Team B"
      ];
      const rightMemberId = 2;
      const teamId = 1;
      const teamName = "Blue Team";
      const member1 = { id: 1, name: "Player One-1" };
      const member2 = { id: 2, name: "Player One-2" };
      const deviceName = "deviceName1";
      const macAddress = "AA:BB:CC:DD:EE:01";
      const connectionMode = "WIFI";
      return new T_0_1_0(
        rightMemberId,
        teamId,
        teamName,
        member1,
        member2,
        deviceName,
        macAddress,
        connectionMode,
        teamNames
      );
    }
  }
  class T_0_2_1 {
    constructor(value) {
      this.value = value;
    }
  }
  class T_0_2_2 {
    constructor(value) {
      this.value = value;
    }
  }
  class T_0_2_3 {
    constructor(value) {
      this.value = value;
    }
  }
  class T_0_2_4 {
    constructor(id, name) {
      this.id = id;
      this.name = name;
    }
  }
  class T_0_2_5 {
    constructor(id, name) {
      this.id = id;
      this.name = name;
    }
  }
  class T_0_2_6 {
    // 定义只读属性，类型为 string
    constructor(value) {
      this.value = value;
    }
  }
  class T_0_2_7 {
    // 定义只读属性，类型为 string
    constructor(value) {
      this.value = value;
    }
  }
  class T_0_2_8 {
    // 定义只读属性，类型为 string
    constructor(value) {
      this.value = value;
    }
  }
  class T_0_2_9 {
    // 定义只读属性，类型为 string 数组
    constructor(value) {
      this.value = value;
    }
  }
  class T_0_2_0 {
    constructor(t_0_2_1, t_0_2_2, t_0_2_3, t_0_2_4, t_0_2_5, t_0_2_6, t_0_2_7, t_0_2_8, t_0_2_9) {
      this.t_0_2_1 = new T_0_2_1(t_0_2_1);
      this.t_0_2_2 = new T_0_2_2(t_0_2_2);
      this.t_0_2_3 = new T_0_2_3(t_0_2_3);
      this.t_0_2_4 = new T_0_2_4(t_0_2_4.id, t_0_2_4.name);
      this.t_0_2_5 = new T_0_2_5(t_0_2_5.id, t_0_2_5.name);
      this.t_0_2_6 = new T_0_2_6(t_0_2_6);
      this.t_0_2_7 = new T_0_2_7(t_0_2_7);
      this.t_0_2_8 = new T_0_2_8(t_0_2_8);
      this.t_0_2_9 = new T_0_2_9(t_0_2_9);
    }
    /**
     * 静态工厂方法：生成带默认硬编码数据的 T_0_2_0 实例
     */
    static initialize() {
      const teamNames = [
        "Red Team",
        "Blue Team",
        "Black Team",
        "Pink Team",
        "White Team",
        "Orange Team",
        "Team One",
        "Team Two",
        "Team A",
        "Team B"
      ];
      const rightMemberId = 4;
      const teamId = 2;
      const teamName = "Red Team";
      const member1 = { id: 3, name: "Player Two-1" };
      const member2 = { id: 4, name: "Player Two-2" };
      const deviceName = "deviceName2";
      const macAddress = "AA:BB:CC:DD:EE:02";
      const connectionMode = "WIFI";
      return new T_0_2_0(
        rightMemberId,
        teamId,
        teamName,
        member1,
        member2,
        deviceName,
        macAddress,
        connectionMode,
        teamNames
      );
    }
  }
  class T_1_0_0 {
    /**
     * 构造函数接受基本数据类型，内部转换成相应的值对象，
     * 同时对外部不暴露值对象。
     * 新增参数 t_1_0_13 用于传入回溯状态；若传入 null，则内部初始化为 new T_1_0_13(null)
     *
     * @param t_1_0_1 比赛ID string
     * @param t_1_0_2 比赛状态 string
     * @param t_1_0_3 选手1得分 number
     * @param t_1_0_4 选手2得分 number
     * @param t_1_0_5 当前输入次序 string
     * @param t_1_0_6 当前发球方队员id number
     * @param t_1_0_7 当前发球方队伍 number
     * @param t_1_0_8 当前语音 string
     * @param t_1_0_9 当前发球是第几发 number
     * @param t_1_0_10 队伍1右侧队员ID number
     * @param t_1_0_11 队伍2右侧队员ID number
     * @param t_1_0_12 比赛事件 string
     * @param t_1_0_13 回溯状态 T_1_0_13 | null
     * @param t_1_0_14 play to number
     * @param t_1_0_15 win by number
     * @param t_1_0_16 语音选项 string[]
     * @param t_1_0_17 是否换边 boolean
     * @param t_1_0_18 是否已经换边 boolean
     * @param team1_t_0_1 队伍1右侧队员ID number
     * @param team1_t_0_2 队伍1ID number
     * @param team1_t_0_3 队伍1名称 string
     * @param team1_t_0_4 队伍1队员1信息 { id: number, name: string }
     * @param team1_t_0_5 队伍1队员2信息 { id: number, name: string }
     * @param team2_t_0_1 队伍2右侧队员ID number
     * @param team2_t_0_2 队伍2ID number
     * @param team2_t_0_3 队伍2名称 string
     * @param team2_t_0_4 队伍2队员1信息 { id: number, name: string }
     * @param team2_t_0_5 队伍2队员2信息 { id: number, name: string }
     */
    constructor(t_1_0_1, t_1_0_2, t_1_0_3, t_1_0_4, t_1_0_5, t_1_0_6, t_1_0_7, t_1_0_8, t_1_0_9, t_1_0_10, t_1_0_11, t_1_0_12, t_1_0_13, t_1_0_14, t_1_0_15, t_1_0_16, t_1_0_17, t_1_0_18, team1_t_0_1, team1_t_0_2, team1_t_0_3, team1_t_0_4, team1_t_0_5, team2_t_0_1, team2_t_0_2, team2_t_0_3, team2_t_0_4, team2_t_0_5) {
      this.t_1_0_1 = new T_1_0_1(t_1_0_1);
      this.t_1_0_2 = new T_1_0_2(t_1_0_2);
      this.t_1_0_3 = new T_1_0_3(t_1_0_3);
      this.t_1_0_4 = new T_1_0_4(t_1_0_4);
      this.t_1_0_5 = new T_1_0_5(t_1_0_5);
      this.t_1_0_6 = new T_1_0_6(t_1_0_6);
      this.t_1_0_7 = new T_1_0_7(t_1_0_7);
      this.t_1_0_8 = new T_1_0_8(t_1_0_8);
      this.t_1_0_9 = new T_1_0_9(t_1_0_9);
      this.t_1_0_10 = new T_1_0_10(t_1_0_10);
      this.t_1_0_11 = new T_1_0_11(t_1_0_11);
      this.t_1_0_12 = new T_1_0_12(t_1_0_12);
      this.t_1_0_13 = t_1_0_13 ? t_1_0_13 : new T_1_0_13(null);
      this.t_1_0_14 = new T_1_0_14(t_1_0_14);
      this.t_1_0_15 = new T_1_0_15(t_1_0_15);
      this.t_1_0_16 = new T_1_0_16(t_1_0_16);
      this.t_1_0_17 = new T_1_0_17(t_1_0_17);
      this.t_1_0_18 = new T_1_0_18(t_1_0_18);
      this.t_0_1_0 = new T_0_1_0(
        team1_t_0_1,
        team1_t_0_2,
        team1_t_0_3,
        team1_t_0_4,
        team1_t_0_5
      );
      this.t_0_2_0 = new T_0_2_0(
        team2_t_0_1,
        team2_t_0_2,
        team2_t_0_3,
        team2_t_0_4,
        team2_t_0_5
      );
    }
  }
  class T_3_0_1 {
    // 构造函数，接收一个 string 类型的 ID
    constructor(value) {
      this.value = value;
    }
  }
  class T_3_0_0 {
    // 聚合根的唯一标识
    /**
     * 构造函数
     * @param t_0_1_0 - 队伍1实体实例
     * @param t_0_2_0 - 队伍2实体实例
     * @param t_3_0_1 - 队伍设备设置ID值对象实例
     */
    constructor(t_0_1_0, t_0_2_0, t_3_0_1) {
      this.t_0_1_0 = t_0_1_0;
      this.t_0_2_0 = t_0_2_0;
      this.t_3_0_1 = t_3_0_1;
    }
    /**
     * 静态工厂方法：生成带默认硬编码数据的 T_3_0_0 实例
     * @param userId - 用于赋值给 T_3_0_1 的字符串 ID
     */
    static initialize(userId) {
      const team1 = T_0_1_0.initialize();
      const team2 = T_0_2_0.initialize();
      const id = new T_3_0_1(userId);
      return new T_3_0_0(team1, team2, id);
    }
    /**
     * 返回队伍1信息列表及当前队伍名称
     * @returns 对象包含:
     *   - team1List: string[]（队伍1信息列表）
     *   - team1Name: string （当前队伍1的名称）
     */
    getTeam1List() {
      return {
        team1List: this.t_0_1_0.t_0_1_9.value,
        team1Name: this.t_0_1_0.t_0_1_3.value
      };
    }
    /**
     * 返回队伍2信息列表及当前队伍名称
     * @returns 对象包含:
     *   - team2List: string[]（队伍2信息列表）
     *   - team2Name: string （当前队伍2的名称）
     */
    getTeam2List() {
      return {
        team2List: this.t_0_2_0.t_0_2_9.value,
        team2Name: this.t_0_2_0.t_0_2_3.value
      };
    }
    /**
     * 将前端下发的队伍信息和设备信息应用到聚合根中
     * @param params 不包含 userId 和 currentDevice
     */
    updateSettings(params) {
      const { team1Info, team2Info, team1Device, team2Device } = params;
      const old1 = this.t_0_1_0;
      const rightMemberId1 = old1.t_0_1_1.value;
      const members1 = [
        { id: old1.t_0_1_4.id, name: old1.t_0_1_4.name },
        { id: old1.t_0_1_5.id, name: old1.t_0_1_5.name }
      ];
      const originalConn1 = old1.t_0_1_8.value;
      const originalList1 = old1.t_0_1_9.value;
      const old2 = this.t_0_2_0;
      const rightMemberId2 = old2.t_0_2_1.value;
      const members2 = [
        { id: old2.t_0_2_4.id, name: old2.t_0_2_4.name },
        { id: old2.t_0_2_5.id, name: old2.t_0_2_5.name }
      ];
      const originalConn2 = old2.t_0_2_8.value;
      const originalList2 = old2.t_0_2_9.value;
      const newTeamId1 = Number(team1Info.teamId);
      const newTeamName1 = team1Info.teamName;
      const newDevName1 = team1Device.deviceName;
      const newMac1 = team1Device.macAddress;
      const newTeamId2 = Number(team2Info.teamId);
      const newTeamName2 = team2Info.teamName;
      const newDevName2 = team2Device.deviceName;
      const newMac2 = team2Device.macAddress;
      this.t_0_1_0 = new T_0_1_0(
        rightMemberId1,
        newTeamId1,
        newTeamName1,
        members1[0],
        members1[1],
        newDevName1,
        newMac1,
        originalConn1,
        originalList1
      );
      this.t_0_2_0 = new T_0_2_0(
        rightMemberId2,
        newTeamId2,
        newTeamName2,
        members2[0],
        members2[1],
        newDevName2,
        newMac2,
        originalConn2,
        originalList2
      );
    }
  }
  class S_1_0_X {
    // 队伍设备设置仓储
    constructor(userRepository, funTimeRepository, matchRepository, teamDeviceRepository) {
      this.userRepository = userRepository;
      this.funTimeRepository = funTimeRepository;
      this.matchRepository = matchRepository;
      this.teamDeviceRepository = teamDeviceRepository;
    }
    async saveAggregate(aggregate) {
      if (aggregate instanceof T_5_0_0) {
        await this.userRepository.saveUserToCache(aggregate);
      } else if (aggregate instanceof T_2_0_0) {
        await this.funTimeRepository.saveFunTimeToCache(aggregate);
      } else if (aggregate instanceof T_1_0_0) {
        await this.matchRepository.saveMatchToCache(aggregate);
      } else if (aggregate instanceof T_3_0_0) {
        await this.teamDeviceRepository.saveTeamDeviceSettingsToCache(aggregate);
      }
    }
    async getAggregate(identifier, clazz) {
      if (clazz === T_5_0_0) {
        return await this.userRepository.getUserByEmailFromCache(identifier);
      } else if (clazz === T_2_0_0) {
        return await this.funTimeRepository.getFunTimeByIdFromCache(identifier);
      } else if (clazz === T_1_0_0) {
        return await this.matchRepository.getMatchByIdFromCache(identifier);
      } else if (clazz === T_3_0_0) {
        return await this.teamDeviceRepository.getTeamDeviceSettingsByIdFromCache(identifier);
      } else {
        throw new Error("Unsupported aggregate class");
      }
    }
  }
  class SimpleCache {
    constructor() {
      this.store = /* @__PURE__ */ new Map();
    }
    get(key) {
      const e = this.store.get(key);
      if (!e)
        return void 0;
      if (e.exp && e.exp < Date.now()) {
        this.store.delete(key);
        return void 0;
      }
      return e.val;
    }
    set(key, value, ttl) {
      this.store.set(key, { val: value, exp: ttl ? Date.now() + ttl * 1e3 : void 0 });
    }
    remove(key) {
      this.store.delete(key);
    }
    clear() {
      this.store.clear();
    }
  }
  const globalCache = new SimpleCache();
  async function getWithCache(key, fetcher, ttl = 60) {
    const hit = globalCache.get(key);
    if (hit !== void 0)
      return hit;
    const fresh = await fetcher();
    globalCache.set(key, fresh, ttl);
    return fresh;
  }
  class S_1_5 {
    constructor() {
      this.storageKeyPrefix = "user_";
    }
    // 私有辅助方法：根据当前环境获取存储项
    getStorageItem(key) {
      if (typeof localStorage !== "undefined") {
        return localStorage.getItem(key);
      } else if (typeof uni !== "undefined" && typeof uni.getStorageSync === "function") {
        try {
          return uni.getStorageSync(key);
        } catch (err) {
          formatAppLog("error", "at U11_cache/S_1_5.ts:32", "S_1_5: 无法获取存储项", key, err);
          return null;
        }
      } else {
        formatAppLog("warn", "at U11_cache/S_1_5.ts:36", "S_1_5: 找不到可用的存储 API。");
        return null;
      }
    }
    // 私有辅助方法：根据当前环境设置存储项
    setStorageItem(key, value) {
      if (typeof localStorage !== "undefined") {
        localStorage.setItem(key, value);
      } else if (typeof uni !== "undefined" && typeof uni.setStorageSync === "function") {
        try {
          uni.setStorageSync(key, value);
        } catch (err) {
          formatAppLog("error", "at U11_cache/S_1_5.ts:49", "S_1_5: 无法设置存储项", key, err);
        }
      } else {
        formatAppLog("warn", "at U11_cache/S_1_5.ts:52", "S_1_5: 找不到可用的存储 API。");
      }
    }
    /**
     * 将用户聚合根实例保存到存储（localStorage 或 uni-app 存储接口）
     * @param user 用户聚合根实例 (T_5_0_0)
     */
    async saveUserToCache(user) {
      const key = this.storageKeyPrefix + user.email.value;
      const userData = JSON.stringify({
        email: user.email.value,
        password: user.password.value,
        userId: user.userId.value,
        username: user.username.value,
        role: user.role.value,
        authToken: user.authToken.value,
        refreshToken: user.refreshToken.value,
        expiresAt: user.expiresAt.value,
        rememberMe: user.rememberMe.value,
        firstName: user.firstName.value,
        lastName: user.lastName.value,
        phoneNumber: user.phoneNumber.value,
        rememberAccountPassword: user.rememberAccountPassword.value
      });
      this.setStorageItem(key, userData);
      formatAppLog("log", "at U11_cache/S_1_5.ts:78", `S_1_5: 已将用户数据存入存储, key=${key}`);
      globalCache.set(key, userData, 30);
      const cachedData = globalCache.get(key);
      if (cachedData) {
        formatAppLog("log", "at U11_cache/S_1_5.ts:85", "S_1_5: 从缓存中读取到的数据:", cachedData);
      } else {
        formatAppLog("warn", "at U11_cache/S_1_5.ts:87", "S_1_5: 尝试从缓存中读取数据但未找到，可能存入失败或键不匹配。");
      }
    }
    /**
     * 根据邮箱从存储中加载用户聚合根实例
     * 先查一级缓存 → miss 时解析存储并写回缓存
     * @param email 用户邮箱（string）
     * @returns 返回 T_5_0_0 实例，如数据不存在则返回 null
     */
    async getUserByEmailFromCache(email) {
      const key = this.storageKeyPrefix + email;
      return getWithCache(
        key,
        async () => {
          const userData = this.getStorageItem(key);
          if (!userData) {
            formatAppLog("warn", "at U11_cache/S_1_5.ts:105", `S_1_5: 存储中未找到 key=${key}`);
            return null;
          }
          try {
            const data = JSON.parse(userData);
            const t_email = new T_5_0_1(data.email);
            const t_password = new T_5_0_2(data.password);
            const t_userId = new T_5_0_3(data.userId);
            const t_username = new T_5_0_4(data.username);
            const t_role = new T_5_0_5(data.role);
            const t_authToken = new T_5_0_6(data.authToken);
            const t_refreshToken = new T_5_0_7(data.refreshToken);
            const t_expiresAt = new T_5_0_8(data.expiresAt);
            const t_rememberMe = new T_5_0_9(data.rememberMe);
            const t_firstName = new T_5_0_10(data.firstName);
            const t_lastName = new T_5_0_11(data.lastName);
            const t_phoneNumber = new T_5_0_12(data.phoneNumber);
            const t_rememberAccountPassword = new T_5_0_13(data.rememberAccountPassword);
            const user = new T_5_0_0(
              t_email,
              t_password,
              t_userId,
              t_username,
              t_role,
              t_authToken,
              t_refreshToken,
              t_expiresAt,
              t_rememberMe,
              t_firstName,
              t_lastName,
              t_phoneNumber,
              t_rememberAccountPassword
            );
            formatAppLog("log", "at U11_cache/S_1_5.ts:140", `S_1_5: 成功从存储解析用户数据, key=${key}`);
            return user;
          } catch (error) {
            formatAppLog("error", "at U11_cache/S_1_5.ts:143", `S_1_5: 解析存储数据失败, key=${key}`, error);
            return null;
          }
        },
        30
        // TTL：30 s；想长期缓存可传 0/undefined
      );
    }
  }
  class RepositoryUtil {
    /**
     * createRepository 创建 S_1_0_X 的实例
     */
    static createRepository() {
      const userRepository = new S_1_5();
      return new S_1_0_X(
        userRepository
        // funTimeRepository,
        // matchRepository,
        // teamDeviceRepository // 新增
      );
    }
  }
  function useLoginService() {
    const repository = RepositoryUtil.createRepository();
    const loginService = new UserAuthService(repository);
    const login2 = async (credentials) => {
      try {
        const domainEvent = await loginService.D_1_10(credentials);
        if (domainEvent instanceof E_1_10) {
          const successResponse = {
            // Use 'any' temporarily for flexibility
            authToken: domainEvent.authToken.value,
            userID: domainEvent.userId.value,
            // Match API response field
            userName: domainEvent.userName.value,
            expirationTime: domainEvent.expirationTime.value,
            refreshToken: domainEvent.refreshToken.value,
            status: 0,
            message: "Login successful"
          };
          return successResponse;
        } else if (domainEvent instanceof E_1_11) {
          return { error: domainEvent.reason };
        } else {
          return { error: "Unknown domain event returned from login service." };
        }
      } catch (e) {
        formatAppLog("error", "at U2_components/P_1/P_1_C_12/P_1_C_12_button_U9_DOMAIN.ts:43", "[Domain] Exception during login service call:", e);
        return { error: e.message || "An unexpected error occurred during login." };
      }
    };
    return {
      login: login2
    };
  }
  async function reportError(payload) {
    formatAppLog("error", "at U7_utils/errorReporter.ts:24", `[Error Reporter] Reporting error for module: ${payload.module}`, payload);
    try {
      await apiClient.post("/App/Error", {
        Module: payload.module,
        ErrorMessage: payload.errorMessage,
        StackTrace: payload.stackTrace || "N/A"
      });
      formatAppLog("log", "at U7_utils/errorReporter.ts:32", "[Error Reporter] Error reported successfully.");
    } catch (error) {
      formatAppLog("error", "at U7_utils/errorReporter.ts:35", "[Error Reporter] Failed to report error to the server:", error);
    }
  }
  function useButtonControl$4(props, emit2, send) {
    const { login: login2 } = useLoginService();
    const handleClick = async () => {
      if (!props.email || !props.password) {
        return;
      }
      send({ type: "LOGIN", data: props });
      try {
        const credentials = {
          email: props.email,
          password: props.password,
          rememberMe: props.rememberMe
        };
        const response = await login2(credentials);
        if ("error" in response) {
          throw new Error(response.error);
        }
        formatAppLog("log", "at U2_components/P_1/P_1_C_12/P_1_C_12_button_control.ts:40", "[Control] Login successful, emitting to parent and sending SUCCESS to FSM.");
        emit2("login-success", response);
        send({ type: "SUCCESS", data: response });
      } catch (error) {
        formatAppLog("error", "at U2_components/P_1/P_1_C_12/P_1_C_12_button_control.ts:45", "[Control] Login failed:", error.message);
        await reportError({
          module: "P_1_C_12_Login",
          errorMessage: error.message,
          stackTrace: error.stack
        });
        send({ type: "FAIL", error: error.message });
      }
    };
    return {
      handleClick
    };
  }
  function useButtonStyle$3() {
    const buttonStyle = vue.computed(() => ({
      position: "absolute",
      left: "12%",
      top: "250px",
      width: "300px",
      height: "40px",
      lineHeight: "40px",
      borderRadius: "50px",
      background: "linear-gradient(180deg, rgba(67,214,215,1) 0%, rgba(17,116,117,1) 100%)",
      color: "rgba(255,255,255,1)",
      fontSize: "20px",
      textAlign: "center",
      fontFamily: "PingFangSC-bold",
      zIndex: 4
    }));
    return {
      buttonStyle
    };
  }
  function getGlobal() {
    if (typeof globalThis !== "undefined") {
      return globalThis;
    }
    if (typeof self !== "undefined") {
      return self;
    }
    if (typeof window !== "undefined") {
      return window;
    }
    if (typeof global !== "undefined") {
      return global;
    }
    {
      formatAppLog("warn", "at node_modules/xstate/dev/dist/xstate-dev.development.esm.js:16", "XState could not find a global object in this environment. Please let the maintainers know and raise an issue here: https://github.com/statelyai/xstate/issues");
    }
  }
  function getDevTools() {
    const w = getGlobal();
    if (w.__xstate__) {
      return w.__xstate__;
    }
    return void 0;
  }
  const devToolsAdapter = (service) => {
    if (typeof window === "undefined") {
      return;
    }
    const devTools = getDevTools();
    if (devTools) {
      devTools.register(service);
    }
  };
  class Mailbox {
    constructor(_process) {
      this._process = _process;
      this._active = false;
      this._current = null;
      this._last = null;
    }
    start() {
      this._active = true;
      this.flush();
    }
    clear() {
      if (this._current) {
        this._current.next = null;
        this._last = this._current;
      }
    }
    enqueue(event) {
      const enqueued = {
        value: event,
        next: null
      };
      if (this._current) {
        this._last.next = enqueued;
        this._last = enqueued;
        return;
      }
      this._current = enqueued;
      this._last = enqueued;
      if (this._active) {
        this.flush();
      }
    }
    flush() {
      while (this._current) {
        const consumed = this._current;
        this._process(consumed.value);
        this._current = consumed.next;
      }
      this._last = null;
    }
  }
  const STATE_DELIMITER = ".";
  const TARGETLESS_KEY = "";
  const NULL_EVENT = "";
  const STATE_IDENTIFIER$1 = "#";
  const WILDCARD = "*";
  const XSTATE_INIT = "xstate.init";
  const XSTATE_STOP = "xstate.stop";
  function createAfterEvent(delayRef, id) {
    return {
      type: `xstate.after.${delayRef}.${id}`
    };
  }
  function createDoneStateEvent(id, output) {
    return {
      type: `xstate.done.state.${id}`,
      output
    };
  }
  function createDoneActorEvent(invokeId, output) {
    return {
      type: `xstate.done.actor.${invokeId}`,
      output,
      actorId: invokeId
    };
  }
  function createErrorActorEvent(id, error) {
    return {
      type: `xstate.error.actor.${id}`,
      error,
      actorId: id
    };
  }
  function createInitEvent(input) {
    return {
      type: XSTATE_INIT,
      input
    };
  }
  function reportUnhandledError(err) {
    setTimeout(() => {
      throw err;
    });
  }
  const symbolObservable = (() => typeof Symbol === "function" && Symbol.observable || "@@observable")();
  function matchesState(parentStateId, childStateId) {
    const parentStateValue = toStateValue(parentStateId);
    const childStateValue = toStateValue(childStateId);
    if (typeof childStateValue === "string") {
      if (typeof parentStateValue === "string") {
        return childStateValue === parentStateValue;
      }
      return false;
    }
    if (typeof parentStateValue === "string") {
      return parentStateValue in childStateValue;
    }
    return Object.keys(parentStateValue).every((key) => {
      if (!(key in childStateValue)) {
        return false;
      }
      return matchesState(parentStateValue[key], childStateValue[key]);
    });
  }
  function toStatePath(stateId) {
    if (isArray(stateId)) {
      return stateId;
    }
    const result = [];
    let segment = "";
    for (let i = 0; i < stateId.length; i++) {
      const char = stateId.charCodeAt(i);
      switch (char) {
        case 92:
          segment += stateId[i + 1];
          i++;
          continue;
        case 46:
          result.push(segment);
          segment = "";
          continue;
      }
      segment += stateId[i];
    }
    result.push(segment);
    return result;
  }
  function toStateValue(stateValue) {
    if (isMachineSnapshot(stateValue)) {
      return stateValue.value;
    }
    if (typeof stateValue !== "string") {
      return stateValue;
    }
    const statePath = toStatePath(stateValue);
    return pathToStateValue(statePath);
  }
  function pathToStateValue(statePath) {
    if (statePath.length === 1) {
      return statePath[0];
    }
    const value = {};
    let marker = value;
    for (let i = 0; i < statePath.length - 1; i++) {
      if (i === statePath.length - 2) {
        marker[statePath[i]] = statePath[i + 1];
      } else {
        const previous = marker;
        marker = {};
        previous[statePath[i]] = marker;
      }
    }
    return value;
  }
  function mapValues(collection, iteratee) {
    const result = {};
    const collectionKeys = Object.keys(collection);
    for (let i = 0; i < collectionKeys.length; i++) {
      const key = collectionKeys[i];
      result[key] = iteratee(collection[key], key, collection, i);
    }
    return result;
  }
  function toArrayStrict(value) {
    if (isArray(value)) {
      return value;
    }
    return [value];
  }
  function toArray(value) {
    if (value === void 0) {
      return [];
    }
    return toArrayStrict(value);
  }
  function resolveOutput(mapper, context, event, self2) {
    if (typeof mapper === "function") {
      return mapper({
        context,
        event,
        self: self2
      });
    }
    if (!!mapper && typeof mapper === "object" && Object.values(mapper).some((val) => typeof val === "function")) {
      formatAppLog("warn", "at node_modules/xstate/dist/raise-78b8dcb8.development.esm.js:237", `Dynamically mapping values to individual properties is deprecated. Use a single function that returns the mapped object instead.
Found object containing properties whose values are possibly mapping functions: ${Object.entries(mapper).filter(([, value]) => typeof value === "function").map(([key, value]) => `
 - ${key}: ${value.toString().replace(/\n\s*/g, "")}`).join("")}`);
    }
    return mapper;
  }
  function isArray(value) {
    return Array.isArray(value);
  }
  function isErrorActorEvent(event) {
    return event.type.startsWith("xstate.error.actor");
  }
  function toTransitionConfigArray(configLike) {
    return toArrayStrict(configLike).map((transitionLike) => {
      if (typeof transitionLike === "undefined" || typeof transitionLike === "string") {
        return {
          target: transitionLike
        };
      }
      return transitionLike;
    });
  }
  function normalizeTarget(target) {
    if (target === void 0 || target === TARGETLESS_KEY) {
      return void 0;
    }
    return toArray(target);
  }
  function toObserver(nextHandler, errorHandler, completionHandler) {
    var _a2, _b, _c;
    const isObserver = typeof nextHandler === "object";
    const self2 = isObserver ? nextHandler : void 0;
    return {
      next: (_a2 = isObserver ? nextHandler.next : nextHandler) == null ? void 0 : _a2.bind(self2),
      error: (_b = isObserver ? nextHandler.error : errorHandler) == null ? void 0 : _b.bind(self2),
      complete: (_c = isObserver ? nextHandler.complete : completionHandler) == null ? void 0 : _c.bind(self2)
    };
  }
  function createInvokeId(stateNodeId, index) {
    return `${index}.${stateNodeId}`;
  }
  function resolveReferencedActor(machine, src) {
    const match = src.match(/^xstate\.invoke\.(\d+)\.(.*)/);
    if (!match) {
      return machine.implementations.actors[src];
    }
    const [, indexStr, nodeId] = match;
    const node = machine.getStateNodeById(nodeId);
    const invokeConfig = node.config.invoke;
    return (Array.isArray(invokeConfig) ? invokeConfig[indexStr] : invokeConfig).src;
  }
  function createScheduledEventId(actorRef, id) {
    return `${actorRef.sessionId}.${id}`;
  }
  let idCounter = 0;
  function createSystem(rootActor, options) {
    const children = /* @__PURE__ */ new Map();
    const keyedActors = /* @__PURE__ */ new Map();
    const reverseKeyedActors = /* @__PURE__ */ new WeakMap();
    const inspectionObservers = /* @__PURE__ */ new Set();
    const timerMap = {};
    const {
      clock,
      logger
    } = options;
    const scheduler = {
      schedule: (source, target, event, delay, id = Math.random().toString(36).slice(2)) => {
        const scheduledEvent = {
          source,
          target,
          event,
          delay,
          id,
          startedAt: Date.now()
        };
        const scheduledEventId = createScheduledEventId(source, id);
        system._snapshot._scheduledEvents[scheduledEventId] = scheduledEvent;
        const timeout = clock.setTimeout(() => {
          delete timerMap[scheduledEventId];
          delete system._snapshot._scheduledEvents[scheduledEventId];
          system._relay(source, target, event);
        }, delay);
        timerMap[scheduledEventId] = timeout;
      },
      cancel: (source, id) => {
        const scheduledEventId = createScheduledEventId(source, id);
        const timeout = timerMap[scheduledEventId];
        delete timerMap[scheduledEventId];
        delete system._snapshot._scheduledEvents[scheduledEventId];
        if (timeout !== void 0) {
          clock.clearTimeout(timeout);
        }
      },
      cancelAll: (actorRef) => {
        for (const scheduledEventId in system._snapshot._scheduledEvents) {
          const scheduledEvent = system._snapshot._scheduledEvents[scheduledEventId];
          if (scheduledEvent.source === actorRef) {
            scheduler.cancel(actorRef, scheduledEvent.id);
          }
        }
      }
    };
    const sendInspectionEvent = (event) => {
      if (!inspectionObservers.size) {
        return;
      }
      const resolvedInspectionEvent = {
        ...event,
        rootId: rootActor.sessionId
      };
      inspectionObservers.forEach((observer) => {
        var _a2;
        return (_a2 = observer.next) == null ? void 0 : _a2.call(observer, resolvedInspectionEvent);
      });
    };
    const system = {
      _snapshot: {
        _scheduledEvents: ((options == null ? void 0 : options.snapshot) && options.snapshot.scheduler) ?? {}
      },
      _bookId: () => `x:${idCounter++}`,
      _register: (sessionId, actorRef) => {
        children.set(sessionId, actorRef);
        return sessionId;
      },
      _unregister: (actorRef) => {
        children.delete(actorRef.sessionId);
        const systemId = reverseKeyedActors.get(actorRef);
        if (systemId !== void 0) {
          keyedActors.delete(systemId);
          reverseKeyedActors.delete(actorRef);
        }
      },
      get: (systemId) => {
        return keyedActors.get(systemId);
      },
      _set: (systemId, actorRef) => {
        const existing = keyedActors.get(systemId);
        if (existing && existing !== actorRef) {
          throw new Error(`Actor with system ID '${systemId}' already exists.`);
        }
        keyedActors.set(systemId, actorRef);
        reverseKeyedActors.set(actorRef, systemId);
      },
      inspect: (observerOrFn) => {
        const observer = toObserver(observerOrFn);
        inspectionObservers.add(observer);
        return {
          unsubscribe() {
            inspectionObservers.delete(observer);
          }
        };
      },
      _sendInspectionEvent: sendInspectionEvent,
      _relay: (source, target, event) => {
        system._sendInspectionEvent({
          type: "@xstate.event",
          sourceRef: source,
          actorRef: target,
          event
        });
        target._send(event);
      },
      scheduler,
      getSnapshot: () => {
        return {
          _scheduledEvents: {
            ...system._snapshot._scheduledEvents
          }
        };
      },
      start: () => {
        const scheduledEvents = system._snapshot._scheduledEvents;
        system._snapshot._scheduledEvents = {};
        for (const scheduledId in scheduledEvents) {
          const {
            source,
            target,
            event,
            delay,
            id
          } = scheduledEvents[scheduledId];
          scheduler.schedule(source, target, event, delay, id);
        }
      },
      _clock: clock,
      _logger: logger
    };
    return system;
  }
  let executingCustomAction = false;
  const $$ACTOR_TYPE = 1;
  let ProcessingStatus = /* @__PURE__ */ function(ProcessingStatus2) {
    ProcessingStatus2[ProcessingStatus2["NotStarted"] = 0] = "NotStarted";
    ProcessingStatus2[ProcessingStatus2["Running"] = 1] = "Running";
    ProcessingStatus2[ProcessingStatus2["Stopped"] = 2] = "Stopped";
    return ProcessingStatus2;
  }({});
  const defaultOptions = {
    clock: {
      setTimeout: (fn, ms) => {
        return setTimeout(fn, ms);
      },
      clearTimeout: (id) => {
        return clearTimeout(id);
      }
    },
    logger: console.log.bind(console),
    devTools: false
  };
  class Actor {
    /**
     * Creates a new actor instance for the given logic with the provided options,
     * if any.
     *
     * @param logic The logic to create an actor from
     * @param options Actor options
     */
    constructor(logic, options) {
      this.logic = logic;
      this._snapshot = void 0;
      this.clock = void 0;
      this.options = void 0;
      this.id = void 0;
      this.mailbox = new Mailbox(this._process.bind(this));
      this.observers = /* @__PURE__ */ new Set();
      this.eventListeners = /* @__PURE__ */ new Map();
      this.logger = void 0;
      this._processingStatus = ProcessingStatus.NotStarted;
      this._parent = void 0;
      this._syncSnapshot = void 0;
      this.ref = void 0;
      this._actorScope = void 0;
      this._systemId = void 0;
      this.sessionId = void 0;
      this.system = void 0;
      this._doneEvent = void 0;
      this.src = void 0;
      this._deferred = [];
      const resolvedOptions = {
        ...defaultOptions,
        ...options
      };
      const {
        clock,
        logger,
        parent,
        syncSnapshot,
        id,
        systemId,
        inspect
      } = resolvedOptions;
      this.system = parent ? parent.system : createSystem(this, {
        clock,
        logger
      });
      if (inspect && !parent) {
        this.system.inspect(toObserver(inspect));
      }
      this.sessionId = this.system._bookId();
      this.id = id ?? this.sessionId;
      this.logger = (options == null ? void 0 : options.logger) ?? this.system._logger;
      this.clock = (options == null ? void 0 : options.clock) ?? this.system._clock;
      this._parent = parent;
      this._syncSnapshot = syncSnapshot;
      this.options = resolvedOptions;
      this.src = resolvedOptions.src ?? logic;
      this.ref = this;
      this._actorScope = {
        self: this,
        id: this.id,
        sessionId: this.sessionId,
        logger: this.logger,
        defer: (fn) => {
          this._deferred.push(fn);
        },
        system: this.system,
        stopChild: (child) => {
          if (child._parent !== this) {
            throw new Error(`Cannot stop child actor ${child.id} of ${this.id} because it is not a child`);
          }
          child._stop();
        },
        emit: (emittedEvent) => {
          const listeners = this.eventListeners.get(emittedEvent.type);
          const wildcardListener = this.eventListeners.get("*");
          if (!listeners && !wildcardListener) {
            return;
          }
          const allListeners = [...listeners ? listeners.values() : [], ...wildcardListener ? wildcardListener.values() : []];
          for (const handler of allListeners) {
            handler(emittedEvent);
          }
        },
        actionExecutor: (action) => {
          const exec = () => {
            this._actorScope.system._sendInspectionEvent({
              type: "@xstate.action",
              actorRef: this,
              action: {
                type: action.type,
                params: action.params
              }
            });
            if (!action.exec) {
              return;
            }
            const saveExecutingCustomAction = executingCustomAction;
            try {
              executingCustomAction = true;
              action.exec(action.info, action.params);
            } finally {
              executingCustomAction = saveExecutingCustomAction;
            }
          };
          if (this._processingStatus === ProcessingStatus.Running) {
            exec();
          } else {
            this._deferred.push(exec);
          }
        }
      };
      this.send = this.send.bind(this);
      this.system._sendInspectionEvent({
        type: "@xstate.actor",
        actorRef: this
      });
      if (systemId) {
        this._systemId = systemId;
        this.system._set(systemId, this);
      }
      this._initState((options == null ? void 0 : options.snapshot) ?? (options == null ? void 0 : options.state));
      if (systemId && this._snapshot.status !== "active") {
        this.system._unregister(this);
      }
    }
    _initState(persistedState) {
      var _a2;
      try {
        this._snapshot = persistedState ? this.logic.restoreSnapshot ? this.logic.restoreSnapshot(persistedState, this._actorScope) : persistedState : this.logic.getInitialSnapshot(this._actorScope, (_a2 = this.options) == null ? void 0 : _a2.input);
      } catch (err) {
        this._snapshot = {
          status: "error",
          output: void 0,
          error: err
        };
      }
    }
    update(snapshot, event) {
      var _a2, _b;
      this._snapshot = snapshot;
      let deferredFn;
      while (deferredFn = this._deferred.shift()) {
        try {
          deferredFn();
        } catch (err) {
          this._deferred.length = 0;
          this._snapshot = {
            ...snapshot,
            status: "error",
            error: err
          };
        }
      }
      switch (this._snapshot.status) {
        case "active":
          for (const observer of this.observers) {
            try {
              (_a2 = observer.next) == null ? void 0 : _a2.call(observer, snapshot);
            } catch (err) {
              reportUnhandledError(err);
            }
          }
          break;
        case "done":
          for (const observer of this.observers) {
            try {
              (_b = observer.next) == null ? void 0 : _b.call(observer, snapshot);
            } catch (err) {
              reportUnhandledError(err);
            }
          }
          this._stopProcedure();
          this._complete();
          this._doneEvent = createDoneActorEvent(this.id, this._snapshot.output);
          if (this._parent) {
            this.system._relay(this, this._parent, this._doneEvent);
          }
          break;
        case "error":
          this._error(this._snapshot.error);
          break;
      }
      this.system._sendInspectionEvent({
        type: "@xstate.snapshot",
        actorRef: this,
        event,
        snapshot
      });
    }
    /**
     * Subscribe an observer to an actor’s snapshot values.
     *
     * @remarks
     * The observer will receive the actor’s snapshot value when it is emitted.
     * The observer can be:
     *
     * - A plain function that receives the latest snapshot, or
     * - An observer object whose `.next(snapshot)` method receives the latest
     *   snapshot
     *
     * @example
     *
     * ```ts
     * // Observer as a plain function
     * const subscription = actor.subscribe((snapshot) => {
     *   __f__('log','at node_modules/xstate/dist/raise-78b8dcb8.development.esm.js:694',snapshot);
     * });
     * ```
     *
     * @example
     *
     * ```ts
     * // Observer as an object
     * const subscription = actor.subscribe({
     *   next(snapshot) {
     *     __f__('log','at node_modules/xstate/dist/raise-78b8dcb8.development.esm.js:704',snapshot);
     *   },
     *   error(err) {
     *     // ...
     *   },
     *   complete() {
     *     // ...
     *   }
     * });
     * ```
     *
     * The return value of `actor.subscribe(observer)` is a subscription object
     * that has an `.unsubscribe()` method. You can call
     * `subscription.unsubscribe()` to unsubscribe the observer:
     *
     * @example
     *
     * ```ts
     * const subscription = actor.subscribe((snapshot) => {
     *   // ...
     * });
     *
     * // Unsubscribe the observer
     * subscription.unsubscribe();
     * ```
     *
     * When the actor is stopped, all of its observers will automatically be
     * unsubscribed.
     *
     * @param observer - Either a plain function that receives the latest
     *   snapshot, or an observer object whose `.next(snapshot)` method receives
     *   the latest snapshot
     */
    subscribe(nextListenerOrObserver, errorListener, completeListener) {
      var _a2;
      const observer = toObserver(nextListenerOrObserver, errorListener, completeListener);
      if (this._processingStatus !== ProcessingStatus.Stopped) {
        this.observers.add(observer);
      } else {
        switch (this._snapshot.status) {
          case "done":
            try {
              (_a2 = observer.complete) == null ? void 0 : _a2.call(observer);
            } catch (err) {
              reportUnhandledError(err);
            }
            break;
          case "error": {
            const err = this._snapshot.error;
            if (!observer.error) {
              reportUnhandledError(err);
            } else {
              try {
                observer.error(err);
              } catch (err2) {
                reportUnhandledError(err2);
              }
            }
            break;
          }
        }
      }
      return {
        unsubscribe: () => {
          this.observers.delete(observer);
        }
      };
    }
    on(type, handler) {
      let listeners = this.eventListeners.get(type);
      if (!listeners) {
        listeners = /* @__PURE__ */ new Set();
        this.eventListeners.set(type, listeners);
      }
      const wrappedHandler = handler.bind(void 0);
      listeners.add(wrappedHandler);
      return {
        unsubscribe: () => {
          listeners.delete(wrappedHandler);
        }
      };
    }
    /** Starts the Actor from the initial state */
    start() {
      if (this._processingStatus === ProcessingStatus.Running) {
        return this;
      }
      if (this._syncSnapshot) {
        this.subscribe({
          next: (snapshot) => {
            if (snapshot.status === "active") {
              this.system._relay(this, this._parent, {
                type: `xstate.snapshot.${this.id}`,
                snapshot
              });
            }
          },
          error: () => {
          }
        });
      }
      this.system._register(this.sessionId, this);
      if (this._systemId) {
        this.system._set(this._systemId, this);
      }
      this._processingStatus = ProcessingStatus.Running;
      const initEvent = createInitEvent(this.options.input);
      this.system._sendInspectionEvent({
        type: "@xstate.event",
        sourceRef: this._parent,
        actorRef: this,
        event: initEvent
      });
      const status = this._snapshot.status;
      switch (status) {
        case "done":
          this.update(this._snapshot, initEvent);
          return this;
        case "error":
          this._error(this._snapshot.error);
          return this;
      }
      if (!this._parent) {
        this.system.start();
      }
      if (this.logic.start) {
        try {
          this.logic.start(this._snapshot, this._actorScope);
        } catch (err) {
          this._snapshot = {
            ...this._snapshot,
            status: "error",
            error: err
          };
          this._error(err);
          return this;
        }
      }
      this.update(this._snapshot, initEvent);
      if (this.options.devTools) {
        this.attachDevTools();
      }
      this.mailbox.start();
      return this;
    }
    _process(event) {
      let nextState;
      let caughtError;
      try {
        nextState = this.logic.transition(this._snapshot, event, this._actorScope);
      } catch (err) {
        caughtError = {
          err
        };
      }
      if (caughtError) {
        const {
          err
        } = caughtError;
        this._snapshot = {
          ...this._snapshot,
          status: "error",
          error: err
        };
        this._error(err);
        return;
      }
      this.update(nextState, event);
      if (event.type === XSTATE_STOP) {
        this._stopProcedure();
        this._complete();
      }
    }
    _stop() {
      if (this._processingStatus === ProcessingStatus.Stopped) {
        return this;
      }
      this.mailbox.clear();
      if (this._processingStatus === ProcessingStatus.NotStarted) {
        this._processingStatus = ProcessingStatus.Stopped;
        return this;
      }
      this.mailbox.enqueue({
        type: XSTATE_STOP
      });
      return this;
    }
    /** Stops the Actor and unsubscribe all listeners. */
    stop() {
      if (this._parent) {
        throw new Error("A non-root actor cannot be stopped directly.");
      }
      return this._stop();
    }
    _complete() {
      var _a2;
      for (const observer of this.observers) {
        try {
          (_a2 = observer.complete) == null ? void 0 : _a2.call(observer);
        } catch (err) {
          reportUnhandledError(err);
        }
      }
      this.observers.clear();
    }
    _reportError(err) {
      if (!this.observers.size) {
        if (!this._parent) {
          reportUnhandledError(err);
        }
        return;
      }
      let reportError2 = false;
      for (const observer of this.observers) {
        const errorListener = observer.error;
        reportError2 || (reportError2 = !errorListener);
        try {
          errorListener == null ? void 0 : errorListener(err);
        } catch (err2) {
          reportUnhandledError(err2);
        }
      }
      this.observers.clear();
      if (reportError2) {
        reportUnhandledError(err);
      }
    }
    _error(err) {
      this._stopProcedure();
      this._reportError(err);
      if (this._parent) {
        this.system._relay(this, this._parent, createErrorActorEvent(this.id, err));
      }
    }
    // TODO: atm children don't belong entirely to the actor so
    // in a way - it's not even super aware of them
    // so we can't stop them from here but we really should!
    // right now, they are being stopped within the machine's transition
    // but that could throw and leave us with "orphaned" active actors
    _stopProcedure() {
      if (this._processingStatus !== ProcessingStatus.Running) {
        return this;
      }
      this.system.scheduler.cancelAll(this);
      this.mailbox.clear();
      this.mailbox = new Mailbox(this._process.bind(this));
      this._processingStatus = ProcessingStatus.Stopped;
      this.system._unregister(this);
      return this;
    }
    /** @internal */
    _send(event) {
      if (this._processingStatus === ProcessingStatus.Stopped) {
        {
          const eventString = JSON.stringify(event);
          formatAppLog("warn", "at node_modules/xstate/dist/raise-78b8dcb8.development.esm.js:982", `Event "${event.type}" was sent to stopped actor "${this.id} (${this.sessionId})". This actor has already reached its final state, and will not transition.
Event: ${eventString}`);
        }
        return;
      }
      this.mailbox.enqueue(event);
    }
    /**
     * Sends an event to the running Actor to trigger a transition.
     *
     * @param event The event to send
     */
    send(event) {
      if (typeof event === "string") {
        throw new Error(`Only event objects may be sent to actors; use .send({ type: "${event}" }) instead`);
      }
      this.system._relay(void 0, this, event);
    }
    attachDevTools() {
      const {
        devTools
      } = this.options;
      if (devTools) {
        const resolvedDevToolsAdapter = typeof devTools === "function" ? devTools : devToolsAdapter;
        resolvedDevToolsAdapter(this);
      }
    }
    toJSON() {
      return {
        xstate$$type: $$ACTOR_TYPE,
        id: this.id
      };
    }
    /**
     * Obtain the internal state of the actor, which can be persisted.
     *
     * @remarks
     * The internal state can be persisted from any actor, not only machines.
     *
     * Note that the persisted state is not the same as the snapshot from
     * {@link Actor.getSnapshot}. Persisted state represents the internal state of
     * the actor, while snapshots represent the actor's last emitted value.
     *
     * Can be restored with {@link ActorOptions.state}
     * @see https://stately.ai/docs/persistence
     */
    getPersistedSnapshot(options) {
      return this.logic.getPersistedSnapshot(this._snapshot, options);
    }
    [symbolObservable]() {
      return this;
    }
    /**
     * Read an actor’s snapshot synchronously.
     *
     * @remarks
     * The snapshot represent an actor's last emitted value.
     *
     * When an actor receives an event, its internal state may change. An actor
     * may emit a snapshot when a state transition occurs.
     *
     * Note that some actors, such as callback actors generated with
     * `fromCallback`, will not emit snapshots.
     * @see {@link Actor.subscribe} to subscribe to an actor’s snapshot values.
     * @see {@link Actor.getPersistedSnapshot} to persist the internal state of an actor (which is more than just a snapshot).
     */
    getSnapshot() {
      if (!this._snapshot) {
        throw new Error(`Snapshot can't be read while the actor initializes itself`);
      }
      return this._snapshot;
    }
  }
  function createActor(logic, ...[options]) {
    return new Actor(logic, options);
  }
  function resolveCancel(_, snapshot, actionArgs, actionParams, {
    sendId
  }) {
    const resolvedSendId = typeof sendId === "function" ? sendId(actionArgs, actionParams) : sendId;
    return [snapshot, {
      sendId: resolvedSendId
    }, void 0];
  }
  function executeCancel(actorScope, params) {
    actorScope.defer(() => {
      actorScope.system.scheduler.cancel(actorScope.self, params.sendId);
    });
  }
  function cancel(sendId) {
    function cancel2(_args, _params) {
      {
        throw new Error(`This isn't supposed to be called`);
      }
    }
    cancel2.type = "xstate.cancel";
    cancel2.sendId = sendId;
    cancel2.resolve = resolveCancel;
    cancel2.execute = executeCancel;
    return cancel2;
  }
  function resolveSpawn(actorScope, snapshot, actionArgs, _actionParams, {
    id,
    systemId,
    src,
    input,
    syncSnapshot
  }) {
    const logic = typeof src === "string" ? resolveReferencedActor(snapshot.machine, src) : src;
    const resolvedId = typeof id === "function" ? id(actionArgs) : id;
    let actorRef;
    let resolvedInput = void 0;
    if (logic) {
      resolvedInput = typeof input === "function" ? input({
        context: snapshot.context,
        event: actionArgs.event,
        self: actorScope.self
      }) : input;
      actorRef = createActor(logic, {
        id: resolvedId,
        src,
        parent: actorScope.self,
        syncSnapshot,
        systemId,
        input: resolvedInput
      });
    }
    if (!actorRef) {
      formatAppLog(
        "warn",
        "at node_modules/xstate/dist/raise-78b8dcb8.development.esm.js:1199",
        // eslint-disable-next-line @typescript-eslint/restrict-template-expressions,@typescript-eslint/no-base-to-string
        `Actor type '${src}' not found in machine '${actorScope.id}'.`
      );
    }
    return [cloneMachineSnapshot(snapshot, {
      children: {
        ...snapshot.children,
        [resolvedId]: actorRef
      }
    }), {
      id,
      systemId,
      actorRef,
      src,
      input: resolvedInput
    }, void 0];
  }
  function executeSpawn(actorScope, {
    actorRef
  }) {
    if (!actorRef) {
      return;
    }
    actorScope.defer(() => {
      if (actorRef._processingStatus === ProcessingStatus.Stopped) {
        return;
      }
      actorRef.start();
    });
  }
  function spawnChild(...[src, {
    id,
    systemId,
    input,
    syncSnapshot = false
  } = {}]) {
    function spawnChild2(_args, _params) {
      {
        throw new Error(`This isn't supposed to be called`);
      }
    }
    spawnChild2.type = "xstate.spawnChild";
    spawnChild2.id = id;
    spawnChild2.systemId = systemId;
    spawnChild2.src = src;
    spawnChild2.input = input;
    spawnChild2.syncSnapshot = syncSnapshot;
    spawnChild2.resolve = resolveSpawn;
    spawnChild2.execute = executeSpawn;
    return spawnChild2;
  }
  function resolveStop(_, snapshot, args, actionParams, {
    actorRef
  }) {
    const actorRefOrString = typeof actorRef === "function" ? actorRef(args, actionParams) : actorRef;
    const resolvedActorRef = typeof actorRefOrString === "string" ? snapshot.children[actorRefOrString] : actorRefOrString;
    let children = snapshot.children;
    if (resolvedActorRef) {
      children = {
        ...children
      };
      delete children[resolvedActorRef.id];
    }
    return [cloneMachineSnapshot(snapshot, {
      children
    }), resolvedActorRef, void 0];
  }
  function executeStop(actorScope, actorRef) {
    if (!actorRef) {
      return;
    }
    actorScope.system._unregister(actorRef);
    if (actorRef._processingStatus !== ProcessingStatus.Running) {
      actorScope.stopChild(actorRef);
      return;
    }
    actorScope.defer(() => {
      actorScope.stopChild(actorRef);
    });
  }
  function stopChild(actorRef) {
    function stop(_args, _params) {
      {
        throw new Error(`This isn't supposed to be called`);
      }
    }
    stop.type = "xstate.stopChild";
    stop.actorRef = actorRef;
    stop.resolve = resolveStop;
    stop.execute = executeStop;
    return stop;
  }
  function evaluateGuard(guard, context, event, snapshot) {
    const {
      machine
    } = snapshot;
    const isInline = typeof guard === "function";
    const resolved = isInline ? guard : machine.implementations.guards[typeof guard === "string" ? guard : guard.type];
    if (!isInline && !resolved) {
      throw new Error(`Guard '${typeof guard === "string" ? guard : guard.type}' is not implemented.'.`);
    }
    if (typeof resolved !== "function") {
      return evaluateGuard(resolved, context, event, snapshot);
    }
    const guardArgs = {
      context,
      event
    };
    const guardParams = isInline || typeof guard === "string" ? void 0 : "params" in guard ? typeof guard.params === "function" ? guard.params({
      context,
      event
    }) : guard.params : void 0;
    if (!("check" in resolved)) {
      return resolved(guardArgs, guardParams);
    }
    const builtinGuard = resolved;
    return builtinGuard.check(
      snapshot,
      guardArgs,
      resolved
      // this holds all params
    );
  }
  const isAtomicStateNode = (stateNode) => stateNode.type === "atomic" || stateNode.type === "final";
  function getChildren(stateNode) {
    return Object.values(stateNode.states).filter((sn) => sn.type !== "history");
  }
  function getProperAncestors(stateNode, toStateNode) {
    const ancestors = [];
    if (toStateNode === stateNode) {
      return ancestors;
    }
    let m = stateNode.parent;
    while (m && m !== toStateNode) {
      ancestors.push(m);
      m = m.parent;
    }
    return ancestors;
  }
  function getAllStateNodes(stateNodes) {
    const nodeSet = new Set(stateNodes);
    const adjList = getAdjList(nodeSet);
    for (const s of nodeSet) {
      if (s.type === "compound" && (!adjList.get(s) || !adjList.get(s).length)) {
        getInitialStateNodesWithTheirAncestors(s).forEach((sn) => nodeSet.add(sn));
      } else {
        if (s.type === "parallel") {
          for (const child of getChildren(s)) {
            if (child.type === "history") {
              continue;
            }
            if (!nodeSet.has(child)) {
              const initialStates = getInitialStateNodesWithTheirAncestors(child);
              for (const initialStateNode of initialStates) {
                nodeSet.add(initialStateNode);
              }
            }
          }
        }
      }
    }
    for (const s of nodeSet) {
      let m = s.parent;
      while (m) {
        nodeSet.add(m);
        m = m.parent;
      }
    }
    return nodeSet;
  }
  function getValueFromAdj(baseNode, adjList) {
    const childStateNodes = adjList.get(baseNode);
    if (!childStateNodes) {
      return {};
    }
    if (baseNode.type === "compound") {
      const childStateNode = childStateNodes[0];
      if (childStateNode) {
        if (isAtomicStateNode(childStateNode)) {
          return childStateNode.key;
        }
      } else {
        return {};
      }
    }
    const stateValue = {};
    for (const childStateNode of childStateNodes) {
      stateValue[childStateNode.key] = getValueFromAdj(childStateNode, adjList);
    }
    return stateValue;
  }
  function getAdjList(stateNodes) {
    const adjList = /* @__PURE__ */ new Map();
    for (const s of stateNodes) {
      if (!adjList.has(s)) {
        adjList.set(s, []);
      }
      if (s.parent) {
        if (!adjList.has(s.parent)) {
          adjList.set(s.parent, []);
        }
        adjList.get(s.parent).push(s);
      }
    }
    return adjList;
  }
  function getStateValue(rootNode, stateNodes) {
    const config = getAllStateNodes(stateNodes);
    return getValueFromAdj(rootNode, getAdjList(config));
  }
  function isInFinalState(stateNodeSet, stateNode) {
    if (stateNode.type === "compound") {
      return getChildren(stateNode).some((s) => s.type === "final" && stateNodeSet.has(s));
    }
    if (stateNode.type === "parallel") {
      return getChildren(stateNode).every((sn) => isInFinalState(stateNodeSet, sn));
    }
    return stateNode.type === "final";
  }
  const isStateId = (str) => str[0] === STATE_IDENTIFIER$1;
  function getCandidates(stateNode, receivedEventType) {
    const candidates = stateNode.transitions.get(receivedEventType) || [...stateNode.transitions.keys()].filter((eventDescriptor) => {
      if (eventDescriptor === WILDCARD) {
        return true;
      }
      if (!eventDescriptor.endsWith(".*")) {
        return false;
      }
      if (/.*\*.+/.test(eventDescriptor)) {
        formatAppLog("warn", "at node_modules/xstate/dist/raise-78b8dcb8.development.esm.js:1628", `Wildcards can only be the last token of an event descriptor (e.g., "event.*") or the entire event descriptor ("*"). Check the "${eventDescriptor}" event.`);
      }
      const partialEventTokens = eventDescriptor.split(".");
      const eventTokens = receivedEventType.split(".");
      for (let tokenIndex = 0; tokenIndex < partialEventTokens.length; tokenIndex++) {
        const partialEventToken = partialEventTokens[tokenIndex];
        const eventToken = eventTokens[tokenIndex];
        if (partialEventToken === "*") {
          const isLastToken = tokenIndex === partialEventTokens.length - 1;
          if (!isLastToken) {
            formatAppLog("warn", "at node_modules/xstate/dist/raise-78b8dcb8.development.esm.js:1638", `Infix wildcards in transition events are not allowed. Check the "${eventDescriptor}" transition.`);
          }
          return isLastToken;
        }
        if (partialEventToken !== eventToken) {
          return false;
        }
      }
      return true;
    }).sort((a, b) => b.length - a.length).flatMap((key) => stateNode.transitions.get(key));
    return candidates;
  }
  function getDelayedTransitions(stateNode) {
    const afterConfig = stateNode.config.after;
    if (!afterConfig) {
      return [];
    }
    const mutateEntryExit = (delay) => {
      const afterEvent = createAfterEvent(delay, stateNode.id);
      const eventType = afterEvent.type;
      stateNode.entry.push(raise(afterEvent, {
        id: eventType,
        delay
      }));
      stateNode.exit.push(cancel(eventType));
      return eventType;
    };
    const delayedTransitions = Object.keys(afterConfig).flatMap((delay) => {
      const configTransition = afterConfig[delay];
      const resolvedTransition = typeof configTransition === "string" ? {
        target: configTransition
      } : configTransition;
      const resolvedDelay = Number.isNaN(+delay) ? delay : +delay;
      const eventType = mutateEntryExit(resolvedDelay);
      return toArray(resolvedTransition).map((transition) => ({
        ...transition,
        event: eventType,
        delay: resolvedDelay
      }));
    });
    return delayedTransitions.map((delayedTransition) => {
      const {
        delay
      } = delayedTransition;
      return {
        ...formatTransition(stateNode, delayedTransition.event, delayedTransition),
        delay
      };
    });
  }
  function formatTransition(stateNode, descriptor, transitionConfig) {
    const normalizedTarget = normalizeTarget(transitionConfig.target);
    const reenter = transitionConfig.reenter ?? false;
    const target = resolveTarget(stateNode, normalizedTarget);
    if (transitionConfig.cond) {
      throw new Error(`State "${stateNode.id}" has declared \`cond\` for one of its transitions. This property has been renamed to \`guard\`. Please update your code.`);
    }
    const transition = {
      ...transitionConfig,
      actions: toArray(transitionConfig.actions),
      guard: transitionConfig.guard,
      target,
      source: stateNode,
      reenter,
      eventType: descriptor,
      toJSON: () => ({
        ...transition,
        source: `#${stateNode.id}`,
        target: target ? target.map((t) => `#${t.id}`) : void 0
      })
    };
    return transition;
  }
  function formatTransitions(stateNode) {
    const transitions = /* @__PURE__ */ new Map();
    if (stateNode.config.on) {
      for (const descriptor of Object.keys(stateNode.config.on)) {
        if (descriptor === NULL_EVENT) {
          throw new Error('Null events ("") cannot be specified as a transition key. Use `always: { ... }` instead.');
        }
        const transitionsConfig = stateNode.config.on[descriptor];
        transitions.set(descriptor, toTransitionConfigArray(transitionsConfig).map((t) => formatTransition(stateNode, descriptor, t)));
      }
    }
    if (stateNode.config.onDone) {
      const descriptor = `xstate.done.state.${stateNode.id}`;
      transitions.set(descriptor, toTransitionConfigArray(stateNode.config.onDone).map((t) => formatTransition(stateNode, descriptor, t)));
    }
    for (const invokeDef of stateNode.invoke) {
      if (invokeDef.onDone) {
        const descriptor = `xstate.done.actor.${invokeDef.id}`;
        transitions.set(descriptor, toTransitionConfigArray(invokeDef.onDone).map((t) => formatTransition(stateNode, descriptor, t)));
      }
      if (invokeDef.onError) {
        const descriptor = `xstate.error.actor.${invokeDef.id}`;
        transitions.set(descriptor, toTransitionConfigArray(invokeDef.onError).map((t) => formatTransition(stateNode, descriptor, t)));
      }
      if (invokeDef.onSnapshot) {
        const descriptor = `xstate.snapshot.${invokeDef.id}`;
        transitions.set(descriptor, toTransitionConfigArray(invokeDef.onSnapshot).map((t) => formatTransition(stateNode, descriptor, t)));
      }
    }
    for (const delayedTransition of stateNode.after) {
      let existing = transitions.get(delayedTransition.eventType);
      if (!existing) {
        existing = [];
        transitions.set(delayedTransition.eventType, existing);
      }
      existing.push(delayedTransition);
    }
    return transitions;
  }
  function formatInitialTransition(stateNode, _target) {
    const resolvedTarget = typeof _target === "string" ? stateNode.states[_target] : _target ? stateNode.states[_target.target] : void 0;
    if (!resolvedTarget && _target) {
      throw new Error(
        // eslint-disable-next-line @typescript-eslint/restrict-template-expressions, @typescript-eslint/no-base-to-string
        `Initial state node "${_target}" not found on parent state node #${stateNode.id}`
      );
    }
    const transition = {
      source: stateNode,
      actions: !_target || typeof _target === "string" ? [] : toArray(_target.actions),
      eventType: null,
      reenter: false,
      target: resolvedTarget ? [resolvedTarget] : [],
      toJSON: () => ({
        ...transition,
        source: `#${stateNode.id}`,
        target: resolvedTarget ? [`#${resolvedTarget.id}`] : []
      })
    };
    return transition;
  }
  function resolveTarget(stateNode, targets) {
    if (targets === void 0) {
      return void 0;
    }
    return targets.map((target) => {
      if (typeof target !== "string") {
        return target;
      }
      if (isStateId(target)) {
        return stateNode.machine.getStateNodeById(target);
      }
      const isInternalTarget = target[0] === STATE_DELIMITER;
      if (isInternalTarget && !stateNode.parent) {
        return getStateNodeByPath(stateNode, target.slice(1));
      }
      const resolvedTarget = isInternalTarget ? stateNode.key + target : target;
      if (stateNode.parent) {
        try {
          const targetStateNode = getStateNodeByPath(stateNode.parent, resolvedTarget);
          return targetStateNode;
        } catch (err) {
          throw new Error(`Invalid transition definition for state node '${stateNode.id}':
${err.message}`);
        }
      } else {
        throw new Error(`Invalid target: "${target}" is not a valid target from the root node. Did you mean ".${target}"?`);
      }
    });
  }
  function resolveHistoryDefaultTransition(stateNode) {
    const normalizedTarget = normalizeTarget(stateNode.config.target);
    if (!normalizedTarget) {
      return stateNode.parent.initial;
    }
    return {
      target: normalizedTarget.map((t) => typeof t === "string" ? getStateNodeByPath(stateNode.parent, t) : t)
    };
  }
  function isHistoryNode(stateNode) {
    return stateNode.type === "history";
  }
  function getInitialStateNodesWithTheirAncestors(stateNode) {
    const states = getInitialStateNodes(stateNode);
    for (const initialState2 of states) {
      for (const ancestor of getProperAncestors(initialState2, stateNode)) {
        states.add(ancestor);
      }
    }
    return states;
  }
  function getInitialStateNodes(stateNode) {
    const set2 = /* @__PURE__ */ new Set();
    function iter(descStateNode) {
      if (set2.has(descStateNode)) {
        return;
      }
      set2.add(descStateNode);
      if (descStateNode.type === "compound") {
        iter(descStateNode.initial.target[0]);
      } else if (descStateNode.type === "parallel") {
        for (const child of getChildren(descStateNode)) {
          iter(child);
        }
      }
    }
    iter(stateNode);
    return set2;
  }
  function getStateNode(stateNode, stateKey) {
    if (isStateId(stateKey)) {
      return stateNode.machine.getStateNodeById(stateKey);
    }
    if (!stateNode.states) {
      throw new Error(`Unable to retrieve child state '${stateKey}' from '${stateNode.id}'; no child states exist.`);
    }
    const result = stateNode.states[stateKey];
    if (!result) {
      throw new Error(`Child state '${stateKey}' does not exist on '${stateNode.id}'`);
    }
    return result;
  }
  function getStateNodeByPath(stateNode, statePath) {
    if (typeof statePath === "string" && isStateId(statePath)) {
      try {
        return stateNode.machine.getStateNodeById(statePath);
      } catch {
      }
    }
    const arrayStatePath = toStatePath(statePath).slice();
    let currentStateNode = stateNode;
    while (arrayStatePath.length) {
      const key = arrayStatePath.shift();
      if (!key.length) {
        break;
      }
      currentStateNode = getStateNode(currentStateNode, key);
    }
    return currentStateNode;
  }
  function getStateNodes(stateNode, stateValue) {
    if (typeof stateValue === "string") {
      const childStateNode = stateNode.states[stateValue];
      if (!childStateNode) {
        throw new Error(`State '${stateValue}' does not exist on '${stateNode.id}'`);
      }
      return [stateNode, childStateNode];
    }
    const childStateKeys = Object.keys(stateValue);
    const childStateNodes = childStateKeys.map((subStateKey) => getStateNode(stateNode, subStateKey)).filter(Boolean);
    return [stateNode.machine.root, stateNode].concat(childStateNodes, childStateKeys.reduce((allSubStateNodes, subStateKey) => {
      const subStateNode = getStateNode(stateNode, subStateKey);
      if (!subStateNode) {
        return allSubStateNodes;
      }
      const subStateNodes = getStateNodes(subStateNode, stateValue[subStateKey]);
      return allSubStateNodes.concat(subStateNodes);
    }, []));
  }
  function transitionAtomicNode(stateNode, stateValue, snapshot, event) {
    const childStateNode = getStateNode(stateNode, stateValue);
    const next = childStateNode.next(snapshot, event);
    if (!next || !next.length) {
      return stateNode.next(snapshot, event);
    }
    return next;
  }
  function transitionCompoundNode(stateNode, stateValue, snapshot, event) {
    const subStateKeys = Object.keys(stateValue);
    const childStateNode = getStateNode(stateNode, subStateKeys[0]);
    const next = transitionNode(childStateNode, stateValue[subStateKeys[0]], snapshot, event);
    if (!next || !next.length) {
      return stateNode.next(snapshot, event);
    }
    return next;
  }
  function transitionParallelNode(stateNode, stateValue, snapshot, event) {
    const allInnerTransitions = [];
    for (const subStateKey of Object.keys(stateValue)) {
      const subStateValue = stateValue[subStateKey];
      if (!subStateValue) {
        continue;
      }
      const subStateNode = getStateNode(stateNode, subStateKey);
      const innerTransitions = transitionNode(subStateNode, subStateValue, snapshot, event);
      if (innerTransitions) {
        allInnerTransitions.push(...innerTransitions);
      }
    }
    if (!allInnerTransitions.length) {
      return stateNode.next(snapshot, event);
    }
    return allInnerTransitions;
  }
  function transitionNode(stateNode, stateValue, snapshot, event) {
    if (typeof stateValue === "string") {
      return transitionAtomicNode(stateNode, stateValue, snapshot, event);
    }
    if (Object.keys(stateValue).length === 1) {
      return transitionCompoundNode(stateNode, stateValue, snapshot, event);
    }
    return transitionParallelNode(stateNode, stateValue, snapshot, event);
  }
  function getHistoryNodes(stateNode) {
    return Object.keys(stateNode.states).map((key) => stateNode.states[key]).filter((sn) => sn.type === "history");
  }
  function isDescendant(childStateNode, parentStateNode) {
    let marker = childStateNode;
    while (marker.parent && marker.parent !== parentStateNode) {
      marker = marker.parent;
    }
    return marker.parent === parentStateNode;
  }
  function hasIntersection(s1, s2) {
    const set1 = new Set(s1);
    const set2 = new Set(s2);
    for (const item of set1) {
      if (set2.has(item)) {
        return true;
      }
    }
    for (const item of set2) {
      if (set1.has(item)) {
        return true;
      }
    }
    return false;
  }
  function removeConflictingTransitions(enabledTransitions, stateNodeSet, historyValue) {
    const filteredTransitions = /* @__PURE__ */ new Set();
    for (const t1 of enabledTransitions) {
      let t1Preempted = false;
      const transitionsToRemove = /* @__PURE__ */ new Set();
      for (const t2 of filteredTransitions) {
        if (hasIntersection(computeExitSet([t1], stateNodeSet, historyValue), computeExitSet([t2], stateNodeSet, historyValue))) {
          if (isDescendant(t1.source, t2.source)) {
            transitionsToRemove.add(t2);
          } else {
            t1Preempted = true;
            break;
          }
        }
      }
      if (!t1Preempted) {
        for (const t3 of transitionsToRemove) {
          filteredTransitions.delete(t3);
        }
        filteredTransitions.add(t1);
      }
    }
    return Array.from(filteredTransitions);
  }
  function findLeastCommonAncestor(stateNodes) {
    const [head, ...tail] = stateNodes;
    for (const ancestor of getProperAncestors(head, void 0)) {
      if (tail.every((sn) => isDescendant(sn, ancestor))) {
        return ancestor;
      }
    }
  }
  function getEffectiveTargetStates(transition, historyValue) {
    if (!transition.target) {
      return [];
    }
    const targets = /* @__PURE__ */ new Set();
    for (const targetNode of transition.target) {
      if (isHistoryNode(targetNode)) {
        if (historyValue[targetNode.id]) {
          for (const node of historyValue[targetNode.id]) {
            targets.add(node);
          }
        } else {
          for (const node of getEffectiveTargetStates(resolveHistoryDefaultTransition(targetNode), historyValue)) {
            targets.add(node);
          }
        }
      } else {
        targets.add(targetNode);
      }
    }
    return [...targets];
  }
  function getTransitionDomain(transition, historyValue) {
    const targetStates = getEffectiveTargetStates(transition, historyValue);
    if (!targetStates) {
      return;
    }
    if (!transition.reenter && targetStates.every((target) => target === transition.source || isDescendant(target, transition.source))) {
      return transition.source;
    }
    const lca = findLeastCommonAncestor(targetStates.concat(transition.source));
    if (lca) {
      return lca;
    }
    if (transition.reenter) {
      return;
    }
    return transition.source.machine.root;
  }
  function computeExitSet(transitions, stateNodeSet, historyValue) {
    var _a2;
    const statesToExit = /* @__PURE__ */ new Set();
    for (const t of transitions) {
      if ((_a2 = t.target) == null ? void 0 : _a2.length) {
        const domain = getTransitionDomain(t, historyValue);
        if (t.reenter && t.source === domain) {
          statesToExit.add(domain);
        }
        for (const stateNode of stateNodeSet) {
          if (isDescendant(stateNode, domain)) {
            statesToExit.add(stateNode);
          }
        }
      }
    }
    return [...statesToExit];
  }
  function areStateNodeCollectionsEqual(prevStateNodes, nextStateNodeSet) {
    if (prevStateNodes.length !== nextStateNodeSet.size) {
      return false;
    }
    for (const node of prevStateNodes) {
      if (!nextStateNodeSet.has(node)) {
        return false;
      }
    }
    return true;
  }
  function microstep(transitions, currentSnapshot, actorScope, event, isInitial, internalQueue) {
    if (!transitions.length) {
      return currentSnapshot;
    }
    const mutStateNodeSet = new Set(currentSnapshot._nodes);
    let historyValue = currentSnapshot.historyValue;
    const filteredTransitions = removeConflictingTransitions(transitions, mutStateNodeSet, historyValue);
    let nextState = currentSnapshot;
    if (!isInitial) {
      [nextState, historyValue] = exitStates(nextState, event, actorScope, filteredTransitions, mutStateNodeSet, historyValue, internalQueue, actorScope.actionExecutor);
    }
    nextState = resolveActionsAndContext(nextState, event, actorScope, filteredTransitions.flatMap((t) => t.actions), internalQueue, void 0);
    nextState = enterStates(nextState, event, actorScope, filteredTransitions, mutStateNodeSet, internalQueue, historyValue, isInitial);
    const nextStateNodes = [...mutStateNodeSet];
    if (nextState.status === "done") {
      nextState = resolveActionsAndContext(nextState, event, actorScope, nextStateNodes.sort((a, b) => b.order - a.order).flatMap((state) => state.exit), internalQueue, void 0);
    }
    try {
      if (historyValue === currentSnapshot.historyValue && areStateNodeCollectionsEqual(currentSnapshot._nodes, mutStateNodeSet)) {
        return nextState;
      }
      return cloneMachineSnapshot(nextState, {
        _nodes: nextStateNodes,
        historyValue
      });
    } catch (e) {
      throw e;
    }
  }
  function getMachineOutput(snapshot, event, actorScope, rootNode, rootCompletionNode) {
    if (rootNode.output === void 0) {
      return;
    }
    const doneStateEvent = createDoneStateEvent(rootCompletionNode.id, rootCompletionNode.output !== void 0 && rootCompletionNode.parent ? resolveOutput(rootCompletionNode.output, snapshot.context, event, actorScope.self) : void 0);
    return resolveOutput(rootNode.output, snapshot.context, doneStateEvent, actorScope.self);
  }
  function enterStates(currentSnapshot, event, actorScope, filteredTransitions, mutStateNodeSet, internalQueue, historyValue, isInitial) {
    let nextSnapshot = currentSnapshot;
    const statesToEnter = /* @__PURE__ */ new Set();
    const statesForDefaultEntry = /* @__PURE__ */ new Set();
    computeEntrySet(filteredTransitions, historyValue, statesForDefaultEntry, statesToEnter);
    if (isInitial) {
      statesForDefaultEntry.add(currentSnapshot.machine.root);
    }
    const completedNodes = /* @__PURE__ */ new Set();
    for (const stateNodeToEnter of [...statesToEnter].sort((a, b) => a.order - b.order)) {
      mutStateNodeSet.add(stateNodeToEnter);
      const actions = [];
      actions.push(...stateNodeToEnter.entry);
      for (const invokeDef of stateNodeToEnter.invoke) {
        actions.push(spawnChild(invokeDef.src, {
          ...invokeDef,
          syncSnapshot: !!invokeDef.onSnapshot
        }));
      }
      if (statesForDefaultEntry.has(stateNodeToEnter)) {
        const initialActions = stateNodeToEnter.initial.actions;
        actions.push(...initialActions);
      }
      nextSnapshot = resolveActionsAndContext(nextSnapshot, event, actorScope, actions, internalQueue, stateNodeToEnter.invoke.map((invokeDef) => invokeDef.id));
      if (stateNodeToEnter.type === "final") {
        const parent = stateNodeToEnter.parent;
        let ancestorMarker = (parent == null ? void 0 : parent.type) === "parallel" ? parent : parent == null ? void 0 : parent.parent;
        let rootCompletionNode = ancestorMarker || stateNodeToEnter;
        if ((parent == null ? void 0 : parent.type) === "compound") {
          internalQueue.push(createDoneStateEvent(parent.id, stateNodeToEnter.output !== void 0 ? resolveOutput(stateNodeToEnter.output, nextSnapshot.context, event, actorScope.self) : void 0));
        }
        while ((ancestorMarker == null ? void 0 : ancestorMarker.type) === "parallel" && !completedNodes.has(ancestorMarker) && isInFinalState(mutStateNodeSet, ancestorMarker)) {
          completedNodes.add(ancestorMarker);
          internalQueue.push(createDoneStateEvent(ancestorMarker.id));
          rootCompletionNode = ancestorMarker;
          ancestorMarker = ancestorMarker.parent;
        }
        if (ancestorMarker) {
          continue;
        }
        nextSnapshot = cloneMachineSnapshot(nextSnapshot, {
          status: "done",
          output: getMachineOutput(nextSnapshot, event, actorScope, nextSnapshot.machine.root, rootCompletionNode)
        });
      }
    }
    return nextSnapshot;
  }
  function computeEntrySet(transitions, historyValue, statesForDefaultEntry, statesToEnter) {
    for (const t of transitions) {
      const domain = getTransitionDomain(t, historyValue);
      for (const s of t.target || []) {
        if (!isHistoryNode(s) && // if the target is different than the source then it will *definitely* be entered
        (t.source !== s || // we know that the domain can't lie within the source
        // if it's different than the source then it's outside of it and it means that the target has to be entered as well
        t.source !== domain || // reentering transitions always enter the target, even if it's the source itself
        t.reenter)) {
          statesToEnter.add(s);
          statesForDefaultEntry.add(s);
        }
        addDescendantStatesToEnter(s, historyValue, statesForDefaultEntry, statesToEnter);
      }
      const targetStates = getEffectiveTargetStates(t, historyValue);
      for (const s of targetStates) {
        const ancestors = getProperAncestors(s, domain);
        if ((domain == null ? void 0 : domain.type) === "parallel") {
          ancestors.push(domain);
        }
        addAncestorStatesToEnter(statesToEnter, historyValue, statesForDefaultEntry, ancestors, !t.source.parent && t.reenter ? void 0 : domain);
      }
    }
  }
  function addDescendantStatesToEnter(stateNode, historyValue, statesForDefaultEntry, statesToEnter) {
    var _a2;
    if (isHistoryNode(stateNode)) {
      if (historyValue[stateNode.id]) {
        const historyStateNodes = historyValue[stateNode.id];
        for (const s of historyStateNodes) {
          statesToEnter.add(s);
          addDescendantStatesToEnter(s, historyValue, statesForDefaultEntry, statesToEnter);
        }
        for (const s of historyStateNodes) {
          addProperAncestorStatesToEnter(s, stateNode.parent, statesToEnter, historyValue, statesForDefaultEntry);
        }
      } else {
        const historyDefaultTransition = resolveHistoryDefaultTransition(stateNode);
        for (const s of historyDefaultTransition.target) {
          statesToEnter.add(s);
          if (historyDefaultTransition === ((_a2 = stateNode.parent) == null ? void 0 : _a2.initial)) {
            statesForDefaultEntry.add(stateNode.parent);
          }
          addDescendantStatesToEnter(s, historyValue, statesForDefaultEntry, statesToEnter);
        }
        for (const s of historyDefaultTransition.target) {
          addProperAncestorStatesToEnter(s, stateNode.parent, statesToEnter, historyValue, statesForDefaultEntry);
        }
      }
    } else {
      if (stateNode.type === "compound") {
        const [initialState2] = stateNode.initial.target;
        if (!isHistoryNode(initialState2)) {
          statesToEnter.add(initialState2);
          statesForDefaultEntry.add(initialState2);
        }
        addDescendantStatesToEnter(initialState2, historyValue, statesForDefaultEntry, statesToEnter);
        addProperAncestorStatesToEnter(initialState2, stateNode, statesToEnter, historyValue, statesForDefaultEntry);
      } else {
        if (stateNode.type === "parallel") {
          for (const child of getChildren(stateNode).filter((sn) => !isHistoryNode(sn))) {
            if (![...statesToEnter].some((s) => isDescendant(s, child))) {
              if (!isHistoryNode(child)) {
                statesToEnter.add(child);
                statesForDefaultEntry.add(child);
              }
              addDescendantStatesToEnter(child, historyValue, statesForDefaultEntry, statesToEnter);
            }
          }
        }
      }
    }
  }
  function addAncestorStatesToEnter(statesToEnter, historyValue, statesForDefaultEntry, ancestors, reentrancyDomain) {
    for (const anc of ancestors) {
      if (!reentrancyDomain || isDescendant(anc, reentrancyDomain)) {
        statesToEnter.add(anc);
      }
      if (anc.type === "parallel") {
        for (const child of getChildren(anc).filter((sn) => !isHistoryNode(sn))) {
          if (![...statesToEnter].some((s) => isDescendant(s, child))) {
            statesToEnter.add(child);
            addDescendantStatesToEnter(child, historyValue, statesForDefaultEntry, statesToEnter);
          }
        }
      }
    }
  }
  function addProperAncestorStatesToEnter(stateNode, toStateNode, statesToEnter, historyValue, statesForDefaultEntry) {
    addAncestorStatesToEnter(statesToEnter, historyValue, statesForDefaultEntry, getProperAncestors(stateNode, toStateNode));
  }
  function exitStates(currentSnapshot, event, actorScope, transitions, mutStateNodeSet, historyValue, internalQueue, _actionExecutor) {
    let nextSnapshot = currentSnapshot;
    const statesToExit = computeExitSet(transitions, mutStateNodeSet, historyValue);
    statesToExit.sort((a, b) => b.order - a.order);
    let changedHistory;
    for (const exitStateNode of statesToExit) {
      for (const historyNode of getHistoryNodes(exitStateNode)) {
        let predicate;
        if (historyNode.history === "deep") {
          predicate = (sn) => isAtomicStateNode(sn) && isDescendant(sn, exitStateNode);
        } else {
          predicate = (sn) => {
            return sn.parent === exitStateNode;
          };
        }
        changedHistory ?? (changedHistory = {
          ...historyValue
        });
        changedHistory[historyNode.id] = Array.from(mutStateNodeSet).filter(predicate);
      }
    }
    for (const s of statesToExit) {
      nextSnapshot = resolveActionsAndContext(nextSnapshot, event, actorScope, [...s.exit, ...s.invoke.map((def) => stopChild(def.id))], internalQueue, void 0);
      mutStateNodeSet.delete(s);
    }
    return [nextSnapshot, changedHistory || historyValue];
  }
  function getAction(machine, actionType) {
    return machine.implementations.actions[actionType];
  }
  function resolveAndExecuteActionsWithContext(currentSnapshot, event, actorScope, actions, extra, retries) {
    const {
      machine
    } = currentSnapshot;
    let intermediateSnapshot = currentSnapshot;
    for (const action of actions) {
      const isInline = typeof action === "function";
      const resolvedAction = isInline ? action : (
        // the existing type of `.actions` assumes non-nullable `TExpressionAction`
        // it's fine to cast this here to get a common type and lack of errors in the rest of the code
        // our logic below makes sure that we call those 2 "variants" correctly
        getAction(machine, typeof action === "string" ? action : action.type)
      );
      const actionArgs = {
        context: intermediateSnapshot.context,
        event,
        self: actorScope.self,
        system: actorScope.system
      };
      const actionParams = isInline || typeof action === "string" ? void 0 : "params" in action ? typeof action.params === "function" ? action.params({
        context: intermediateSnapshot.context,
        event
      }) : action.params : void 0;
      if (!resolvedAction || !("resolve" in resolvedAction)) {
        actorScope.actionExecutor({
          type: typeof action === "string" ? action : typeof action === "object" ? action.type : action.name || "(anonymous)",
          info: actionArgs,
          params: actionParams,
          exec: resolvedAction
        });
        continue;
      }
      const builtinAction = resolvedAction;
      const [nextState, params, actions2] = builtinAction.resolve(
        actorScope,
        intermediateSnapshot,
        actionArgs,
        actionParams,
        resolvedAction,
        // this holds all params
        extra
      );
      intermediateSnapshot = nextState;
      if ("retryResolve" in builtinAction) {
        retries == null ? void 0 : retries.push([builtinAction, params]);
      }
      if ("execute" in builtinAction) {
        actorScope.actionExecutor({
          type: builtinAction.type,
          info: actionArgs,
          params,
          exec: builtinAction.execute.bind(null, actorScope, params)
        });
      }
      if (actions2) {
        intermediateSnapshot = resolveAndExecuteActionsWithContext(intermediateSnapshot, event, actorScope, actions2, extra, retries);
      }
    }
    return intermediateSnapshot;
  }
  function resolveActionsAndContext(currentSnapshot, event, actorScope, actions, internalQueue, deferredActorIds) {
    const retries = deferredActorIds ? [] : void 0;
    const nextState = resolveAndExecuteActionsWithContext(currentSnapshot, event, actorScope, actions, {
      internalQueue,
      deferredActorIds
    }, retries);
    retries == null ? void 0 : retries.forEach(([builtinAction, params]) => {
      builtinAction.retryResolve(actorScope, nextState, params);
    });
    return nextState;
  }
  function macrostep(snapshot, event, actorScope, internalQueue) {
    if (event.type === WILDCARD) {
      throw new Error(`An event cannot have the wildcard type ('${WILDCARD}')`);
    }
    let nextSnapshot = snapshot;
    const microstates = [];
    function addMicrostate(microstate, event2, transitions) {
      actorScope.system._sendInspectionEvent({
        type: "@xstate.microstep",
        actorRef: actorScope.self,
        event: event2,
        snapshot: microstate,
        _transitions: transitions
      });
      microstates.push(microstate);
    }
    if (event.type === XSTATE_STOP) {
      nextSnapshot = cloneMachineSnapshot(stopChildren(nextSnapshot, event, actorScope), {
        status: "stopped"
      });
      addMicrostate(nextSnapshot, event, []);
      return {
        snapshot: nextSnapshot,
        microstates
      };
    }
    let nextEvent = event;
    if (nextEvent.type !== XSTATE_INIT) {
      const currentEvent = nextEvent;
      const isErr = isErrorActorEvent(currentEvent);
      const transitions = selectTransitions(currentEvent, nextSnapshot);
      if (isErr && !transitions.length) {
        nextSnapshot = cloneMachineSnapshot(snapshot, {
          status: "error",
          error: currentEvent.error
        });
        addMicrostate(nextSnapshot, currentEvent, []);
        return {
          snapshot: nextSnapshot,
          microstates
        };
      }
      nextSnapshot = microstep(
        transitions,
        snapshot,
        actorScope,
        nextEvent,
        false,
        // isInitial
        internalQueue
      );
      addMicrostate(nextSnapshot, currentEvent, transitions);
    }
    let shouldSelectEventlessTransitions = true;
    while (nextSnapshot.status === "active") {
      let enabledTransitions = shouldSelectEventlessTransitions ? selectEventlessTransitions(nextSnapshot, nextEvent) : [];
      const previousState = enabledTransitions.length ? nextSnapshot : void 0;
      if (!enabledTransitions.length) {
        if (!internalQueue.length) {
          break;
        }
        nextEvent = internalQueue.shift();
        enabledTransitions = selectTransitions(nextEvent, nextSnapshot);
      }
      nextSnapshot = microstep(enabledTransitions, nextSnapshot, actorScope, nextEvent, false, internalQueue);
      shouldSelectEventlessTransitions = nextSnapshot !== previousState;
      addMicrostate(nextSnapshot, nextEvent, enabledTransitions);
    }
    if (nextSnapshot.status !== "active") {
      stopChildren(nextSnapshot, nextEvent, actorScope);
    }
    return {
      snapshot: nextSnapshot,
      microstates
    };
  }
  function stopChildren(nextState, event, actorScope) {
    return resolveActionsAndContext(nextState, event, actorScope, Object.values(nextState.children).map((child) => stopChild(child)), [], void 0);
  }
  function selectTransitions(event, nextState) {
    return nextState.machine.getTransitionData(nextState, event);
  }
  function selectEventlessTransitions(nextState, event) {
    const enabledTransitionSet = /* @__PURE__ */ new Set();
    const atomicStates = nextState._nodes.filter(isAtomicStateNode);
    for (const stateNode of atomicStates) {
      loop:
        for (const s of [stateNode].concat(getProperAncestors(stateNode, void 0))) {
          if (!s.always) {
            continue;
          }
          for (const transition of s.always) {
            if (transition.guard === void 0 || evaluateGuard(transition.guard, nextState.context, event, nextState)) {
              enabledTransitionSet.add(transition);
              break loop;
            }
          }
        }
    }
    return removeConflictingTransitions(Array.from(enabledTransitionSet), new Set(nextState._nodes), nextState.historyValue);
  }
  function resolveStateValue(rootNode, stateValue) {
    const allStateNodes = getAllStateNodes(getStateNodes(rootNode, stateValue));
    return getStateValue(rootNode, [...allStateNodes]);
  }
  function isMachineSnapshot(value) {
    return !!value && typeof value === "object" && "machine" in value && "value" in value;
  }
  const machineSnapshotMatches = function matches(testValue) {
    return matchesState(testValue, this.value);
  };
  const machineSnapshotHasTag = function hasTag(tag) {
    return this.tags.has(tag);
  };
  const machineSnapshotCan = function can(event) {
    if (!this.machine) {
      formatAppLog("warn", "at node_modules/xstate/dist/raise-78b8dcb8.development.esm.js:2506", `state.can(...) used outside of a machine-created State object; this will always return false.`);
    }
    const transitionData = this.machine.getTransitionData(this, event);
    return !!(transitionData == null ? void 0 : transitionData.length) && // Check that at least one transition is not forbidden
    transitionData.some((t) => t.target !== void 0 || t.actions.length);
  };
  const machineSnapshotToJSON = function toJSON() {
    const {
      _nodes: nodes,
      tags,
      machine,
      getMeta,
      toJSON: toJSON2,
      can,
      hasTag,
      matches,
      ...jsonValues
    } = this;
    return {
      ...jsonValues,
      tags: Array.from(tags)
    };
  };
  const machineSnapshotGetMeta = function getMeta() {
    return this._nodes.reduce((acc, stateNode) => {
      if (stateNode.meta !== void 0) {
        acc[stateNode.id] = stateNode.meta;
      }
      return acc;
    }, {});
  };
  function createMachineSnapshot(config, machine) {
    return {
      status: config.status,
      output: config.output,
      error: config.error,
      machine,
      context: config.context,
      _nodes: config._nodes,
      value: getStateValue(machine.root, config._nodes),
      tags: new Set(config._nodes.flatMap((sn) => sn.tags)),
      children: config.children,
      historyValue: config.historyValue || {},
      matches: machineSnapshotMatches,
      hasTag: machineSnapshotHasTag,
      can: machineSnapshotCan,
      getMeta: machineSnapshotGetMeta,
      toJSON: machineSnapshotToJSON
    };
  }
  function cloneMachineSnapshot(snapshot, config = {}) {
    return createMachineSnapshot({
      ...snapshot,
      ...config
    }, snapshot.machine);
  }
  function serializeHistoryValue(historyValue) {
    if (typeof historyValue !== "object" || historyValue === null) {
      return {};
    }
    const result = {};
    for (const key in historyValue) {
      const value = historyValue[key];
      if (Array.isArray(value)) {
        result[key] = value.map((item) => ({
          id: item.id
        }));
      }
    }
    return result;
  }
  function getPersistedSnapshot(snapshot, options) {
    const {
      _nodes: nodes,
      tags,
      machine,
      children,
      context,
      can,
      hasTag,
      matches,
      getMeta,
      toJSON,
      ...jsonValues
    } = snapshot;
    const childrenJson = {};
    for (const id in children) {
      const child = children[id];
      if (typeof child.src !== "string" && (!options || !("__unsafeAllowInlineActors" in options))) {
        throw new Error("An inline child actor cannot be persisted.");
      }
      childrenJson[id] = {
        snapshot: child.getPersistedSnapshot(options),
        src: child.src,
        systemId: child._systemId,
        syncSnapshot: child._syncSnapshot
      };
    }
    const persisted = {
      ...jsonValues,
      context: persistContext(context),
      children: childrenJson,
      historyValue: serializeHistoryValue(jsonValues.historyValue)
    };
    return persisted;
  }
  function persistContext(contextPart) {
    let copy;
    for (const key in contextPart) {
      const value = contextPart[key];
      if (value && typeof value === "object") {
        if ("sessionId" in value && "send" in value && "ref" in value) {
          copy ?? (copy = Array.isArray(contextPart) ? contextPart.slice() : {
            ...contextPart
          });
          copy[key] = {
            xstate$$type: $$ACTOR_TYPE,
            id: value.id
          };
        } else {
          const result = persistContext(value);
          if (result !== value) {
            copy ?? (copy = Array.isArray(contextPart) ? contextPart.slice() : {
              ...contextPart
            });
            copy[key] = result;
          }
        }
      }
    }
    return copy ?? contextPart;
  }
  function resolveRaise(_, snapshot, args, actionParams, {
    event: eventOrExpr,
    id,
    delay
  }, {
    internalQueue
  }) {
    const delaysMap = snapshot.machine.implementations.delays;
    if (typeof eventOrExpr === "string") {
      throw new Error(
        // eslint-disable-next-line @typescript-eslint/restrict-template-expressions
        `Only event objects may be used with raise; use raise({ type: "${eventOrExpr}" }) instead`
      );
    }
    const resolvedEvent = typeof eventOrExpr === "function" ? eventOrExpr(args, actionParams) : eventOrExpr;
    let resolvedDelay;
    if (typeof delay === "string") {
      const configDelay = delaysMap && delaysMap[delay];
      resolvedDelay = typeof configDelay === "function" ? configDelay(args, actionParams) : configDelay;
    } else {
      resolvedDelay = typeof delay === "function" ? delay(args, actionParams) : delay;
    }
    if (typeof resolvedDelay !== "number") {
      internalQueue.push(resolvedEvent);
    }
    return [snapshot, {
      event: resolvedEvent,
      id,
      delay: resolvedDelay
    }, void 0];
  }
  function executeRaise(actorScope, params) {
    const {
      event,
      delay,
      id
    } = params;
    if (typeof delay === "number") {
      actorScope.defer(() => {
        const self2 = actorScope.self;
        actorScope.system.scheduler.schedule(self2, self2, event, delay, id);
      });
      return;
    }
  }
  function raise(eventOrExpr, options) {
    if (executingCustomAction) {
      formatAppLog("warn", "at node_modules/xstate/dist/raise-78b8dcb8.development.esm.js:2692", "Custom actions should not call `raise()` directly, as it is not imperative. See https://stately.ai/docs/actions#built-in-actions for more details.");
    }
    function raise2(_args, _params) {
      {
        throw new Error(`This isn't supposed to be called`);
      }
    }
    raise2.type = "xstate.raise";
    raise2.event = eventOrExpr;
    raise2.id = options == null ? void 0 : options.id;
    raise2.delay = options == null ? void 0 : options.delay;
    raise2.resolve = resolveRaise;
    raise2.execute = executeRaise;
    return raise2;
  }
  const XSTATE_PROMISE_RESOLVE = "xstate.promise.resolve";
  const XSTATE_PROMISE_REJECT = "xstate.promise.reject";
  const controllerMap = /* @__PURE__ */ new WeakMap();
  function fromPromise(promiseCreator) {
    const logic = {
      config: promiseCreator,
      transition: (state, event, scope) => {
        var _a2;
        if (state.status !== "active") {
          return state;
        }
        switch (event.type) {
          case XSTATE_PROMISE_RESOLVE: {
            const resolvedValue = event.data;
            return {
              ...state,
              status: "done",
              output: resolvedValue,
              input: void 0
            };
          }
          case XSTATE_PROMISE_REJECT:
            return {
              ...state,
              status: "error",
              error: event.data,
              input: void 0
            };
          case XSTATE_STOP: {
            (_a2 = controllerMap.get(scope.self)) == null ? void 0 : _a2.abort();
            return {
              ...state,
              status: "stopped",
              input: void 0
            };
          }
          default:
            return state;
        }
      },
      start: (state, {
        self: self2,
        system,
        emit: emit2
      }) => {
        if (state.status !== "active") {
          return;
        }
        const controller = new AbortController();
        controllerMap.set(self2, controller);
        const resolvedPromise = Promise.resolve(promiseCreator({
          input: state.input,
          system,
          self: self2,
          signal: controller.signal,
          emit: emit2
        }));
        resolvedPromise.then((response) => {
          if (self2.getSnapshot().status !== "active") {
            return;
          }
          controllerMap.delete(self2);
          system._relay(self2, self2, {
            type: XSTATE_PROMISE_RESOLVE,
            data: response
          });
        }, (errorData) => {
          if (self2.getSnapshot().status !== "active") {
            return;
          }
          controllerMap.delete(self2);
          system._relay(self2, self2, {
            type: XSTATE_PROMISE_REJECT,
            data: errorData
          });
        });
      },
      getInitialSnapshot: (_, input) => {
        return {
          status: "active",
          output: void 0,
          error: void 0,
          input
        };
      },
      getPersistedSnapshot: (snapshot) => snapshot,
      restoreSnapshot: (snapshot) => snapshot
    };
    return logic;
  }
  function createSpawner(actorScope, {
    machine,
    context
  }, event, spawnedChildren) {
    const spawn = (src, options) => {
      if (typeof src === "string") {
        const logic = resolveReferencedActor(machine, src);
        if (!logic) {
          throw new Error(`Actor logic '${src}' not implemented in machine '${machine.id}'`);
        }
        const actorRef = createActor(logic, {
          id: options == null ? void 0 : options.id,
          parent: actorScope.self,
          syncSnapshot: options == null ? void 0 : options.syncSnapshot,
          input: typeof (options == null ? void 0 : options.input) === "function" ? options.input({
            context,
            event,
            self: actorScope.self
          }) : options == null ? void 0 : options.input,
          src,
          systemId: options == null ? void 0 : options.systemId
        });
        spawnedChildren[actorRef.id] = actorRef;
        return actorRef;
      } else {
        const actorRef = createActor(src, {
          id: options == null ? void 0 : options.id,
          parent: actorScope.self,
          syncSnapshot: options == null ? void 0 : options.syncSnapshot,
          input: options == null ? void 0 : options.input,
          src,
          systemId: options == null ? void 0 : options.systemId
        });
        return actorRef;
      }
    };
    return (src, options) => {
      const actorRef = spawn(src, options);
      spawnedChildren[actorRef.id] = actorRef;
      actorScope.defer(() => {
        if (actorRef._processingStatus === ProcessingStatus.Stopped) {
          return;
        }
        actorRef.start();
      });
      return actorRef;
    };
  }
  function resolveAssign(actorScope, snapshot, actionArgs, actionParams, {
    assignment
  }) {
    if (!snapshot.context) {
      throw new Error("Cannot assign to undefined `context`. Ensure that `context` is defined in the machine config.");
    }
    const spawnedChildren = {};
    const assignArgs = {
      context: snapshot.context,
      event: actionArgs.event,
      spawn: createSpawner(actorScope, snapshot, actionArgs.event, spawnedChildren),
      self: actorScope.self,
      system: actorScope.system
    };
    let partialUpdate = {};
    if (typeof assignment === "function") {
      partialUpdate = assignment(assignArgs, actionParams);
    } else {
      for (const key of Object.keys(assignment)) {
        const propAssignment = assignment[key];
        partialUpdate[key] = typeof propAssignment === "function" ? propAssignment(assignArgs, actionParams) : propAssignment;
      }
    }
    const updatedContext = Object.assign({}, snapshot.context, partialUpdate);
    return [cloneMachineSnapshot(snapshot, {
      context: updatedContext,
      children: Object.keys(spawnedChildren).length ? {
        ...snapshot.children,
        ...spawnedChildren
      } : snapshot.children
    }), void 0, void 0];
  }
  function assign(assignment) {
    if (executingCustomAction) {
      formatAppLog("warn", "at node_modules/xstate/dist/assign-6313ccb3.development.esm.js:120", "Custom actions should not call `assign()` directly, as it is not imperative. See https://stately.ai/docs/actions#built-in-actions for more details.");
    }
    function assign2(_args, _params) {
      {
        throw new Error(`This isn't supposed to be called`);
      }
    }
    assign2.type = "xstate.assign";
    assign2.assignment = assignment;
    assign2.resolve = resolveAssign;
    return assign2;
  }
  const cache = /* @__PURE__ */ new WeakMap();
  function memo(object, key, fn) {
    let memoizedData = cache.get(object);
    if (!memoizedData) {
      memoizedData = {
        [key]: fn()
      };
      cache.set(object, memoizedData);
    } else if (!(key in memoizedData)) {
      memoizedData[key] = fn();
    }
    return memoizedData[key];
  }
  const EMPTY_OBJECT = {};
  const toSerializableAction = (action) => {
    if (typeof action === "string") {
      return {
        type: action
      };
    }
    if (typeof action === "function") {
      if ("resolve" in action) {
        return {
          type: action.type
        };
      }
      return {
        type: action.name
      };
    }
    return action;
  };
  class StateNode {
    constructor(config, options) {
      this.config = config;
      this.key = void 0;
      this.id = void 0;
      this.type = void 0;
      this.path = void 0;
      this.states = void 0;
      this.history = void 0;
      this.entry = void 0;
      this.exit = void 0;
      this.parent = void 0;
      this.machine = void 0;
      this.meta = void 0;
      this.output = void 0;
      this.order = -1;
      this.description = void 0;
      this.tags = [];
      this.transitions = void 0;
      this.always = void 0;
      this.parent = options._parent;
      this.key = options._key;
      this.machine = options._machine;
      this.path = this.parent ? this.parent.path.concat(this.key) : [];
      this.id = this.config.id || [this.machine.id, ...this.path].join(STATE_DELIMITER);
      this.type = this.config.type || (this.config.states && Object.keys(this.config.states).length ? "compound" : this.config.history ? "history" : "atomic");
      this.description = this.config.description;
      this.order = this.machine.idMap.size;
      this.machine.idMap.set(this.id, this);
      this.states = this.config.states ? mapValues(this.config.states, (stateConfig, key) => {
        const stateNode = new StateNode(stateConfig, {
          _parent: this,
          _key: key,
          _machine: this.machine
        });
        return stateNode;
      }) : EMPTY_OBJECT;
      if (this.type === "compound" && !this.config.initial) {
        throw new Error(`No initial state specified for compound state node "#${this.id}". Try adding { initial: "${Object.keys(this.states)[0]}" } to the state config.`);
      }
      this.history = this.config.history === true ? "shallow" : this.config.history || false;
      this.entry = toArray(this.config.entry).slice();
      this.exit = toArray(this.config.exit).slice();
      this.meta = this.config.meta;
      this.output = this.type === "final" || !this.parent ? this.config.output : void 0;
      this.tags = toArray(config.tags).slice();
    }
    /** @internal */
    _initialize() {
      this.transitions = formatTransitions(this);
      if (this.config.always) {
        this.always = toTransitionConfigArray(this.config.always).map((t) => formatTransition(this, NULL_EVENT, t));
      }
      Object.keys(this.states).forEach((key) => {
        this.states[key]._initialize();
      });
    }
    /** The well-structured state node definition. */
    get definition() {
      return {
        id: this.id,
        key: this.key,
        version: this.machine.version,
        type: this.type,
        initial: this.initial ? {
          target: this.initial.target,
          source: this,
          actions: this.initial.actions.map(toSerializableAction),
          eventType: null,
          reenter: false,
          toJSON: () => ({
            target: this.initial.target.map((t) => `#${t.id}`),
            source: `#${this.id}`,
            actions: this.initial.actions.map(toSerializableAction),
            eventType: null
          })
        } : void 0,
        history: this.history,
        states: mapValues(this.states, (state) => {
          return state.definition;
        }),
        on: this.on,
        transitions: [...this.transitions.values()].flat().map((t) => ({
          ...t,
          actions: t.actions.map(toSerializableAction)
        })),
        entry: this.entry.map(toSerializableAction),
        exit: this.exit.map(toSerializableAction),
        meta: this.meta,
        order: this.order || -1,
        output: this.output,
        invoke: this.invoke,
        description: this.description,
        tags: this.tags
      };
    }
    /** @internal */
    toJSON() {
      return this.definition;
    }
    /** The logic invoked as actors by this state node. */
    get invoke() {
      return memo(this, "invoke", () => toArray(this.config.invoke).map((invokeConfig, i) => {
        const {
          src,
          systemId
        } = invokeConfig;
        const resolvedId = invokeConfig.id ?? createInvokeId(this.id, i);
        const sourceName = typeof src === "string" ? src : `xstate.invoke.${createInvokeId(this.id, i)}`;
        return {
          ...invokeConfig,
          src: sourceName,
          id: resolvedId,
          systemId,
          toJSON() {
            const {
              onDone,
              onError,
              ...invokeDefValues
            } = invokeConfig;
            return {
              ...invokeDefValues,
              type: "xstate.invoke",
              src: sourceName,
              id: resolvedId
            };
          }
        };
      }));
    }
    /** The mapping of events to transitions. */
    get on() {
      return memo(this, "on", () => {
        const transitions = this.transitions;
        return [...transitions].flatMap(([descriptor, t]) => t.map((t2) => [descriptor, t2])).reduce((map, [descriptor, transition]) => {
          map[descriptor] = map[descriptor] || [];
          map[descriptor].push(transition);
          return map;
        }, {});
      });
    }
    get after() {
      return memo(this, "delayedTransitions", () => getDelayedTransitions(this));
    }
    get initial() {
      return memo(this, "initial", () => formatInitialTransition(this, this.config.initial));
    }
    /** @internal */
    next(snapshot, event) {
      const eventType = event.type;
      const actions = [];
      let selectedTransition;
      const candidates = memo(this, `candidates-${eventType}`, () => getCandidates(this, eventType));
      for (const candidate of candidates) {
        const {
          guard
        } = candidate;
        const resolvedContext = snapshot.context;
        let guardPassed = false;
        try {
          guardPassed = !guard || evaluateGuard(guard, resolvedContext, event, snapshot);
        } catch (err) {
          const guardType = typeof guard === "string" ? guard : typeof guard === "object" ? guard.type : void 0;
          throw new Error(`Unable to evaluate guard ${guardType ? `'${guardType}' ` : ""}in transition for event '${eventType}' in state node '${this.id}':
${err.message}`);
        }
        if (guardPassed) {
          actions.push(...candidate.actions);
          selectedTransition = candidate;
          break;
        }
      }
      return selectedTransition ? [selectedTransition] : void 0;
    }
    /** All the event types accepted by this state node and its descendants. */
    get events() {
      return memo(this, "events", () => {
        const {
          states
        } = this;
        const events = new Set(this.ownEvents);
        if (states) {
          for (const stateId of Object.keys(states)) {
            const state = states[stateId];
            if (state.states) {
              for (const event of state.events) {
                events.add(`${event}`);
              }
            }
          }
        }
        return Array.from(events);
      });
    }
    /**
     * All the events that have transitions directly from this state node.
     *
     * Excludes any inert events.
     */
    get ownEvents() {
      const events = new Set([...this.transitions.keys()].filter((descriptor) => {
        return this.transitions.get(descriptor).some((transition) => !(!transition.target && !transition.actions.length && !transition.reenter));
      }));
      return Array.from(events);
    }
  }
  const STATE_IDENTIFIER = "#";
  class StateMachine {
    constructor(config, implementations) {
      this.config = config;
      this.version = void 0;
      this.schemas = void 0;
      this.implementations = void 0;
      this.__xstatenode = true;
      this.idMap = /* @__PURE__ */ new Map();
      this.root = void 0;
      this.id = void 0;
      this.states = void 0;
      this.events = void 0;
      this.id = config.id || "(machine)";
      this.implementations = {
        actors: (implementations == null ? void 0 : implementations.actors) ?? {},
        actions: (implementations == null ? void 0 : implementations.actions) ?? {},
        delays: (implementations == null ? void 0 : implementations.delays) ?? {},
        guards: (implementations == null ? void 0 : implementations.guards) ?? {}
      };
      this.version = this.config.version;
      this.schemas = this.config.schemas;
      this.transition = this.transition.bind(this);
      this.getInitialSnapshot = this.getInitialSnapshot.bind(this);
      this.getPersistedSnapshot = this.getPersistedSnapshot.bind(this);
      this.restoreSnapshot = this.restoreSnapshot.bind(this);
      this.start = this.start.bind(this);
      this.root = new StateNode(config, {
        _key: this.id,
        _machine: this
      });
      this.root._initialize();
      this.states = this.root.states;
      this.events = this.root.events;
      if (!("output" in this.root) && Object.values(this.states).some((state) => state.type === "final" && "output" in state)) {
        formatAppLog("warn", "at node_modules/xstate/dist/StateMachine-b4e94439.development.esm.js:331", "Missing `machine.output` declaration (top-level final state with output detected)");
      }
    }
    /**
     * Clones this state machine with the provided implementations.
     *
     * @param implementations Options (`actions`, `guards`, `actors`, `delays`) to
     *   recursively merge with the existing options.
     * @returns A new `StateMachine` instance with the provided implementations.
     */
    provide(implementations) {
      const {
        actions,
        guards,
        actors,
        delays
      } = this.implementations;
      return new StateMachine(this.config, {
        actions: {
          ...actions,
          ...implementations.actions
        },
        guards: {
          ...guards,
          ...implementations.guards
        },
        actors: {
          ...actors,
          ...implementations.actors
        },
        delays: {
          ...delays,
          ...implementations.delays
        }
      });
    }
    resolveState(config) {
      const resolvedStateValue = resolveStateValue(this.root, config.value);
      const nodeSet = getAllStateNodes(getStateNodes(this.root, resolvedStateValue));
      return createMachineSnapshot({
        _nodes: [...nodeSet],
        context: config.context || {},
        children: {},
        status: isInFinalState(nodeSet, this.root) ? "done" : config.status || "active",
        output: config.output,
        error: config.error,
        historyValue: config.historyValue
      }, this);
    }
    /**
     * Determines the next snapshot given the current `snapshot` and received
     * `event`. Calculates a full macrostep from all microsteps.
     *
     * @param snapshot The current snapshot
     * @param event The received event
     */
    transition(snapshot, event, actorScope) {
      return macrostep(snapshot, event, actorScope, []).snapshot;
    }
    /**
     * Determines the next state given the current `state` and `event`. Calculates
     * a microstep.
     *
     * @param state The current state
     * @param event The received event
     */
    microstep(snapshot, event, actorScope) {
      return macrostep(snapshot, event, actorScope, []).microstates;
    }
    getTransitionData(snapshot, event) {
      return transitionNode(this.root, snapshot.value, snapshot, event) || [];
    }
    /**
     * The initial state _before_ evaluating any microsteps. This "pre-initial"
     * state is provided to initial actions executed in the initial state.
     */
    getPreInitialState(actorScope, initEvent, internalQueue) {
      const {
        context
      } = this.config;
      const preInitial = createMachineSnapshot({
        context: typeof context !== "function" && context ? context : {},
        _nodes: [this.root],
        children: {},
        status: "active"
      }, this);
      if (typeof context === "function") {
        const assignment = ({
          spawn,
          event,
          self: self2
        }) => context({
          spawn,
          input: event.input,
          self: self2
        });
        return resolveActionsAndContext(preInitial, initEvent, actorScope, [assign(assignment)], internalQueue, void 0);
      }
      return preInitial;
    }
    /**
     * Returns the initial `State` instance, with reference to `self` as an
     * `ActorRef`.
     */
    getInitialSnapshot(actorScope, input) {
      const initEvent = createInitEvent(input);
      const internalQueue = [];
      const preInitialState = this.getPreInitialState(actorScope, initEvent, internalQueue);
      const nextState = microstep([{
        target: [...getInitialStateNodes(this.root)],
        source: this.root,
        reenter: true,
        actions: [],
        eventType: null,
        toJSON: null
        // TODO: fix
      }], preInitialState, actorScope, initEvent, true, internalQueue);
      const {
        snapshot: macroState
      } = macrostep(nextState, initEvent, actorScope, internalQueue);
      return macroState;
    }
    start(snapshot) {
      Object.values(snapshot.children).forEach((child) => {
        if (child.getSnapshot().status === "active") {
          child.start();
        }
      });
    }
    getStateNodeById(stateId) {
      const fullPath = toStatePath(stateId);
      const relativePath = fullPath.slice(1);
      const resolvedStateId = isStateId(fullPath[0]) ? fullPath[0].slice(STATE_IDENTIFIER.length) : fullPath[0];
      const stateNode = this.idMap.get(resolvedStateId);
      if (!stateNode) {
        throw new Error(`Child state node '#${resolvedStateId}' does not exist on machine '${this.id}'`);
      }
      return getStateNodeByPath(stateNode, relativePath);
    }
    get definition() {
      return this.root.definition;
    }
    toJSON() {
      return this.definition;
    }
    getPersistedSnapshot(snapshot, options) {
      return getPersistedSnapshot(snapshot, options);
    }
    restoreSnapshot(snapshot, _actorScope) {
      const children = {};
      const snapshotChildren = snapshot.children;
      Object.keys(snapshotChildren).forEach((actorId) => {
        const actorData = snapshotChildren[actorId];
        const childState = actorData.snapshot;
        const src = actorData.src;
        const logic = typeof src === "string" ? resolveReferencedActor(this, src) : src;
        if (!logic) {
          return;
        }
        const actorRef = createActor(logic, {
          id: actorId,
          parent: _actorScope.self,
          syncSnapshot: actorData.syncSnapshot,
          snapshot: childState,
          src,
          systemId: actorData.systemId
        });
        children[actorId] = actorRef;
      });
      function resolveHistoryReferencedState(root, referenced) {
        if (referenced instanceof StateNode) {
          return referenced;
        }
        try {
          return root.machine.getStateNodeById(referenced.id);
        } catch {
          {
            formatAppLog("warn", "at node_modules/xstate/dist/StateMachine-b4e94439.development.esm.js:512", `Could not resolve StateNode for id: ${referenced.id}`);
          }
        }
      }
      function reviveHistoryValue(root, historyValue) {
        if (!historyValue || typeof historyValue !== "object") {
          return {};
        }
        const revived = {};
        for (const key in historyValue) {
          const arr = historyValue[key];
          for (const item of arr) {
            const resolved = resolveHistoryReferencedState(root, item);
            if (!resolved) {
              continue;
            }
            revived[key] ?? (revived[key] = []);
            revived[key].push(resolved);
          }
        }
        return revived;
      }
      const revivedHistoryValue = reviveHistoryValue(this.root, snapshot.historyValue);
      const restoredSnapshot = createMachineSnapshot({
        ...snapshot,
        children,
        _nodes: Array.from(getAllStateNodes(getStateNodes(this.root, snapshot.value))),
        historyValue: revivedHistoryValue
      }, this);
      const seen = /* @__PURE__ */ new Set();
      function reviveContext(contextPart, children2) {
        if (seen.has(contextPart)) {
          return;
        }
        seen.add(contextPart);
        for (const key in contextPart) {
          const value = contextPart[key];
          if (value && typeof value === "object") {
            if ("xstate$$type" in value && value.xstate$$type === $$ACTOR_TYPE) {
              contextPart[key] = children2[value.id];
              continue;
            }
            reviveContext(value, children2);
          }
        }
      }
      reviveContext(restoredSnapshot.context, children);
      return restoredSnapshot;
    }
  }
  function createMachine(config, implementations) {
    return new StateMachine(config, implementations);
  }
  const appMachine = createMachine({
    id: "appFSM",
    types: {},
    context: {
      error: null,
      user: null,
      loginData: null
    },
    initial: "idle",
    states: {
      idle: {
        on: {
          LOGIN: {
            target: "authenticating",
            actions: assign({
              loginData: ({ event }) => event.data,
              error: null
              // 清除之前的错误
            })
          },
          // ★★★ 新增转换 ★★★
          REGISTER: {
            target: "registering",
            actions: assign({
              registerData: ({ event }) => event.data,
              error: null
            })
          }
        }
      },
      authenticating: {
        // 此状态现在只是等待外部（U5_router）完成登录逻辑后发送 SUCCESS 或 FAIL 事件
        on: {
          SUCCESS: {
            target: "loggedIn",
            actions: assign({
              user: ({ event }) => event.data,
              error: null
            })
          },
          FAIL: {
            target: "idle",
            actions: assign({
              error: ({ event }) => event.error,
              user: null
            })
          }
        }
      },
      // ★★★ 新增状态 ★★★
      registering: {
        on: {
          SUCCESS: {
            target: "loggedIn",
            // 注册成功即登录
            actions: assign({
              user: ({ event }) => event.data,
              error: null
            })
          },
          FAIL: {
            target: "idle",
            actions: assign({
              error: ({ event }) => event.error,
              user: null
            })
          }
        }
      },
      loggedIn: {
        on: {
          LOGOUT: {
            target: "idle",
            actions: assign({ user: null, loginData: null })
          }
        }
      }
    }
  });
  const appMachineActor = createActor(appMachine).start();
  function useAppMachine() {
    const state = vue.ref(appMachineActor.getSnapshot());
    let subscription = null;
    const onStateChange = (newState) => {
      state.value = newState;
    };
    vue.onMounted(() => {
      subscription = appMachineActor.subscribe(onStateChange);
    });
    vue.onUnmounted(() => {
      if (subscription) {
        subscription.unsubscribe();
      }
    });
    return {
      state,
      send: appMachineActor.send
    };
  }
  const _sfc_main$15 = /* @__PURE__ */ vue.defineComponent({
    __name: "P_1_C_12",
    props: {
      email: { type: String, required: true },
      password: { type: String, required: true },
      rememberMe: { type: Boolean, required: true }
    },
    emits: ["login-success", "login-error"],
    setup(__props, { expose: __expose, emit: __emit }) {
      __expose();
      const props = __props;
      const emit2 = __emit;
      const { state, send } = useAppMachine();
      const { handleClick } = useButtonControl$4(props, emit2, send);
      const { buttonStyle } = useButtonStyle$3();
      const __returned__ = { props, emit: emit2, state, send, handleClick, buttonStyle };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$15(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("button", {
      class: "uni-button-reset",
      style: vue.normalizeStyle($setup.buttonStyle),
      loading: $setup.state.matches("authenticating"),
      disabled: $setup.state.matches("authenticating"),
      onClick: _cache[0] || (_cache[0] = (...args) => $setup.handleClick && $setup.handleClick(...args))
    }, " Log in ", 12, ["loading", "disabled"]);
  }
  const P_1_C_12 = /* @__PURE__ */ _export_sfc(_sfc_main$15, [["render", _sfc_render$15], ["__scopeId", "data-v-d748bcc6"], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U2_components/P_1/P_1_C_12/P_1_C_12.vue"]]);
  function useButtonState$2() {
    const isLoading = vue.ref(false);
    const state = vue.reactive({
      // 如果按钮有其他需要管理的响应式属性，可以放在这里
    });
    return {
      isLoading,
      state
    };
  }
  function useButtonControl$3() {
    const handleClick = () => {
      appNavigate("P_1_C_13");
    };
    return {
      handleClick
    };
  }
  function useButtonStyle$2() {
    const buttonStyle = vue.computed(() => ({
      position: "absolute",
      left: "12%",
      top: "310px",
      width: "300px",
      height: "40px",
      lineHeight: "40px",
      borderRadius: "50px",
      background: "linear-gradient(180deg, rgba(67,214,215,1) 0%, rgba(17,116,117,1) 100%)",
      color: "rgba(255,255,255,1)",
      fontSize: "18px",
      textAlign: "center",
      fontFamily: "PingFangSC-regular",
      zIndex: 4
    }));
    return {
      buttonStyle
    };
  }
  const _sfc_main$14 = /* @__PURE__ */ vue.defineComponent({
    __name: "P_1_C_13",
    setup(__props, { expose: __expose }) {
      __expose();
      const { isLoading, state } = useButtonState$2();
      const { handleClick } = useButtonControl$3();
      const { buttonStyle } = useButtonStyle$2();
      const __returned__ = { isLoading, state, handleClick, buttonStyle };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$14(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("button", {
      class: "uni-button-reset",
      style: vue.normalizeStyle($setup.buttonStyle),
      loading: $setup.isLoading,
      onClick: _cache[0] || (_cache[0] = (...args) => $setup.handleClick && $setup.handleClick(...args))
    }, " Create a new account ", 12, ["loading"]);
  }
  const P_1_C_13 = /* @__PURE__ */ _export_sfc(_sfc_main$14, [["render", _sfc_render$14], ["__scopeId", "data-v-dd228491"], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U2_components/P_1/P_1_C_13/P_1_C_13.vue"]]);
  function useLinkControl(emit2) {
    const handleClick = () => {
      emit2("forgot-password");
    };
    return {
      handleClick
    };
  }
  function useLinkStyle() {
    const linkStyle = vue.computed(() => ({
      position: "absolute",
      left: "37%",
      top: "380px",
      width: "200px",
      height: "22px",
      lineHeight: "19px",
      color: "rgba(255,255,255,1)",
      fontSize: "13px",
      textAlign: "left",
      fontFamily: "SourceHanSansSC-light",
      zIndex: 4
    }));
    return {
      linkStyle
    };
  }
  const _sfc_main$13 = /* @__PURE__ */ vue.defineComponent({
    __name: "P_1_C_14",
    emits: ["forgot-password"],
    setup(__props, { expose: __expose, emit: __emit }) {
      __expose();
      const emit2 = __emit;
      const { handleClick } = useLinkControl(emit2);
      const { linkStyle } = useLinkStyle();
      const __returned__ = { emit: emit2, handleClick, linkStyle };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$13(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      "a",
      {
        style: vue.normalizeStyle($setup.linkStyle),
        onClick: _cache[0] || (_cache[0] = (...args) => $setup.handleClick && $setup.handleClick(...args)),
        class: "text-button"
      },
      " Forget password ",
      4
      /* STYLE */
    );
  }
  const P_1_C_14 = /* @__PURE__ */ _export_sfc(_sfc_main$13, [["render", _sfc_render$13], ["__scopeId", "data-v-f7d1bae0"], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U2_components/P_1/P_1_C_14/P_1_C_14.vue"]]);
  function useButtonState$1() {
    const isLoading = vue.ref(false);
    return {
      isLoading
    };
  }
  async function getGoogleIdTokenFromSDK() {
    formatAppLog("log", "at U2_components/P_1/P_1_C_15/P_1_C_15_button_control.ts:11", "[Google Auth] Calling uni.login with provider: google...");
    return new Promise((resolve, reject) => {
      uni.login({
        provider: "google",
        success: (loginRes) => {
          var _a2, _b;
          formatAppLog("log", "at U2_components/P_1/P_1_C_15/P_1_C_15_button_control.ts:16", "[Google Auth] uni.login success:", loginRes);
          const idToken = ((_a2 = loginRes == null ? void 0 : loginRes.authResult) == null ? void 0 : _a2.id_token) || ((_b = loginRes == null ? void 0 : loginRes.authResult) == null ? void 0 : _b.idToken);
          if (idToken)
            resolve(idToken);
          else
            reject(new Error("id_token not found in Google auth result."));
        },
        fail: (err) => {
          formatAppLog("error", "at U2_components/P_1/P_1_C_15/P_1_C_15_button_control.ts:22", "[Google Auth] uni.login failed:", err);
          reject(new Error(err.errMsg || "Failed to login with Google."));
        }
      });
    });
  }
  function useButtonControl$2(isLoading, emit2) {
    const handleClick = async () => {
      isLoading.value = true;
      try {
        const idToken = await getGoogleIdTokenFromSDK();
        const response = await loginWithGoogle({ idToken });
        if (!(response == null ? void 0 : response.authToken)) {
          throw new Error((response == null ? void 0 : response.message) || "Google login failed on the server.");
        }
        formatAppLog("log", "at U2_components/P_1/P_1_C_15/P_1_C_15_button_control.ts:44", "[Control] Google login successful, emitting to parent.");
        emit2("login-success", response);
      } catch (error) {
        formatAppLog("error", "at U2_components/P_1/P_1_C_15/P_1_C_15_button_control.ts:48", "[Control] Google login failed:", (error == null ? void 0 : error.message) || error);
        await reportError({
          module: "P_1_C_15_GoogleLogin",
          errorMessage: (error == null ? void 0 : error.message) || String(error),
          stackTrace: error == null ? void 0 : error.stack
        });
        emit2("login-error", (error == null ? void 0 : error.message) || "Failed to login with Google.");
      } finally {
        isLoading.value = false;
      }
    };
    return { handleClick };
  }
  function useButtonStyle$1() {
    const buttonStyle = vue.computed(() => ({
      position: "absolute",
      left: "12%",
      top: "430px",
      width: "310px",
      height: "35px",
      lineHeight: "35px",
      borderRadius: "20px",
      backgroundColor: "rgba(0,0,0,1)",
      color: "rgba(255,255,255,1)",
      fontSize: "12px",
      textAlign: "center",
      fontFamily: "PingFangSC-regular",
      zIndex: 5,
      paddingRight: "20px",
      boxSizing: "border-box"
    }));
    return {
      buttonStyle
    };
  }
  const _sfc_main$12 = /* @__PURE__ */ vue.defineComponent({
    __name: "P_1_C_15",
    emits: ["login-success", "login-error"],
    setup(__props, { expose: __expose, emit: __emit }) {
      __expose();
      const emit2 = __emit;
      const { isLoading } = useButtonState$1();
      const { handleClick } = useButtonControl$2(isLoading, emit2);
      const { buttonStyle } = useButtonStyle$1();
      const __returned__ = { emit: emit2, isLoading, handleClick, buttonStyle };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$12(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("button", {
      class: "uni-button-reset",
      style: vue.normalizeStyle($setup.buttonStyle),
      loading: $setup.isLoading,
      onClick: _cache[0] || (_cache[0] = (...args) => $setup.handleClick && $setup.handleClick(...args))
    }, " Continue with Gmail ", 12, ["loading"]);
  }
  const P_1_C_15 = /* @__PURE__ */ _export_sfc(_sfc_main$12, [["render", _sfc_render$12], ["__scopeId", "data-v-3d8b8d28"], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U2_components/P_1/P_1_C_15/P_1_C_15.vue"]]);
  function useButtonState() {
    const isLoading = vue.ref(false);
    return {
      isLoading
    };
  }
  const getFacebookAuthUrlApi = () => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const facebookAuthUrl = "https://www.facebook.com/v13.0/dialog/oauth?" + new URLSearchParams({
          client_id: "YOUR_FACEBOOK_APP_ID",
          redirect_uri: "https://yourapp.com/auth/facebook/callback",
          state: "st=state123abc,ds=123456789",
          scope: "email,public_profile"
        });
        if (facebookAuthUrl) {
          resolve(facebookAuthUrl);
        } else {
          reject(new Error("Could not construct Facebook Auth URL."));
        }
      }, 500);
    });
  };
  function useButtonControl$1(isLoading, emit2) {
    const handleClick = async () => {
      isLoading.value = true;
      try {
        const authUrl = await getFacebookAuthUrlApi();
        window.location.href = authUrl;
      } catch (error) {
        emit2("login-error", error.message || "Failed to get Facebook login URL.");
        isLoading.value = false;
      }
    };
    return {
      handleClick
    };
  }
  function useButtonStyle() {
    const buttonStyle = vue.computed(() => ({
      position: "absolute",
      left: "12%",
      top: "480px",
      width: "310px",
      height: "35px",
      lineHeight: "35px",
      borderRadius: "20px",
      backgroundColor: "rgba(24,119,242,1)",
      color: "rgba(255,255,255,1)",
      fontSize: "12px",
      textAlign: "center",
      fontFamily: "PingFangSC-regular",
      zIndex: 4,
      paddingRight: "20px",
      boxSizing: "border-box"
    }));
    return {
      buttonStyle
    };
  }
  const _sfc_main$11 = /* @__PURE__ */ vue.defineComponent({
    __name: "P_1_C_16",
    emits: ["login-error"],
    setup(__props, { expose: __expose, emit: __emit }) {
      __expose();
      const emit2 = __emit;
      const { isLoading } = useButtonState();
      const { handleClick } = useButtonControl$1(isLoading, emit2);
      const { buttonStyle } = useButtonStyle();
      const __returned__ = { emit: emit2, isLoading, handleClick, buttonStyle };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$11(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("button", {
      class: "uni-button-reset",
      style: vue.normalizeStyle($setup.buttonStyle),
      loading: $setup.isLoading,
      onClick: _cache[0] || (_cache[0] = (...args) => $setup.handleClick && $setup.handleClick(...args))
    }, " Continue with Facebook ", 12, ["loading"]);
  }
  const P_1_C_16 = /* @__PURE__ */ _export_sfc(_sfc_main$11, [["render", _sfc_render$11], ["__scopeId", "data-v-c9e4275e"], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U2_components/P_1/P_1_C_16/P_1_C_16.vue"]]);
  function useDialogControl(emit2) {
    const handleClose = () => {
      emit2("close");
    };
    return {
      handleClose
    };
  }
  function useDialogStyle() {
    const { pageStyle: scalingStyle } = useViewportScaler(393, 596);
    const dialogStyle = vue.computed(() => {
      scalingStyle.value.transform || "";
      return {
        // 4. 定位到屏幕的正中心
        position: "absolute",
        top: "290px",
        left: "0px",
        background: "linear-gradient(180deg, rgba(255,173,76,1) 4%, rgba(108,108,108,0.9) 99%)",
        zIndex: 3
      };
    });
    return {
      dialogStyle
    };
  }
  const _sfc_main$10 = /* @__PURE__ */ vue.defineComponent({
    __name: "P_1_C_8",
    emits: ["login-state-change", "login-error"],
    setup(__props, { expose: __expose, emit: __emit }) {
      __expose();
      const emit2 = __emit;
      const email = vue.ref("");
      const password = vue.ref("");
      const rememberMe = vue.ref(true);
      const errorMessage = vue.ref("");
      const { dialogStyle } = useDialogStyle();
      const userStore2 = useUserStore();
      const onLoginSuccess = async (payload) => {
        formatAppLog("log", "at U2_components/P_1/P_1_C_8/P_1_C_8.vue:69", "在父组件 P_1_C_8 中监听到登录成功, 准备更新Store和跳转!", payload);
        try {
          userStore2.setLoggedInUser({
            userId: payload.userID ?? payload.userId,
            authToken: payload.authToken,
            userName: payload.userName,
            userRoles: payload.userRoles,
            expirationTime: payload.expirationTime,
            refreshToken: payload.refreshToken
          });
          formatAppLog("log", "at U2_components/P_1/P_1_C_8/P_1_C_8.vue:82", "[P_1_C_8 Parent] Store 更新完毕，准备导航...");
          await vue.nextTick();
          emit2("login-state-change", true);
        } catch (error) {
          formatAppLog("error", "at U2_components/P_1/P_1_C_8/P_1_C_8.vue:93", "[P_1_C_8 Parent] 更新 Store 时发生错误:", error);
          emit2("login-state-change", false);
        }
      };
      const handleLoginError = (message) => {
        formatAppLog("error", "at U2_components/P_1/P_1_C_8/P_1_C_8.vue:100", "[P_1_C_8 Parent] Login error event received:", message);
        errorMessage.value = message;
      };
      const { handleClose } = useDialogControl(emit2);
      const __returned__ = { emit: emit2, email, password, rememberMe, errorMessage, dialogStyle, userStore: userStore2, onLoginSuccess, handleLoginError, handleClose, P_1_C_9, P_1_C_10, P_1_C_12, P_1_C_13, P_1_C_14, P_1_C_15, P_1_C_16 };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$10(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("div", {
      class: "dialog-overlay",
      onClick: _cache[3] || (_cache[3] = (...args) => $setup.handleClose && $setup.handleClose(...args))
    }, [
      vue.createElementVNode(
        "div",
        {
          class: "dialog-content",
          style: vue.normalizeStyle($setup.dialogStyle),
          onClick: _cache[2] || (_cache[2] = vue.withModifiers(() => {
          }, ["stop"]))
        },
        [
          vue.createElementVNode("div", { class: "dialog-title" }, "Referee on Court"),
          vue.renderSlot(_ctx.$slots, "default", {}, () => [
            vue.createCommentVNode(" 邮箱输入框 "),
            vue.createVNode($setup["P_1_C_9"], {
              modelValue: $setup.email,
              "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.email = $event)
            }, null, 8, ["modelValue"]),
            vue.createCommentVNode(" 密码输入框 "),
            vue.createVNode($setup["P_1_C_10"], {
              modelValue: $setup.password,
              "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => $setup.password = $event)
            }, null, 8, ["modelValue"]),
            vue.createCommentVNode(" 登录按钮，监听成功和失败事件 "),
            vue.createVNode($setup["P_1_C_12"], {
              email: $setup.email,
              password: $setup.password,
              "remember-me": $setup.rememberMe,
              onLoginSuccess: $setup.onLoginSuccess,
              onLoginError: $setup.handleLoginError
            }, null, 8, ["email", "password", "remember-me"]),
            vue.createCommentVNode(" 其他功能按钮 "),
            vue.createVNode($setup["P_1_C_13"]),
            vue.createVNode($setup["P_1_C_14"]),
            vue.createVNode($setup["P_1_C_15"], { onLoginError: $setup.handleLoginError }),
            vue.createVNode($setup["P_1_C_16"], { onLoginError: $setup.handleLoginError })
          ], true),
          vue.createCommentVNode(" 错误信息展示区 "),
          $setup.errorMessage ? (vue.openBlock(), vue.createElementBlock(
            "div",
            {
              key: 0,
              class: "error-message"
            },
            vue.toDisplayString($setup.errorMessage),
            1
            /* TEXT */
          )) : vue.createCommentVNode("v-if", true)
        ],
        4
        /* STYLE */
      )
    ]);
  }
  const P_1_C_8 = /* @__PURE__ */ _export_sfc(_sfc_main$10, [["render", _sfc_render$10], ["__scopeId", "data-v-3332c87f"], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U2_components/P_1/P_1_C_8/P_1_C_8.vue"]]);
  const _sfc_main$$ = /* @__PURE__ */ vue.defineComponent({
    __name: "P_1",
    setup(__props, { expose: __expose }) {
      __expose();
      const { pageStyle } = useViewportScaler(394, 854);
      const { isPopupVisible, showPopup, hidePopup } = usePopup();
      const userStore2 = useUserStore();
      onShow(() => {
        formatAppLog("log", "at U1_pages/P_1.vue:44", "[P_1.vue] onShow hook executed.");
      });
      const handleShowLogin = () => {
        showPopup("P_1_C_8");
      };
      const handleLoginStateChange = async (isSuccess) => {
        if (isSuccess) {
          formatAppLog("log", "at U1_pages/P_1.vue:53", "[P_1.vue] Login successful. Closing popup and preparing to navigate...");
          formatAppLog("log", "at U1_pages/P_1.vue:54", "[P_1.vue] Game initialized successfully.");
          hidePopup("P_1_C_8");
          await vue.nextTick();
          formatAppLog("log", "at U1_pages/P_1.vue:63", "[P_1.vue] Checking ROC connection status after login...");
          const bluetoothStore = useBluetoothStore();
          if (bluetoothStore.leftDevice.isConnected && bluetoothStore.rightDevice.isConnected) {
            formatAppLog("log", "at U1_pages/P_1.vue:68", "[P_1.vue] Both devices are already connected. Navigating directly to Game Page (P_4)...");
            appNavigate("P_1_C_4");
          } else {
            formatAppLog("log", "at U1_pages/P_1.vue:73", "[P_1.vue] Devices not connected. Navigating to Auto Connection Screen (P_3)...");
          }
        } else {
          formatAppLog("log", "at U1_pages/P_1.vue:79", "[P_1.vue] Login failed. The popup will remain visible.");
        }
      };
      const __returned__ = { pageStyle, isPopupVisible, showPopup, hidePopup, userStore: userStore2, handleShowLogin, handleLoginStateChange, P_1_C_1, P_1_C_2, P_1_C_3, P_1_C_4, P_1_C_5, P_1_C_6, P_1_C_7, P_1_C_8 };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$$(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("div", { class: "page-container" }, [
      vue.createElementVNode(
        "div",
        {
          class: "P_1",
          style: vue.normalizeStyle($setup.pageStyle)
        },
        [
          vue.createElementVNode("div", { class: "P_1_E_1" }),
          vue.createElementVNode("div", { class: "P_1_E_2" }),
          vue.createVNode($setup["P_1_C_1"], { onShowLoginPopup: $setup.handleShowLogin }),
          vue.createVNode($setup["P_1_C_2"], { onShowLoginPopup: $setup.handleShowLogin }),
          vue.createVNode($setup["P_1_C_3"], { onShowLoginPopup: $setup.handleShowLogin }),
          vue.createVNode($setup["P_1_C_4"], { onShowLoginPopup: $setup.handleShowLogin }),
          vue.createVNode($setup["P_1_C_5"], { onShowLoginPopup: $setup.handleShowLogin }),
          vue.createVNode($setup["P_1_C_6"], { onShowLoginPopup: $setup.handleShowLogin }),
          vue.createVNode($setup["P_1_C_7"], { onShowLoginPopup: $setup.handleShowLogin }),
          $setup.isPopupVisible("P_1_C_8") ? (vue.openBlock(), vue.createBlock($setup["P_1_C_8"], {
            key: 0,
            onClose: _cache[0] || (_cache[0] = ($event) => $setup.hidePopup("P_1_C_8")),
            onLoginStateChange: $setup.handleLoginStateChange
          })) : vue.createCommentVNode("v-if", true)
        ],
        4
        /* STYLE */
      )
    ]);
  }
  const U1PagesP1 = /* @__PURE__ */ _export_sfc(_sfc_main$$, [["render", _sfc_render$$], ["__scopeId", "data-v-7b2ad1d7"], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U1_pages/P_1.vue"]]);
  const useRegisterFormStore = defineStore("registerForm", {
    state: () => ({
      // 1. 将表单数据和错误状态作为 store 的 state
      formData: {
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        password: "",
        confirmPassword: "",
        rememberMe: true
      },
      formError: {
        visible: false,
        message: ""
      }
    }),
    actions: {
      // 2. 创建一个 action 来处理注册逻辑
      async register() {
        const { formData } = this;
        if (!formData.firstName || !formData.lastName || !formData.email || !formData.password || !formData.confirmPassword) {
          this.formError.message = "*Information error";
          this.formError.visible = true;
          return false;
        }
        if (formData.password !== formData.confirmPassword) {
          this.formError.message = "*Passwords do not match";
          this.formError.visible = true;
          return false;
        }
        this.formError.visible = false;
        this.formError.message = "";
        formatAppLog("log", "at U4_stores/Y_2.ts:67", "表单验证通过，准备提交注册:", this.formData);
        return true;
      },
      // 用于重置表单的方法
      resetForm() {
        this.$reset();
      }
    }
  });
  function useButtonControl() {
    const handleClick = () => {
      appNavigate("P_2_C_1");
    };
    return {
      handleClick
    };
  }
  const buttonEmits = {
    click: (evt) => evt instanceof MouseEvent
  };
  const _sfc_main$_ = /* @__PURE__ */ vue.defineComponent({
    __name: "P_2_C_1",
    emits: buttonEmits,
    setup(__props, { expose: __expose, emit: __emit }) {
      __expose();
      const props = __props;
      const emit2 = __emit;
      const { handleClick } = useButtonControl();
      const style = vue.ref({
        left: "18px",
        top: "40px",
        width: "24px",
        height: "24px",
        position: "absolute",
        zIndex: 2,
        border: "none",
        backgroundImage: 'url("/static/images/P_2_E_2.png")',
        backgroundColor: "transparent",
        backgroundRepeat: "no-repeat",
        backgroundSize: "contain",
        cursor: "pointer",
        padding: 0
      });
      const __returned__ = { props, emit: emit2, handleClick, style };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$_(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      "button",
      {
        id: "P_2_E_2",
        style: vue.normalizeStyle($setup.style),
        onClick: _cache[0] || (_cache[0] = (...args) => $setup.handleClick && $setup.handleClick(...args))
      },
      [
        vue.createElementVNode("div", { class: "P_2_E_2" })
      ],
      4
      /* STYLE */
    );
  }
  const P_2_C_1 = /* @__PURE__ */ _export_sfc(_sfc_main$_, [["render", _sfc_render$_], ["__scopeId", "data-v-1d63ab4e"], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U2_components/P_2/P_2_C_1/P_2_C_1.vue"]]);
  const inputProps$5 = {
    // v-model 的值
    modelValue: {
      type: [String, Number],
      default: ""
    },
    // 占位符文字
    placeholder: {
      type: String,
      default: ""
    },
    // 是否为密码类型
    password: {
      type: Boolean,
      default: false
    },
    // 是否禁用
    disabled: {
      type: Boolean,
      default: false
    },
    // 其他你需要的属性...
    type: {
      type: String,
      default: "text"
    }
  };
  const inputEmits$5 = {
    // 用于 v-model
    "update:modelValue": (value) => true,
    // 透传原生事件
    "input": (event) => true,
    "focus": (event) => true,
    "blur": (event) => true
  };
  const _sfc_main$Z = /* @__PURE__ */ vue.defineComponent({
    __name: "P_2_C_2",
    props: inputProps$5,
    emits: inputEmits$5,
    setup(__props, { expose: __expose, emit: __emit }) {
      __expose();
      const props = __props;
      const emit2 = __emit;
      const handleInput = (e) => {
        emit2("update:modelValue", e.detail.value);
        emit2("input", e);
      };
      const handleFocus = (e) => {
        emit2("focus", e);
      };
      const handleBlur = (e) => {
        emit2("blur", e);
      };
      const style = vue.computed(() => ({
        left: "46px",
        top: "234px",
        width: "296px",
        height: "40px",
        lineHeight: "22px",
        borderRadius: "50px",
        backgroundColor: "rgba(245,235,224,1)",
        color: "rgba(175,146,106,1)",
        fontSize: "15px",
        textAlign: "center",
        fontFamily: "PingFangSC-regular",
        border: "1px solid rgba(212,157,80,1)",
        zIndex: 3,
        position: "absolute",
        boxSizing: "border-box",
        padding: "0 15px"
      }));
      const __returned__ = { props, emit: emit2, handleInput, handleFocus, handleBlur, style };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$Z(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      "div",
      {
        style: vue.normalizeStyle($setup.style)
      },
      [
        vue.createElementVNode("input", {
          id: "P_2_E_5",
          class: "input-element",
          style: vue.normalizeStyle({ lineHeight: $setup.style.lineHeight }),
          value: $setup.props.modelValue,
          placeholder: $setup.props.placeholder,
          password: $setup.props.password,
          disabled: $setup.props.disabled,
          type: $setup.props.type,
          onInput: $setup.handleInput,
          onFocus: $setup.handleFocus,
          onBlur: $setup.handleBlur
        }, null, 44, ["value", "placeholder", "password", "disabled", "type"])
      ],
      4
      /* STYLE */
    );
  }
  const P_2_C_2 = /* @__PURE__ */ _export_sfc(_sfc_main$Z, [["render", _sfc_render$Z], ["__scopeId", "data-v-37396ca4"], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U2_components/P_2/P_2_C_2/P_2_C_2.vue"]]);
  const inputProps$4 = {
    // v-model 的值
    modelValue: {
      type: [String, Number],
      default: ""
    },
    // 占位符文字
    placeholder: {
      type: String,
      default: ""
    },
    // 是否禁用
    disabled: {
      type: Boolean,
      default: false
    },
    // 输入框类型，uni-app 支持 'text', 'number', 'idcard', 'digit' 等
    type: {
      type: String,
      default: "text"
    }
  };
  const inputEmits$4 = {
    // 用于 v-model 的更新
    "update:modelValue": (value) => true,
    // 透传 uni-app 的原生事件
    "input": (event) => true,
    "focus": (event) => true,
    "blur": (event) => true
  };
  const _sfc_main$Y = /* @__PURE__ */ vue.defineComponent({
    __name: "P_2_C_3",
    props: inputProps$4,
    emits: inputEmits$4,
    setup(__props, { expose: __expose, emit: __emit }) {
      __expose();
      const props = __props;
      const emit2 = __emit;
      const handleInput = (e) => {
        emit2("update:modelValue", e.detail.value);
        emit2("input", e);
      };
      const handleFocus = (e) => {
        emit2("focus", e);
      };
      const handleBlur = (e) => {
        emit2("blur", e);
      };
      const style = vue.computed(() => ({
        left: "46px",
        top: "299px",
        width: "296px",
        height: "40px",
        lineHeight: "22px",
        borderRadius: "50px",
        backgroundColor: "rgba(245,235,224,1)",
        color: "rgba(175,146,106,1)",
        fontSize: "15px",
        textAlign: "center",
        fontFamily: "PingFangSC-regular",
        border: "1px solid rgba(212,157,80,1)",
        zIndex: 3,
        position: "absolute",
        boxSizing: "border-box",
        padding: "0 15px"
      }));
      const __returned__ = { props, emit: emit2, handleInput, handleFocus, handleBlur, style };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$Y(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      "div",
      {
        style: vue.normalizeStyle($setup.style)
      },
      [
        vue.createElementVNode("input", {
          id: "P_2_E_6",
          class: "input-element",
          style: vue.normalizeStyle({ lineHeight: $setup.style.lineHeight }),
          value: $setup.props.modelValue,
          placeholder: $setup.props.placeholder,
          disabled: $setup.props.disabled,
          type: $setup.props.type,
          onInput: $setup.handleInput,
          onFocus: $setup.handleFocus,
          onBlur: $setup.handleBlur
        }, null, 44, ["value", "placeholder", "disabled", "type"])
      ],
      4
      /* STYLE */
    );
  }
  const P_2_C_3 = /* @__PURE__ */ _export_sfc(_sfc_main$Y, [["render", _sfc_render$Y], ["__scopeId", "data-v-4f054239"], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U2_components/P_2/P_2_C_3/P_2_C_3.vue"]]);
  const inputProps$3 = {
    modelValue: {
      type: String,
      default: ""
    },
    placeholder: {
      type: String,
      default: "*Email"
    },
    error: {
      type: Boolean,
      default: false
    }
  };
  const inputEmits$3 = {
    "update:modelValue": (value) => true,
    "blur": (event) => true
  };
  const _sfc_main$X = /* @__PURE__ */ vue.defineComponent({
    __name: "P_2_C_4",
    props: /* @__PURE__ */ vue.mergeModels(inputProps$3, {
      "modelValue": { type: String },
      "modelModifiers": {}
    }),
    emits: /* @__PURE__ */ vue.mergeModels(inputEmits$3, ["update:modelValue"]),
    setup(__props, { expose: __expose, emit: __emit }) {
      __expose();
      const props = __props;
      const model = vue.useModel(__props, "modelValue");
      const emit2 = __emit;
      const handleBlur = (event) => {
        emit2("blur", event);
      };
      const __returned__ = { props, model, emit: emit2, handleBlur };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$X(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("div", { class: "email-input-container" }, [
      vue.withDirectives(vue.createElementVNode("input", {
        "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.model = $event),
        type: "email",
        placeholder: $setup.props.placeholder,
        class: vue.normalizeClass(["input-field", { "error-border": $setup.props.error }]),
        onBlur: $setup.handleBlur
      }, null, 42, ["placeholder"]), [
        [vue.vModelText, $setup.model]
      ]),
      $setup.props.error ? (vue.openBlock(), vue.createElementBlock("div", {
        key: 0,
        class: "error-message"
      }, " *Email error or already exists ")) : vue.createCommentVNode("v-if", true)
    ]);
  }
  const P_2_C_4 = /* @__PURE__ */ _export_sfc(_sfc_main$X, [["render", _sfc_render$X], ["__scopeId", "data-v-c6bd4e84"], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U2_components/P_2/P_2_C_4/P_2_C_4.vue"]]);
  const inputProps$2 = {
    modelValue: {
      type: [String, Number],
      default: ""
    },
    placeholder: {
      type: String,
      default: "*Please enter your phone number"
    },
    disabled: {
      type: Boolean,
      default: false
    },
    type: {
      type: String,
      default: "number"
    }
  };
  const inputEmits$2 = {
    // 用于 v-model
    "update:modelValue": (value) => true,
    // 透传 uni-app 的原生事件
    "input": (event) => true,
    "focus": (event) => true,
    "blur": (event) => true
  };
  const _sfc_main$W = /* @__PURE__ */ vue.defineComponent({
    __name: "P_2_C_5",
    props: /* @__PURE__ */ vue.mergeModels(inputProps$2, {
      "modelValue": { type: [String, Number] },
      "modelModifiers": {}
    }),
    emits: /* @__PURE__ */ vue.mergeModels(inputEmits$2, ["update:modelValue"]),
    setup(__props, { expose: __expose, emit: __emit }) {
      __expose();
      const props = __props;
      const emit2 = __emit;
      const model = vue.useModel(__props, "modelValue");
      const handleEvent = (eventName, event) => {
        emit2(eventName, event);
      };
      const style = vue.computed(() => ({
        left: "46px",
        top: "429px",
        width: "296px",
        height: "40px",
        lineHeight: "22px",
        borderRadius: "50px",
        backgroundColor: "rgba(245,235,224,1)",
        border: "1px solid rgba(212,157,80,1)",
        zIndex: 3,
        position: "absolute",
        boxSizing: "border-box",
        padding: "0 15px"
      }));
      const __returned__ = { props, emit: emit2, model, handleEvent, style };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$W(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      "div",
      {
        style: vue.normalizeStyle($setup.style)
      },
      [
        vue.withDirectives(vue.createElementVNode("input", {
          id: "P_2_E_9",
          "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.model = $event),
          class: "input-element",
          placeholder: $setup.props.placeholder,
          disabled: $setup.props.disabled,
          type: $setup.props.type,
          onInput: _cache[1] || (_cache[1] = ($event) => $setup.handleEvent("input", $event)),
          onFocus: _cache[2] || (_cache[2] = ($event) => $setup.handleEvent("focus", $event)),
          onBlur: _cache[3] || (_cache[3] = ($event) => $setup.handleEvent("blur", $event))
        }, null, 40, ["placeholder", "disabled", "type"]), [
          [vue.vModelDynamic, $setup.model]
        ])
      ],
      4
      /* STYLE */
    );
  }
  const P_2_C_5 = /* @__PURE__ */ _export_sfc(_sfc_main$W, [["render", _sfc_render$W], ["__scopeId", "data-v-a5b714bd"], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U2_components/P_2/P_2_C_5/P_2_C_5.vue"]]);
  const inputProps$1 = {
    modelValue: {
      type: [String, Number],
      default: ""
    },
    placeholder: {
      type: String,
      default: "*Please enter your password"
    },
    disabled: {
      type: Boolean,
      default: false
    }
  };
  const inputEmits$1 = {
    "update:modelValue": (value) => true,
    "input": (event) => true,
    "focus": (event) => true,
    "blur": (event) => true
  };
  const _sfc_main$V = /* @__PURE__ */ vue.defineComponent({
    __name: "P_2_C_6",
    props: /* @__PURE__ */ vue.mergeModels(inputProps$1, {
      "modelValue": { type: String },
      "modelModifiers": {}
    }),
    emits: /* @__PURE__ */ vue.mergeModels(inputEmits$1, ["update:modelValue"]),
    setup(__props, { expose: __expose, emit: __emit }) {
      __expose();
      const props = __props;
      const emit2 = __emit;
      const model = vue.useModel(__props, "modelValue");
      const handleEvent = (eventName, event) => {
        emit2(eventName, event);
      };
      const style = vue.computed(() => ({
        left: "46px",
        top: "494px",
        width: "296px",
        height: "40px",
        lineHeight: "22px",
        borderRadius: "50px",
        backgroundColor: "rgba(245,235,224,1)",
        border: "1px solid rgba(212,157,80,1)",
        zIndex: 3,
        position: "absolute",
        boxSizing: "border-box",
        padding: "0 15px"
      }));
      const __returned__ = { props, emit: emit2, model, handleEvent, style };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$V(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      "div",
      {
        style: vue.normalizeStyle($setup.style)
      },
      [
        vue.withDirectives(vue.createElementVNode("input", {
          id: "P_2_E_1",
          "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.model = $event),
          class: "input-element",
          placeholder: $setup.props.placeholder,
          disabled: $setup.props.disabled,
          password: true,
          onInput: _cache[1] || (_cache[1] = ($event) => $setup.handleEvent("input", $event)),
          onFocus: _cache[2] || (_cache[2] = ($event) => $setup.handleEvent("focus", $event)),
          onBlur: _cache[3] || (_cache[3] = ($event) => $setup.handleEvent("blur", $event))
        }, null, 40, ["placeholder", "disabled"]), [
          [vue.vModelText, $setup.model]
        ])
      ],
      4
      /* STYLE */
    );
  }
  const P_2_C_6 = /* @__PURE__ */ _export_sfc(_sfc_main$V, [["render", _sfc_render$V], ["__scopeId", "data-v-8c30380c"], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U2_components/P_2/P_2_C_6/P_2_C_6.vue"]]);
  const inputProps = {
    modelValue: {
      type: String,
      default: ""
    },
    passwordToMatch: {
      type: String,
      default: "",
      required: true
    },
    placeholder: {
      type: String,
      default: "*Please confirm your password"
    }
  };
  const inputEmits = {
    "update:modelValue": (value) => true,
    "blur": (event) => true
  };
  const _sfc_main$U = /* @__PURE__ */ vue.defineComponent({
    __name: "P_2_C_7",
    props: /* @__PURE__ */ vue.mergeModels(inputProps, {
      "modelValue": { type: String },
      "modelModifiers": {}
    }),
    emits: /* @__PURE__ */ vue.mergeModels(inputEmits, ["update:modelValue"]),
    setup(__props, { expose: __expose, emit: __emit }) {
      __expose();
      const props = __props;
      const emit2 = __emit;
      const model = vue.useModel(__props, "modelValue");
      const isMatch = vue.computed(() => {
        if (!model.value) {
          return true;
        }
        return model.value === props.passwordToMatch;
      });
      const handleBlur = (event) => {
        emit2("blur", event);
      };
      const style = vue.computed(() => ({
        position: "absolute",
        left: "46px",
        top: "559px",
        width: "296px",
        height: "60px",
        zIndex: 3
      }));
      const __returned__ = { props, emit: emit2, model, isMatch, handleBlur, style };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$U(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      "div",
      {
        class: "confirm-password-container",
        style: vue.normalizeStyle($setup.style)
      },
      [
        vue.withDirectives(vue.createElementVNode("input", {
          "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.model = $event),
          class: vue.normalizeClass(["input-field", { "error-border": !$setup.isMatch && $setup.model }]),
          placeholder: $setup.props.placeholder,
          password: true,
          onBlur: $setup.handleBlur
        }, null, 42, ["placeholder"]), [
          [vue.vModelText, $setup.model]
        ]),
        !$setup.isMatch && $setup.model ? (vue.openBlock(), vue.createElementBlock("div", {
          key: 0,
          class: "error-message"
        }, " *Passwords do not match ")) : vue.createCommentVNode("v-if", true)
      ],
      4
      /* STYLE */
    );
  }
  const P_2_C_7 = /* @__PURE__ */ _export_sfc(_sfc_main$U, [["render", _sfc_render$U], ["__scopeId", "data-v-bc455a6c"], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U2_components/P_2/P_2_C_7/P_2_C_7.vue"]]);
  function useControl$u(emit2) {
    const handleChange = (e) => {
      const target = e.target;
      emit2("update:modelValue", target.checked);
      emit2("change", target.checked);
    };
    return {
      handleChange
    };
  }
  function useComponentState(props, emit2) {
    const model = vue.computed({
      get() {
        return props.modelValue;
      },
      set(val) {
        emit2("update:modelValue", val);
      }
    });
    const isDisabled = vue.computed(() => props.disabled);
    const inputId = vue.computed(() => props.id || "p_2_c_8_checkbox");
    return {
      model,
      isDisabled,
      inputId
    };
  }
  const isString = (val) => typeof val === "string";
  const isNumber = (val) => typeof val === "number";
  const isBoolean = (val) => typeof val === "boolean";
  const checkboxProps = {
    modelValue: {
      type: [Boolean, String, Number],
      default: true
    },
    disabled: Boolean,
    id: String
  };
  const checkboxEmits = {
    "update:modelValue": (val) => isBoolean(val) || isString(val) || isNumber(val),
    "change": (val) => isBoolean(val) || isString(val) || isNumber(val)
  };
  function useUi$f(props) {
    const ui = vue.reactive({
      containerStyle: {
        position: "absolute",
        left: "80px",
        top: "666px",
        width: "100%",
        height: "22px",
        display: "flex",
        alignItems: "center",
        zIndex: 3,
        cursor: "pointer"
      },
      labelStyle: {
        lineHeight: "19px",
        color: "rgba(161,98,34,1)",
        fontSize: "13px",
        textAlign: "left",
        fontFamily: "SourceHanSansSC-light"
      },
      customCheckboxStyle: vue.computed(() => ({
        display: "inline-block",
        width: "13px",
        height: "13px",
        marginRight: "5px",
        borderRadius: "50%",
        transition: "background-color 0.2s ease",
        border: "2px solid rgba(161,98,34,1)",
        backgroundColor: props.modelValue ? "rgba(162,239,77,1)" : "rgba(188, 188, 188, 1)"
      }))
    });
    return { ui };
  }
  const _sfc_main$T = /* @__PURE__ */ vue.defineComponent({
    __name: "P_2_C_8",
    props: checkboxProps,
    emits: checkboxEmits,
    setup(__props, { expose: __expose, emit: __emit }) {
      __expose();
      const props = __props;
      const emit2 = __emit;
      const { model, isDisabled, inputId } = useComponentState(props, emit2);
      const { handleChange } = useControl$u(emit2);
      const { ui } = useUi$f(props);
      const __returned__ = { props, emit: emit2, model, isDisabled, inputId, handleChange, ui };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$T(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("label", {
      for: $setup.inputId,
      style: vue.normalizeStyle($setup.ui.containerStyle)
    }, [
      vue.withDirectives(vue.createElementVNode("input", {
        type: "checkbox",
        id: $setup.inputId,
        "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.model = $event),
        disabled: $setup.isDisabled,
        onChange: _cache[1] || (_cache[1] = (...args) => $setup.handleChange && $setup.handleChange(...args)),
        class: "hidden-checkbox"
      }, null, 40, ["id", "disabled"]), [
        [vue.vModelCheckbox, $setup.model]
      ]),
      vue.createElementVNode(
        "span",
        {
          style: vue.normalizeStyle($setup.ui.customCheckboxStyle)
        },
        null,
        4
        /* STYLE */
      ),
      vue.createElementVNode(
        "div",
        {
          id: "P_2_E_14",
          style: vue.normalizeStyle($setup.ui.labelStyle)
        },
        " Remember account and password ",
        4
        /* STYLE */
      )
    ], 12, ["for"]);
  }
  const P_2_C_8 = /* @__PURE__ */ _export_sfc(_sfc_main$T, [["render", _sfc_render$T], ["__scopeId", "data-v-b17742d8"], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U2_components/P_2/P_2_C_8/P_2_C_8.vue"]]);
  function useComponentRouter() {
    const navigateOnRegisterSuccess = () => {
      formatAppLog("log", "at U2_components/P_2/P_2_C_9/P_2_C_9_U5_router.ts:11", "[Component Router] 注册成功，触发导航...");
      appNavigate("P_2_C_9");
    };
    return {
      navigateOnRegisterSuccess
    };
  }
  function useRegistrationFormAdapter() {
    const registerFormStore = useRegisterFormStore();
    const { formData, formError } = storeToRefs(registerFormStore);
    const validateForm = registerFormStore.register;
    const resetForm = registerFormStore.resetForm;
    return {
      formData,
      // 响应式的表单数据
      formError,
      // 响应式的错误状态
      validateForm,
      // 验证表单的 action
      resetForm
      // 重置表单的 action
    };
  }
  class E_1_12 {
    constructor(userId) {
      this.userId = userId;
    }
  }
  class E_1_13 {
    constructor(reason) {
      this.reason = reason;
    }
  }
  async function registerUser(payload) {
    formatAppLog("log", "at U3_api/P_1_api.ts:10", "[P_1_api] Calling /auth/Register API with:", payload);
    try {
      const response = await postWithToast("/auth/Register", payload, { mode: "auto" });
      formatAppLog("log", "at U3_api/P_1_api.ts:13", "[P_1_api] Received /auth/Register API response:", response);
      return response;
    } catch (error) {
      formatAppLog("error", "at U3_api/P_1_api.ts:16", "[P_1_api] Call to /auth/Register API failed:", error == null ? void 0 : error.message);
      throw error;
    }
  }
  class UserRegistrationService {
    constructor(repository) {
      this.repository = repository;
    }
    /**
       * D_1_11 用户注册领域服务方法
       * @param firstName - 用户名字（string，对应 T_5_0_10）
       * @param lastName - 用户姓氏（string，对应 T_5_0_11）
       * @param email - 用户邮箱（string，对应 T_5_0_1）
       * @param phoneNumber - 用户电话号码（string，对应 T_5_0_12）
       * @param password - 用户密码（string，对应 T_5_0_2）
       * @param confirmPassword - 用于校验密码一致性（string）
       * @param rememberAccountAndPassword - 是否记住账号和密码（boolean，对应 T_5_0_13）
       * @returns 注册成功事件 E_1_12 或注册失败事件 E_1_13
       */
    async D_1_11(formData) {
      const {
        firstName,
        lastName,
        email,
        phoneNumber,
        password,
        confirmPassword,
        rememberAccountAndPassword
      } = formData;
      try {
        const existingUser = await this.repository.getAggregate(email, T_5_0_0);
        const newUser = T_5_0_0.register(
          firstName,
          lastName,
          email,
          phoneNumber,
          password,
          confirmPassword,
          existingUser,
          // 传入现有用户进行重复检查
          rememberAccountAndPassword
        );
        formatAppLog("log", "at U9_domain/U9_1_services/P_1_D_1.ts:82", `[UserRegistrationService] 准备通过 P_1_api 向远程服务器注册用户: ${email}`);
        const apiPayload = {
          fName: firstName,
          lName: lastName,
          email,
          password,
          cellular: phoneNumber,
          refID: 0
        };
        const apiResponse = await registerUser(apiPayload);
        formatAppLog("log", "at U9_domain/U9_1_services/P_1_D_1.ts:94", "[UserRegistrationService] 从 P_1_api 收到远程注册响应:", apiResponse);
        if (apiResponse.status < 0) {
          const errormessage = apiResponse.message || "远程服务器注册失败，原因未知。";
          formatAppLog("error", "at U9_domain/U9_1_services/P_1_D_1.ts:100", `[UserRegistrationService] 远程注册失败 (${email}): ${errormessage}`);
          return new E_1_13(errormessage);
        } else {
          const funTimeID = apiResponse.funTimeID || "1";
          const authToken = apiResponse.authToken || "default_authToken";
          const updatedUser = new T_5_0_0(
            newUser.email,
            newUser.password,
            new T_5_0_3(funTimeID),
            // 使用远程返回的 funTimeID 重新创建 userId Value Object
            newUser.username,
            newUser.role,
            new T_5_0_3(authToken),
            newUser.refreshToken,
            newUser.expiresAt,
            newUser.rememberMe,
            newUser.firstName,
            newUser.lastName,
            newUser.phoneNumber,
            newUser.rememberAccountPassword
          );
          await this.repository.saveAggregate(updatedUser);
          formatAppLog("log", "at U9_domain/U9_1_services/P_1_D_1.ts:128", `[UserRegistrationService] 用户 ${email} 已在远程服务器成功注册，并已在本地保存 funTimeID: ${funTimeID}`);
          return new E_1_12(updatedUser.userId);
        }
      } catch (error) {
        formatAppLog("error", "at U9_domain/U9_1_services/P_1_D_1.ts:135", "[UserRegistrationService] 用户注册过程中发生错误:", error.message);
        return new E_1_13(error.message || "用户注册过程中发生意外错误。");
      }
    }
  }
  async function domainRegisterUser(formData) {
    formatAppLog("log", "at U2_components/P_2/P_2_C_9/P_2_C_9_U9_DOMAIN.ts:24", "[C9_DOMAIN] 开始执行注册业务流程...", formData);
    try {
      const repository = RepositoryUtil.createRepository();
      const registrationService = new UserRegistrationService(repository);
      formatAppLog("log", "at U2_components/P_2/P_2_C_9/P_2_C_9_U9_DOMAIN.ts:35", "[C9_DOMAIN] 正在调用 UserRegistrationService.D_1_11...");
      const domainEvent = await registrationService.D_1_11(formData);
      if ("userId" in domainEvent) {
        formatAppLog("log", "at U2_components/P_2/P_2_C_9/P_2_C_9_U9_DOMAIN.ts:43", "[C9_DOMAIN] 领域服务返回成功事件 E_1_12");
        return {
          success: true,
          userId: domainEvent.userId.value
        };
      } else {
        formatAppLog("error", "at U2_components/P_2/P_2_C_9/P_2_C_9_U9_DOMAIN.ts:49", "[C9_DOMAIN] 领域服务返回失败事件 E_1_13:", domainEvent.reason);
        return {
          success: false,
          error: domainEvent.reason
        };
      }
    } catch (error) {
      formatAppLog("error", "at U2_components/P_2/P_2_C_9/P_2_C_9_U9_DOMAIN.ts:57", "[C9_DOMAIN] 在执行注册流程时捕获到未知异常:", error);
      return {
        success: false,
        error: error.message || "An unexpected error occurred."
      };
    }
  }
  function useComponentControl(send) {
    const { formData, validateForm } = useRegistrationFormAdapter();
    const { navigateOnRegisterSuccess } = useComponentRouter();
    const userStore2 = useUserStore();
    const handleClick = async () => {
      formatAppLog("log", "at U2_components/P_2/P_2_C_9/P_2_C_9_control.ts:28", "[Control] Sending REGISTER event to FSM to start loading state...");
      send({ type: "REGISTER", data: formData.value });
      try {
        const isFormValid = await validateForm();
        if (!isFormValid) {
          formatAppLog("warn", "at U2_components/P_2/P_2_C_9/P_2_C_9_control.ts:34", "[Control] Form validation failed.");
          formatAppLog("log", "at U2_components/P_2/P_2_C_9/P_2_C_9_control.ts:35", "[Control] Sending FAIL event to FSM to stop loading state.");
          send({ type: "FAIL", error: "Form validation failed" });
          return;
        }
        const result = await domainRegisterUser({
          firstName: formData.value.firstName,
          lastName: formData.value.lastName,
          email: formData.value.email,
          phoneNumber: formData.value.phone,
          password: formData.value.password,
          confirmPassword: formData.value.confirmPassword,
          rememberAccountAndPassword: formData.value.rememberMe
        });
        if (result.success && result.userId) {
          formatAppLog("log", "at U2_components/P_2/P_2_C_9/P_2_C_9_control.ts:51", `[Control] Registration successful! UserID: ${result.userId}`);
          const successPayload = { userId: result.userId, authToken: result.authToken || "temp_token" };
          userStore2.setLoggedInUser(successPayload);
          navigateOnRegisterSuccess();
          formatAppLog("log", "at U2_components/P_2/P_2_C_9/P_2_C_9_control.ts:55", "[Control] Sending SUCCESS event to FSM to stop loading state.");
          send({ type: "SUCCESS", data: successPayload });
        } else {
          const errorMessage = result.error || "Registration failed";
          formatAppLog("error", "at U2_components/P_2/P_2_C_9/P_2_C_9_control.ts:59", "[Control] Registration failed in domain:", errorMessage);
          await reportError({ module: "P_2_C_9_Register", errorMessage });
          formatAppLog("log", "at U2_components/P_2/P_2_C_9/P_2_C_9_control.ts:62", "[Control] Sending FAIL event to FSM to stop loading state.");
          send({ type: "FAIL", error: errorMessage });
        }
      } catch (e) {
        formatAppLog("error", "at U2_components/P_2/P_2_C_9/P_2_C_9_control.ts:66", "[Control] An exception occurred during registration:", e.message);
        await reportError({ module: "P_2_C_9_Register_Exception", errorMessage: e.message, stackTrace: e.stack });
        formatAppLog("log", "at U2_components/P_2/P_2_C_9/P_2_C_9_control.ts:69", "[Control] Sending FAIL event to FSM to stop loading state.");
        send({ type: "FAIL", error: e.message });
      }
    };
    return {
      handleClick
    };
  }
  const _sfc_main$S = /* @__PURE__ */ vue.defineComponent({
    __name: "P_2_C_9",
    setup(__props, { expose: __expose }) {
      __expose();
      const { state, send } = useAppMachine();
      const { handleClick } = useComponentControl(send);
      const isLoading = vue.computed(() => state.value.matches("registering"));
      const isDisabled = vue.computed(() => state.value.matches("registering"));
      const buttonStyle = vue.computed(() => ({
        left: "46.5px",
        top: "702px",
        width: "300px",
        height: "40px",
        borderRadius: "50px",
        background: "linear-gradient(180deg, rgba(67,214,215,1) 0%, rgba(17,116,117,1) 100%)",
        zIndex: 3,
        position: "absolute",
        border: "none",
        color: "white",
        fontSize: "16px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        transition: "opacity 0.2s ease-in-out",
        // 关键: cursor 和 opacity 直接依赖 control 返回的 isDisabled 状态
        cursor: isDisabled.value ? "not-allowed" : "pointer",
        opacity: isDisabled.value ? 0.6 : 1
      }));
      const __returned__ = { state, send, handleClick, isLoading, isDisabled, buttonStyle };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$S(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("button", {
      id: "P_2_E_15",
      class: "uni-button-reset",
      style: vue.normalizeStyle($setup.buttonStyle),
      disabled: $setup.isDisabled,
      "aria-busy": $setup.isLoading,
      onClick: _cache[0] || (_cache[0] = (...args) => $setup.handleClick && $setup.handleClick(...args))
    }, [
      vue.createCommentVNode(" 根据加载状态切换按钮文本 "),
      $setup.isLoading ? (vue.openBlock(), vue.createElementBlock("span", { key: 0 }, "Registering...")) : (vue.openBlock(), vue.createElementBlock("span", { key: 1 }, "Register"))
    ], 12, ["disabled", "aria-busy"]);
  }
  const P_2_C_9 = /* @__PURE__ */ _export_sfc(_sfc_main$S, [["render", _sfc_render$S], ["__scopeId", "data-v-866b1ed7"], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U2_components/P_2/P_2_C_9/P_2_C_9.vue"]]);
  const alertProps = {
    visible: {
      type: Boolean,
      default: false
    },
    text: {
      type: String,
      default: "*Information error"
    }
  };
  function useUi$e() {
    const ui = vue.reactive({
      style: {
        left: "70px",
        top: "762px",
        width: "100%",
        height: "20px",
        lineHeight: "19px",
        color: "rgba(255,0,0,1)",
        fontSize: "13px",
        textAlign: "left",
        fontFamily: "PingFangSC-regular",
        zIndex: 3,
        position: "absolute"
      }
    });
    return { ui };
  }
  const _sfc_main$R = /* @__PURE__ */ vue.defineComponent({
    __name: "P_2_C_10",
    props: alertProps,
    setup(__props, { expose: __expose }) {
      __expose();
      const props = __props;
      const { ui } = useUi$e();
      const __returned__ = { props, ui };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$R(_ctx, _cache, $props, $setup, $data, $options) {
    return $setup.props.visible ? (vue.openBlock(), vue.createElementBlock(
      "div",
      {
        key: 0,
        id: "P_2_E_16",
        style: vue.normalizeStyle($setup.ui.style),
        role: "alert"
      },
      vue.toDisplayString($setup.props.text),
      5
      /* TEXT, STYLE */
    )) : vue.createCommentVNode("v-if", true);
  }
  const P_2_C_10 = /* @__PURE__ */ _export_sfc(_sfc_main$R, [["render", _sfc_render$R], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U2_components/P_2/P_2_C_10/P_2_C_10.vue"]]);
  const _sfc_main$Q = /* @__PURE__ */ vue.defineComponent({
    __name: "P_2",
    setup(__props, { expose: __expose }) {
      __expose();
      const { pageStyle } = useViewportScaler(394, 852);
      const registerFormStore = useRegisterFormStore();
      const { formData, formError } = storeToRefs(registerFormStore);
      const isFormInvalid = vue.computed(() => {
        const data = formData.value;
        return !data.firstName || !data.lastName || !data.email || !data.phone || !data.password || !data.confirmPassword;
      });
      const handleRegister = async () => {
        if (isFormInvalid.value) {
          registerFormStore.formError.message = "*Please check the registration information.";
          registerFormStore.formError.visible = true;
          return;
        }
        const success = await registerFormStore.register();
        if (success) {
          appNavigate("P_2_C_9");
        }
      };
      const __returned__ = { pageStyle, registerFormStore, formData, formError, isFormInvalid, handleRegister, P_2_C_1, P_2_C_2, P_2_C_3, P_2_C_4, P_2_C_5, P_2_C_6, P_2_C_7, P_2_C_8, P_2_C_9, P_2_C_10 };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$Q(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("div", { class: "page-container" }, [
      vue.createElementVNode(
        "div",
        {
          class: "content-wrapper",
          style: vue.normalizeStyle($setup.pageStyle)
        },
        [
          vue.createVNode($setup["P_2_C_1"]),
          vue.createVNode($setup["P_2_C_2"], {
            modelValue: $setup.formData.firstName,
            "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.formData.firstName = $event),
            placeholder: "*First Name"
          }, null, 8, ["modelValue"]),
          vue.createVNode($setup["P_2_C_3"], {
            modelValue: $setup.formData.lastName,
            "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => $setup.formData.lastName = $event),
            placeholder: "*Last Name"
          }, null, 8, ["modelValue"]),
          vue.createVNode($setup["P_2_C_4"], {
            modelValue: $setup.formData.email,
            "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => $setup.formData.email = $event),
            placeholder: "*Please enter your email"
          }, null, 8, ["modelValue"]),
          vue.createVNode($setup["P_2_C_5"], {
            modelValue: $setup.formData.phone,
            "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => $setup.formData.phone = $event),
            placeholder: "*Please enter your phone number"
          }, null, 8, ["modelValue"]),
          vue.createVNode($setup["P_2_C_6"], {
            modelValue: $setup.formData.password,
            "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => $setup.formData.password = $event),
            placeholder: "*Please enter your password"
          }, null, 8, ["modelValue"]),
          vue.createVNode($setup["P_2_C_7"], {
            modelValue: $setup.formData.confirmPassword,
            "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => $setup.formData.confirmPassword = $event),
            passwordToMatch: $setup.formData.password,
            placeholder: "*Please confirm your password"
          }, null, 8, ["modelValue", "passwordToMatch"]),
          vue.createVNode($setup["P_2_C_8"], {
            modelValue: $setup.formData.rememberMe,
            "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => $setup.formData.rememberMe = $event)
          }, null, 8, ["modelValue"]),
          vue.createVNode($setup["P_2_C_9"], {
            disabled: $setup.isFormInvalid,
            onClick: $setup.handleRegister
          }, null, 8, ["disabled"]),
          vue.createVNode($setup["P_2_C_10"], {
            visible: $setup.formError.visible,
            text: $setup.formError.message
          }, null, 8, ["visible", "text"]),
          vue.createElementVNode("div", { id: "P_2_E_3" }, "Register a new account"),
          vue.createElementVNode("div", { id: "P_2_E_4" })
        ],
        4
        /* STYLE */
      )
    ]);
  }
  const U1PagesP2 = /* @__PURE__ */ _export_sfc(_sfc_main$Q, [["render", _sfc_render$Q], ["__scopeId", "data-v-64473006"], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U1_pages/P_2.vue"]]);
  const styles$p = {
    position: "absolute",
    left: "345px",
    top: "28px",
    width: "24px",
    height: "24px",
    zIndex: 1
  };
  function mitt(n) {
    return { all: n = n || /* @__PURE__ */ new Map(), on: function(t, e) {
      var i = n.get(t);
      i ? i.push(e) : n.set(t, [e]);
    }, off: function(t, e) {
      var i = n.get(t);
      i && (e ? i.splice(i.indexOf(e) >>> 0, 1) : n.set(t, []));
    }, emit: function(t, e) {
      var i = n.get(t);
      i && i.slice().map(function(n2) {
        n2(e);
      }), (i = n.get("*")) && i.slice().map(function(n2) {
        n2(t, e);
      });
    } };
  }
  const _idSeed = /* @__PURE__ */ (() => {
    let i = 1;
    return () => (i++).toString(36);
  })();
  const _spanSeed = /* @__PURE__ */ (() => {
    let i = 1;
    return () => `sp_${(i++).toString(36)}_${Date.now().toString(36)}`;
  })();
  function newTraceId(key = "trace") {
    const t = Date.now().toString(36);
    return `${key}-${_idSeed()}-${t}`;
  }
  function defaultKeyFromType(type) {
    const raw = type.includes(":") ? type.split(":")[1] : type;
    return raw.toLowerCase();
  }
  function inferCallsite() {
    try {
      const e = new Error();
      const st = String(e.stack || "").split("\n");
      const line = st.find(
        (l) => /\/src\/.+\.(ts|js|vue)/.test(l) && !/\/src\/U15_event_bus\/event_bus\.ts/.test(l)
      );
      if (!line)
        return {};
      const mPath = line.match(/(\/src\/[^\s\):]+?\.(ts|js|vue))/);
      const mFn = line.match(/at\s+([^\s]+)\s+\(/);
      const module = mPath ? mPath[1].replace(/^.*?(\/src\/)/, "src/") : void 0;
      const fn = mFn ? mFn[1] : void 0;
      return { module, fn };
    } catch {
      return {};
    }
  }
  const AMBIENT_KEY = "__APP_TRACE_CTX_STACK__";
  function getStack() {
    const g = globalThis;
    if (!Array.isArray(g[AMBIENT_KEY]))
      g[AMBIENT_KEY] = [];
    return g[AMBIENT_KEY];
  }
  function peekCtx() {
    const s = getStack();
    return s[s.length - 1];
  }
  function pushCtx(ctx) {
    getStack().push(ctx);
    globalThis.__APP_TRACE_CTX__ = ctx;
  }
  function popCtx() {
    const s = getStack();
    s.pop();
    globalThis.__APP_TRACE_CTX__ = s[s.length - 1];
  }
  const _bus = mitt();
  const eventBus = _bus;
  const _rawEmit = _bus.emit.bind(_bus);
  eventBus.emit = (type, payload) => {
    var _a2;
    const origin = inferCallsite();
    const parent = peekCtx();
    const p = payload && typeof payload === "object" ? payload : {};
    if (!p.traceKey)
      p.traceKey = defaultKeyFromType(type);
    if (!p.traceId)
      p.traceId = (parent == null ? void 0 : parent.traceId) || newTraceId(p.traceKey);
    if (!p.parentId && (parent == null ? void 0 : parent.span))
      p.parentId = parent.span;
    if (!p.span)
      p.span = _spanSeed();
    if (!p.origin)
      p.origin = origin;
    if (type.startsWith("CMD:")) {
      (_a2 = CICDReporter == null ? void 0 : CICDReporter.cmd) == null ? void 0 : _a2.call(CICDReporter, type, p.traceKey, {
        traceId: p.traceId,
        parentId: p.parentId,
        span: p.span,
        origin: p.origin
      }, { ...p });
    }
    _rawEmit(type, p);
  };
  const _rawOn = _bus.on.bind(_bus);
  const _rawOff = _bus.off.bind(_bus);
  const _wrapMap = /* @__PURE__ */ new Map();
  function on(type, handler) {
    const wrapped = (payload) => {
      var _a2;
      const callsite = inferCallsite();
      const p = payload && typeof payload === "object" ? payload : {};
      if (!p.span)
        p.span = _spanSeed();
      const ctx = {
        traceId: p.traceId || newTraceId(defaultKeyFromType(String(type))),
        traceKey: p.traceKey || defaultKeyFromType(String(type)),
        span: p.span,
        origin: p.origin,
        handler: callsite
      };
      pushCtx(ctx);
      if (String(type).startsWith("EVT:")) {
        (_a2 = CICDReporter == null ? void 0 : CICDReporter.evt) == null ? void 0 : _a2.call(CICDReporter, String(type), ctx.traceKey, "success", {
          traceId: ctx.traceId,
          parentId: p.parentId,
          span: ctx.span,
          handler: callsite
        }, { ...p, handler: callsite });
      }
      try {
        handler(payload);
      } finally {
        popCtx();
      }
    };
    _wrapMap.set(handler, wrapped);
    _rawOn(type, wrapped);
  }
  function off(type, handler) {
    const wrapped = _wrapMap.get(handler) || handler;
    _rawOff(type, wrapped);
    _wrapMap.delete(handler);
  }
  eventBus.on = on;
  eventBus.off = off;
  class BLEControl {
    constructor() {
      this.isAdapterOpen = false;
      this.isDiscovering = false;
    }
    initialize() {
      return new Promise((resolve, reject) => {
        uni.openBluetoothAdapter({
          success: () => {
            this.isAdapterOpen = true;
            this.registerListeners();
            resolve();
          },
          fail: reject
        });
      });
    }
    registerListeners() {
      uni.onBluetoothDeviceFound((res) => {
        const funRocDevices = res.devices.filter((d) => d.name && d.name.includes("FunROC"));
        funRocDevices.forEach((device) => {
          eventBus.emit("EVT:DEVICE_DISCOVERED", { device });
        });
      });
      uni.onBLEConnectionStateChange((res) => {
        if (res.connected) {
          eventBus.emit("EVT:DEVICE_CONNECTED", { deviceId: res.deviceId });
        } else {
          eventBus.emit("EVT:DEVICE_DISCONNECTED", { deviceId: res.deviceId });
        }
      });
      uni.onBLECharacteristicValueChange((res) => {
        eventBus.emit("CMD:PROCESS_BLE_NOTIFICATION", { deviceId: res.deviceId, value: res.value });
      });
    }
    startScan() {
      if (!this.isAdapterOpen)
        return;
      if (this.isDiscovering) {
        formatAppLog("log", "at U10_service/S_1/S_1_M_1_control.ts:54", "[BLE Control] Scan already in progress.");
        return;
      }
      formatAppLog("log", "at U10_service/S_1/S_1_M_1_control.ts:57", "[BLE Control] Starting device scan...");
      uni.startBluetoothDevicesDiscovery({
        allowDuplicatesKey: false,
        // ✅ *** FIX 1: Set state only on success ***
        success: () => {
          this.isDiscovering = true;
        },
        fail: (err) => {
          this.isDiscovering = false;
          formatAppLog("warn", "at U10_service/S_1/S_1_M_1_control.ts:66", "[BLE Control] start discovery failed:", err);
        }
      });
    }
    stopScan() {
      if (!this.isAdapterOpen) {
        formatAppLog("log", "at U10_service/S_1/S_1_M_1_control.ts:73", "[BLE Control] Adapter not open, skipping stopScan.");
        return;
      }
      if (!this.isDiscovering) {
        formatAppLog("log", "at U10_service/S_1/S_1_M_1_control.ts:79", "[BLE Control] Not in discovering state, skipping native stop call.");
        return;
      }
      formatAppLog("log", "at U10_service/S_1/S_1_M_1_control.ts:82", "[BLE Control] Stopping device scan...");
      uni.stopBluetoothDevicesDiscovery({
        // ✅ *** FIX 2: Set state only on success ***
        success: () => {
          this.isDiscovering = false;
        },
        fail: (err) => {
          this.isDiscovering = false;
          formatAppLog("warn", "at U10_service/S_1/S_1_M_1_control.ts:91", "[BLE Control] stop discovery failed:", err);
        }
      });
    }
    connect(deviceId) {
      return new Promise((resolve, reject) => {
        uni.createBLEConnection({
          deviceId,
          // ✅ *** FIX 3: Add a reasonable timeout ***
          timeout: 8e3,
          // 8 seconds
          success: () => resolve(),
          fail: (err) => {
            formatAppLog("error", "at U10_service/S_1/S_1_M_1_control.ts:104", `[BLE Control] createBLEConnection failed for ${deviceId}:`, err);
            reject(err);
          }
        });
      });
    }
    disconnect(deviceId) {
      return new Promise((resolve, reject) => {
        uni.closeBLEConnection({
          deviceId,
          success: () => resolve(),
          fail: (err) => {
            formatAppLog("error", "at U10_service/S_1/S_1_M_1_control.ts:117", "[BLE Control] closeBLEConnection failed:", deviceId, err);
            reject(err);
          }
        });
      });
    }
  }
  const bleControl = new BLEControl();
  var BLEBehavior = /* @__PURE__ */ ((BLEBehavior2) => {
    BLEBehavior2["CONNECT_DEVICE"] = "B-059-CONNECT";
    BLEBehavior2["DISCONNECT_DEVICE"] = "B-056-B-057";
    BLEBehavior2["PAGE_3_CLOSE"] = "B-018";
    BLEBehavior2["PAGE_3_INIT_SCAN"] = "B-023";
    BLEBehavior2["SELECT_LEFT_TEAM"] = "B-020";
    BLEBehavior2["SELECT_RIGHT_TEAM"] = "B-022";
    BLEBehavior2["MANUAL_SCAN"] = "B-059-SCAN";
    return BLEBehavior2;
  })(BLEBehavior || {});
  class BLEDispatcher {
    constructor() {
      this.scanTimeoutId = null;
    }
    /**
     * dispatch 方法现在接收一个类型安全的 DTO 对象。
     * @param payload - 符合 DispatchPayloadDTO 联合类型的 DTO 对象。
     */
    async dispatch(payload) {
      const store = useBluetoothStore();
      formatAppLog("log", "at U10_service/S_1/S_1_M_4_U2_components.ts:23", `[S_1_M_4] Dispatching:`, payload);
      switch (payload.behavior) {
        case BLEBehavior.PAGE_3_INIT_SCAN:
        case BLEBehavior.MANUAL_SCAN:
          await this.handleScan(3e3, store);
          break;
        case BLEBehavior.CONNECT_DEVICE:
          await bleControl.connect(payload.deviceId);
          break;
        case BLEBehavior.DISCONNECT_DEVICE:
          await bleControl.disconnect(payload.deviceId);
          break;
        case BLEBehavior.SELECT_LEFT_TEAM:
          store.selectLeftTeam(payload.teamName);
          break;
        case BLEBehavior.SELECT_RIGHT_TEAM:
          store.selectRightTeam(payload.teamName);
          break;
        case BLEBehavior.PAGE_3_CLOSE:
          formatAppLog("log", "at U10_service/S_1/S_1_M_4_U2_components.ts:53", "[S_1_M_4] Forwarding navigation for PAGE_3_CLOSE to router service.");
          break;
        default:
          const exhaustiveCheck = payload;
          formatAppLog("warn", "at U10_service/S_1/S_1_M_4_U2_components.ts:59", `[S_1_M_4] Unknown behavior:`, exhaustiveCheck);
      }
    }
    async handleScan(duration, store) {
      if (store.isScanning) {
        formatAppLog("log", "at U10_service/S_1/S_1_M_4_U2_components.ts:65", "[S_1_M_4] Scan already in progress.");
        return;
      }
      if (this.scanTimeoutId) {
        clearTimeout(this.scanTimeoutId);
      }
      store.clearUnconnectedList();
      if (store.leftDevice.deviceId && !store.leftDevice.isConnected) {
        formatAppLog("log", "at U10_service/S_1/S_1_M_4_U2_components.ts:77", `[S_1_M_4] Clearing stale left device slot: ${store.leftDevice.deviceId}`);
        store.clearDeviceSlot(store.leftDevice.deviceId);
      }
      if (store.rightDevice.deviceId && !store.rightDevice.isConnected) {
        formatAppLog("log", "at U10_service/S_1/S_1_M_4_U2_components.ts:81", `[S_1_M_4] Clearing stale right device slot: ${store.rightDevice.deviceId}`);
        store.clearDeviceSlot(store.rightDevice.deviceId);
      }
      store.setScanningState(true);
      bleControl.startScan();
      this.scanTimeoutId = setTimeout(async () => {
        formatAppLog("log", "at U10_service/S_1/S_1_M_4_U2_components.ts:89", `[S_1_M_4] Scan timeout after ${duration / 1e3}s. Stopping scan.`);
        bleControl.stopScan();
        store.setScanningState(false);
        this.scanTimeoutId = null;
      }, duration);
    }
  }
  const bleDispatcher = new BLEDispatcher();
  function closePage() {
    const payload = {
      behavior: BLEBehavior.PAGE_3_CLOSE
    };
    return bleDispatcher.dispatch(payload);
  }
  function useP3C1Control() {
    const handleClick = () => {
      formatAppLog("log", "at U2_components/P_3/P_3_C_1/P_3_C_1_control.ts:13", "[P_3_C_1_control] Close button clicked. Calling local service.");
      closePage();
    };
    return {
      handleClick
    };
  }
  const _sfc_main$P = /* @__PURE__ */ vue.defineComponent({
    __name: "P_3_C_1",
    setup(__props, { expose: __expose }) {
      __expose();
      const { handleClick } = useP3C1Control();
      const __returned__ = { handleClick, get styles() {
        return styles$p;
      } };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$P(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      vue.Fragment,
      null,
      [
        vue.createTextVNode("   "),
        vue.createElementVNode(
          "div",
          {
            onClick: _cache[0] || (_cache[0] = (...args) => $setup.handleClick && $setup.handleClick(...args)),
            style: vue.normalizeStyle($setup.styles),
            class: "image-button"
          },
          null,
          4
          /* STYLE */
        )
      ],
      64
      /* STABLE_FRAGMENT */
    );
  }
  const P_3_C_1 = /* @__PURE__ */ _export_sfc(_sfc_main$P, [["render", _sfc_render$P], ["__scopeId", "data-v-bed35009"], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U2_components/P_3/P_3_C_1/P_3_C_1.vue"]]);
  function useP3C2Store() {
    const btStore = useBluetoothStore();
    const { leftDevice } = storeToRefs(btStore);
    const connectionState = vue.computed(
      () => leftDevice.value.isConnected ? "connected" : "disconnected"
    );
    const teamName = vue.computed(() => leftDevice.value.teamName ?? "队伍1");
    const cardImage = vue.computed(
      () => leftDevice.value.isConnected ? "/static/images/P_3_E_3_connected.png" : "/static/images/P_3_E_3.png"
    );
    return {
      connectionState,
      teamName,
      cardImage
    };
  }
  function useP3C2Control() {
    const storeData = useP3C2Store();
    return {
      ...storeData
    };
  }
  const styles_P_3_E_3 = {
    position: "absolute",
    left: "24.5px",
    top: "95px",
    width: "162px",
    height: "162px",
    zIndex: 1,
    backgroundSize: "contain",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat"
  };
  const styles_P_3_E_4 = {
    position: "absolute",
    left: "62.5px",
    top: "172px",
    width: "86px",
    height: "22px",
    lineHeight: "22px",
    color: "rgba(0,0,0,1)",
    fontSize: "15px",
    textAlign: "left",
    fontFamily: "PingFangSC-regular",
    zIndex: 2
  };
  const styles_P_3_E_5 = {
    position: "absolute",
    left: "62.5px",
    top: "172px",
    width: "86px",
    height: "22px",
    lineHeight: "22px",
    color: "rgba(0,0,0,1)",
    fontSize: "15px",
    textAlign: "left",
    fontFamily: "PingFangSC-regular",
    zIndex: 2
  };
  const _sfc_main$O = /* @__PURE__ */ vue.defineComponent({
    __name: "P_3_C_2",
    setup(__props, { expose: __expose }) {
      __expose();
      const { connectionState, teamName, cardImage } = useP3C2Control();
      const dynamicCardStyle = vue.computed(() => ({
        ...styles_P_3_E_3,
        backgroundImage: `url(${cardImage.value})`
      }));
      const __returned__ = { connectionState, teamName, cardImage, dynamicCardStyle, get styles_P_3_E_4() {
        return styles_P_3_E_4;
      }, get styles_P_3_E_5() {
        return styles_P_3_E_5;
      } };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$O(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("div", { class: "component-wrapper" }, [
      vue.createCommentVNode(" 卡片背景图 "),
      vue.createElementVNode(
        "div",
        {
          id: "P_3_E_3",
          style: vue.normalizeStyle($setup.dynamicCardStyle)
        },
        null,
        4
        /* STYLE */
      ),
      vue.createCommentVNode(" 已连接时，显示队伍名称 "),
      $setup.connectionState === "connected" ? (vue.openBlock(), vue.createElementBlock(
        "div",
        {
          key: 0,
          id: "P_3_E_4",
          style: vue.normalizeStyle($setup.styles_P_3_E_4)
        },
        vue.toDisplayString($setup.teamName),
        5
        /* TEXT, STYLE */
      )) : (vue.openBlock(), vue.createElementBlock(
        vue.Fragment,
        { key: 1 },
        [
          vue.createCommentVNode(" 未连接时，显示连接状态 "),
          vue.createElementVNode(
            "div",
            {
              id: "P_3_E_5",
              style: vue.normalizeStyle($setup.styles_P_3_E_5)
            },
            vue.toDisplayString($setup.connectionState),
            5
            /* TEXT, STYLE */
          )
        ],
        2112
        /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
      ))
    ]);
  }
  const P_3_C_2 = /* @__PURE__ */ _export_sfc(_sfc_main$O, [["render", _sfc_render$O], ["__scopeId", "data-v-87c60b04"], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U2_components/P_3/P_3_C_2/P_3_C_2.vue"]]);
  function useP3C3Store() {
    const btStore = useBluetoothStore();
    const { availableTeams, leftDevice } = storeToRefs(btStore);
    const teamList = vue.computed(() => availableTeams.value);
    const selectedTeamName = vue.computed(() => leftDevice.value.teamName || "");
    const currentIndex = vue.computed(() => {
      const index = teamList.value.indexOf(selectedTeamName.value);
      return index > -1 ? index : 0;
    });
    return {
      teamList,
      selectedTeamName,
      currentIndex
    };
  }
  function useP3C3Control() {
    const { teamList, selectedTeamName, currentIndex } = useP3C3Store();
    const handleSelect = (e) => {
      const selectedIndex = e.detail.value;
      const newTeamName = teamList.value[selectedIndex];
      if (newTeamName && newTeamName !== selectedTeamName.value) {
        const colorCode = newTeamName.replace(/ Team$/, "").trim();
        formatAppLog("log", "at U2_components/P_3/P_3_C_3/P_3_C_3_control.ts:23", `[P_3_C_3_control] Left team selected: ${newTeamName}. Emitting CMD:UPDATE_TEAM_COLOR with color: ${colorCode}`);
        eventBus.emit("CMD:UPDATE_TEAM_COLOR", {
          position: 1,
          // 1 代表左侧设备
          colorCode
        });
      }
    };
    return {
      teamList,
      selectedTeamName,
      currentIndex,
      handleSelect
    };
  }
  const styles$o = {
    position: "absolute",
    left: "25px",
    top: "305px",
    width: "162px",
    height: "22px",
    backgroundColor: "rgba(255,255,255,1)",
    border: "1px solid rgba(187,187,187,1)",
    zIndex: 1,
    display: "flex",
    alignItems: "center",
    padding: "0 8px",
    cursor: "pointer",
    boxSizing: "border-box"
  };
  const _sfc_main$N = /* @__PURE__ */ vue.defineComponent({
    __name: "P_3_C_3",
    setup(__props, { expose: __expose }) {
      __expose();
      const { teamList, selectedTeamName, currentIndex, handleSelect } = useP3C3Control();
      const __returned__ = { teamList, selectedTeamName, currentIndex, handleSelect, get styles() {
        return styles$o;
      } };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$N(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("picker", {
      style: vue.normalizeStyle($setup.styles),
      range: $setup.teamList,
      value: $setup.currentIndex,
      onChange: _cache[0] || (_cache[0] = (...args) => $setup.handleSelect && $setup.handleSelect(...args))
    }, [
      vue.createCommentVNode(" picker 内部需要一个 view 来显示当前选中的值 "),
      vue.createElementVNode(
        "view",
        { class: "picker-view" },
        vue.toDisplayString($setup.selectedTeamName || "Please select one"),
        1
        /* TEXT */
      )
    ], 44, ["range", "value"]);
  }
  const P_3_C_3 = /* @__PURE__ */ _export_sfc(_sfc_main$N, [["render", _sfc_render$N], ["__scopeId", "data-v-a0c6aae4"], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U2_components/P_3/P_3_C_3/P_3_C_3.vue"]]);
  function useP3C4Store() {
    const btStore = useBluetoothStore();
    const { rightDevice } = storeToRefs(btStore);
    const connectionState = vue.computed(
      () => rightDevice.value.isConnected ? "connected" : "disconnected"
    );
    const teamName = vue.computed(() => rightDevice.value.teamName ?? "队伍2");
    const cardImage = vue.computed(
      () => rightDevice.value.isConnected ? "/static/images/P_3_E_7_connected.png" : "/static/images/P_3_E_7.png"
    );
    return {
      connectionState,
      teamName,
      cardImage
    };
  }
  function useP3C4Control() {
    const storeData = useP3C4Store();
    return {
      ...storeData
    };
  }
  const styles_P_3_E_7 = {
    position: "absolute",
    left: "206.5px",
    top: "117px",
    width: "162px",
    height: "162px",
    zIndex: 1,
    // 添加背景图片控制样式
    backgroundSize: "contain",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat"
  };
  const styles_P_3_E_8 = {
    position: "absolute",
    left: "244.5px",
    top: "172px",
    width: "86px",
    height: "22px",
    lineHeight: "22px",
    color: "rgba(0,0,0,1)",
    fontSize: "15px",
    textAlign: "left",
    fontFamily: "PingFangSC-regular",
    zIndex: 2
  };
  const styles_P_3_E_9 = {
    position: "absolute",
    left: "244.5px",
    top: "173px",
    width: "83px",
    height: "19px",
    lineHeight: "19px",
    color: "rgba(0,0,0,1)",
    fontSize: "15px",
    textAlign: "left",
    fontFamily: "PingFangSC-regular",
    zIndex: 2
  };
  const _sfc_main$M = /* @__PURE__ */ vue.defineComponent({
    __name: "P_3_C_4",
    setup(__props, { expose: __expose }) {
      __expose();
      const { connectionState, teamName, cardImage } = useP3C4Control();
      const dynamicCardStyle = vue.computed(() => ({
        ...styles_P_3_E_7,
        backgroundImage: `url(${cardImage.value})`
      }));
      const __returned__ = { connectionState, teamName, cardImage, dynamicCardStyle, get styles_P_3_E_8() {
        return styles_P_3_E_8;
      }, get styles_P_3_E_9() {
        return styles_P_3_E_9;
      } };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$M(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("div", { class: "component-wrapper" }, [
      vue.createCommentVNode(" 卡片背景图 "),
      vue.createElementVNode(
        "div",
        {
          id: "P_3_E_7",
          style: vue.normalizeStyle($setup.dynamicCardStyle)
        },
        null,
        4
        /* STYLE */
      ),
      vue.createCommentVNode(" 已连接时，显示队伍名称 "),
      $setup.connectionState === "connected" ? (vue.openBlock(), vue.createElementBlock(
        "div",
        {
          key: 0,
          id: "P_3_E_8",
          style: vue.normalizeStyle($setup.styles_P_3_E_8)
        },
        vue.toDisplayString($setup.teamName),
        5
        /* TEXT, STYLE */
      )) : (vue.openBlock(), vue.createElementBlock(
        vue.Fragment,
        { key: 1 },
        [
          vue.createCommentVNode(" 未连接时，显示连接状态 "),
          vue.createElementVNode(
            "div",
            {
              id: "P_3_E_9",
              style: vue.normalizeStyle($setup.styles_P_3_E_9)
            },
            vue.toDisplayString($setup.connectionState),
            5
            /* TEXT, STYLE */
          )
        ],
        2112
        /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
      ))
    ]);
  }
  const P_3_C_4 = /* @__PURE__ */ _export_sfc(_sfc_main$M, [["render", _sfc_render$M], ["__scopeId", "data-v-338e69b3"], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U2_components/P_3/P_3_C_4/P_3_C_4.vue"]]);
  function useP3C5Store() {
    const btStore = useBluetoothStore();
    const { availableTeams, rightDevice } = storeToRefs(btStore);
    const teamList = vue.computed(() => availableTeams.value);
    const selectedTeamName = vue.computed(() => rightDevice.value.teamName || "");
    const currentIndex = vue.computed(() => {
      const index = teamList.value.indexOf(selectedTeamName.value);
      return index > -1 ? index : 0;
    });
    return {
      teamList,
      selectedTeamName,
      currentIndex
    };
  }
  function useP3C5Control() {
    const { teamList, selectedTeamName, currentIndex } = useP3C5Store();
    const handleSelect = (e) => {
      const selectedIndex = e.detail.value;
      const newTeamName = teamList.value[selectedIndex];
      if (newTeamName && newTeamName !== selectedTeamName.value) {
        const colorCode = newTeamName.replace(/ Team$/, "").trim();
        formatAppLog("log", "at U2_components/P_3/P_3_C_5/P_3_C_5_control.ts:16", `[P_3_C_5_control] Right team selected: ${newTeamName}. Emitting CMD:UPDATE_TEAM_COLOR with color: ${colorCode}`);
        eventBus.emit("CMD:UPDATE_TEAM_COLOR", {
          position: 2,
          // 2 代表右侧设备
          colorCode
        });
      }
    };
    return {
      teamList,
      selectedTeamName,
      currentIndex,
      handleSelect
    };
  }
  const styles$n = {
    position: "absolute",
    left: "207px",
    top: "305px",
    width: "162px",
    height: "22px",
    backgroundColor: "rgba(255,255,255,1)",
    border: "1px solid rgba(187,187,187,1)",
    zIndex: 1
  };
  const _sfc_main$L = /* @__PURE__ */ vue.defineComponent({
    __name: "P_3_C_5",
    setup(__props, { expose: __expose }) {
      __expose();
      const { teamList, selectedTeamName, currentIndex, handleSelect } = useP3C5Control();
      const __returned__ = { teamList, selectedTeamName, currentIndex, handleSelect, get styles() {
        return styles$n;
      } };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$L(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("picker", {
      style: vue.normalizeStyle($setup.styles),
      range: $setup.teamList,
      value: $setup.currentIndex,
      onChange: _cache[0] || (_cache[0] = (...args) => $setup.handleSelect && $setup.handleSelect(...args))
    }, [
      vue.createElementVNode(
        "view",
        { class: "picker-view" },
        vue.toDisplayString($setup.selectedTeamName || "Please select one"),
        1
        /* TEXT */
      )
    ], 44, ["range", "value"]);
  }
  const P_3_C_5 = /* @__PURE__ */ _export_sfc(_sfc_main$L, [["render", _sfc_render$L], ["__scopeId", "data-v-ec959b2d"], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U2_components/P_3/P_3_C_5/P_3_C_5.vue"]]);
  function useP3C6Store() {
    const btStore = useBluetoothStore();
    const { isScanning } = storeToRefs(btStore);
    return {
      isSearching: isScanning
      // 将 isScanning 暴露为 isSearching 以匹配旧代码
    };
  }
  function useP3C6Control() {
    const { isSearching } = useP3C6Store();
    return {
      isSearching
    };
  }
  const styles$m = {
    position: "absolute",
    left: "84.5px",
    top: "360px",
    width: "50px",
    height: "50px",
    zIndex: 1
  };
  const _sfc_main$K = /* @__PURE__ */ vue.defineComponent({
    __name: "P_3_C_6",
    setup(__props, { expose: __expose }) {
      __expose();
      const { isSearching } = useP3C6Control();
      const __returned__ = { isSearching, get styles() {
        return styles$m;
      } };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$K(_ctx, _cache, $props, $setup, $data, $options) {
    return $setup.isSearching ? (vue.openBlock(), vue.createElementBlock(
      "div",
      {
        key: 0,
        style: vue.normalizeStyle($setup.styles),
        class: "searching-indicator"
      },
      " Searching for Devices... ",
      4
      /* STYLE */
    )) : vue.createCommentVNode("v-if", true);
  }
  const P_3_C_6 = /* @__PURE__ */ _export_sfc(_sfc_main$K, [["render", _sfc_render$K], ["__scopeId", "data-v-f74563ad"], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U2_components/P_3/P_3_C_6/P_3_C_6.vue"]]);
  function useP3C7Store() {
    const btStore = useBluetoothStore();
    const { leftDevice, rightDevice } = storeToRefs(btStore);
    const areBothDevicesConnected = vue.computed(
      () => leftDevice.value.isConnected && rightDevice.value.isConnected
    );
    return {
      areBothDevicesConnected
    };
  }
  function useRouter$6() {
    function navigateToP7() {
      appNavigate("P_3_C_7");
    }
    return {
      navigateToP7
    };
  }
  function useP3C7Control() {
    const { areBothDevicesConnected } = useP3C7Store();
    const { navigateToP7 } = useRouter$6();
    const isSaving = vue.ref(false);
    const btStore = useBluetoothStore();
    const handleClick = async () => {
      if (isSaving.value)
        return;
      isSaving.value = true;
      formatAppLog("log", "at U2_components/P_3/P_3_C_7/P_3_C_7_control.ts:25", `[P_3_C_7_control] "LET'S ROC!" button clicked. Checking connections...`);
      try {
        if (areBothDevicesConnected.value) {
          formatAppLog("log", "at U2_components/P_3/P_3_C_7/P_3_C_7_control.ts:30", `[P_3_C_7_control] Team Selection Confirmed -> Left Team: '${btStore.leftDevice.teamName}', Right Team: '${btStore.rightDevice.teamName}'`);
          formatAppLog("log", "at U2_components/P_3/P_3_C_7/P_3_C_7_control.ts:31", "[P_3_C_7_control] Both devices are connected. Navigating...");
          navigateToP7();
        } else {
          formatAppLog("warn", "at U2_components/P_3/P_3_C_7/P_3_C_7_control.ts:35", "[P_3_C_7_control] Connection check failed. Not all devices are connected.");
          uni.showToast({
            title: "Incomplete device connection",
            icon: "none",
            duration: 2e3
          });
        }
      } catch (error) {
        formatAppLog("error", "at U2_components/P_3/P_3_C_7/P_3_C_7_control.ts:43", "[P_3_C_7_control] Error during handle click:", error);
      } finally {
        isSaving.value = false;
      }
    };
    return {
      isSaving,
      handleClick
    };
  }
  const styles$l = {
    position: "absolute",
    left: "40px",
    top: "780px",
    width: "320px",
    height: "46px",
    lineHeight: "46px",
    borderRadius: "50px",
    backgroundColor: "rgba(114,67,215,1)",
    color: "rgba(255,255,255,1)",
    fontSize: "18px",
    textAlign: "center",
    fontFamily: "PingFangSC-bold",
    zIndex: 4,
    border: "none",
    cursor: "pointer"
  };
  const _sfc_main$J = /* @__PURE__ */ vue.defineComponent({
    __name: "P_3_C_7",
    setup(__props, { expose: __expose }) {
      __expose();
      const { isSaving, handleClick } = useP3C7Control();
      const __returned__ = { isSaving, handleClick, get styles() {
        return styles$l;
      } };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$J(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("button", {
      style: vue.normalizeStyle($setup.styles),
      onClick: _cache[0] || (_cache[0] = (...args) => $setup.handleClick && $setup.handleClick(...args)),
      disabled: $setup.isSaving
    }, vue.toDisplayString($setup.isSaving ? "SAVING..." : "LET'S ROC!"), 13, ["disabled"]);
  }
  const P_3_C_7 = /* @__PURE__ */ _export_sfc(_sfc_main$J, [["render", _sfc_render$J], ["__scopeId", "data-v-798de3c8"], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U2_components/P_3/P_3_C_7/P_3_C_7.vue"]]);
  const _sfc_main$I = /* @__PURE__ */ vue.defineComponent({
    __name: "P_3",
    setup(__props, { expose: __expose }) {
      __expose();
      const { pageStyle } = useViewportScaler(394, 852);
      vue.onMounted(() => {
        eventBus.emit("CMD:FETCH_COLOR_CONFIG");
      });
      const __returned__ = { pageStyle, P_3_C_1, P_3_C_2, P_3_C_3, P_3_C_4, P_3_C_5, P_3_C_6, P_3_C_7 };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$I(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("div", { class: "page-container" }, [
      vue.createElementVNode(
        "div",
        {
          class: "content-wrapper",
          style: vue.normalizeStyle($setup.pageStyle)
        },
        [
          vue.createElementVNode("div", { class: "P_3_E_1" }, "Automatic ROC Connection"),
          vue.createElementVNode("div", { class: "P_3_E_13" }, "Step 1"),
          vue.createElementVNode("div", { class: "P_3_E_14" }, "Please ensure that Bluetooth on your phone is turned on."),
          vue.createElementVNode("div", { class: "P_3_E_15" }),
          vue.createCommentVNode(" 子组件 "),
          vue.createVNode($setup["P_3_C_1"]),
          vue.createVNode($setup["P_3_C_2"]),
          vue.createVNode($setup["P_3_C_3"]),
          vue.createVNode($setup["P_3_C_4"]),
          vue.createVNode($setup["P_3_C_5"]),
          vue.createVNode($setup["P_3_C_6"]),
          vue.createVNode($setup["P_3_C_7"])
        ],
        4
        /* STYLE */
      )
    ]);
  }
  const U1PagesP3 = /* @__PURE__ */ _export_sfc(_sfc_main$I, [["render", _sfc_render$I], ["__scopeId", "data-v-4fdc3098"], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U1_pages/P_3.vue"]]);
  function useControl$t(props, emit2) {
    const handleClick = () => {
      emit2("onClick");
      appNavigate("P_4_C_1");
    };
    return {
      handleClick
    };
  }
  const buildProps$4 = (props) => props;
  const propsDef$4 = buildProps$4({});
  const emits$5 = ["onClick"];
  const wrapper$k = {
    position: "absolute",
    left: "29.5px",
    top: "40px",
    width: "80px",
    height: "80px",
    zIndex: 2
  };
  const button$6 = {
    width: "100%",
    height: "100%",
    padding: "0px",
    border: "none",
    backgroundColor: "transparent",
    backgroundImage: "url('/static/images/P_4_E_2.png')",
    backgroundSize: "100% 100%",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    cursor: "pointer"
  };
  const styles$k = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
    __proto__: null,
    button: button$6,
    wrapper: wrapper$k
  }, Symbol.toStringTag, { value: "Module" }));
  const _sfc_main$H = /* @__PURE__ */ vue.defineComponent({
    __name: "P_4_C_1",
    props: propsDef$4,
    emits: emits$5,
    setup(__props, { expose: __expose, emit: __emit }) {
      __expose();
      const props = __props;
      const emit2 = __emit;
      const { handleClick } = useControl$t(props, emit2);
      const __returned__ = { props, emit: emit2, handleClick, get styles() {
        return styles$k;
      } };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$H(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      "div",
      {
        style: vue.normalizeStyle($setup.styles.wrapper)
      },
      [
        vue.createElementVNode(
          "button",
          {
            style: vue.normalizeStyle($setup.styles.button),
            onClick: _cache[0] || (_cache[0] = (...args) => $setup.handleClick && $setup.handleClick(...args))
          },
          null,
          4
          /* STYLE */
        )
      ],
      4
      /* STYLE */
    );
  }
  const P_4_C_1 = /* @__PURE__ */ _export_sfc(_sfc_main$H, [["render", _sfc_render$H], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U2_components/P_4/P_4_C_1/P_4_C_1.vue"]]);
  function useControl$s(props, emit2) {
    const handleClick = () => {
      emit2("onClick");
    };
    return {
      handleClick
    };
  }
  const buildProps$3 = (props) => props;
  const propsDef$3 = buildProps$3({});
  const emits$4 = ["onClick"];
  const wrapper$j = {
    position: "absolute",
    left: "125.5px",
    top: "40px",
    width: "80px",
    height: "80px",
    zIndex: 2
  };
  const button$5 = {
    width: "100%",
    height: "100%",
    padding: "0px",
    border: "none",
    backgroundColor: "transparent",
    backgroundImage: "url('/static/images/P_4_E_3.png')",
    backgroundSize: "100% 100%",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    cursor: "pointer"
  };
  const styles$j = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
    __proto__: null,
    button: button$5,
    wrapper: wrapper$j
  }, Symbol.toStringTag, { value: "Module" }));
  const _sfc_main$G = /* @__PURE__ */ vue.defineComponent({
    __name: "P_4_C_2",
    props: propsDef$3,
    emits: emits$4,
    setup(__props, { expose: __expose, emit: __emit }) {
      __expose();
      const props = __props;
      const emit2 = __emit;
      const { handleClick } = useControl$s(props, emit2);
      const __returned__ = { props, emit: emit2, handleClick, get styles() {
        return styles$j;
      } };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$G(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      "div",
      {
        style: vue.normalizeStyle($setup.styles.wrapper)
      },
      [
        vue.createElementVNode(
          "button",
          {
            style: vue.normalizeStyle($setup.styles.button),
            onClick: _cache[0] || (_cache[0] = (...args) => $setup.handleClick && $setup.handleClick(...args))
          },
          null,
          4
          /* STYLE */
        )
      ],
      4
      /* STYLE */
    );
  }
  const P_4_C_2 = /* @__PURE__ */ _export_sfc(_sfc_main$G, [["render", _sfc_render$G], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U2_components/P_4/P_4_C_2/P_4_C_2.vue"]]);
  function logRequest(tag, url, payload) {
    formatAppLog("log", "at U3_api/UI_api.ts:10", `[UI_api] ${tag} ${url}${payload ? " with:" : ""}`, payload ?? "");
  }
  function logResponse(tag, url, resp, ms) {
    formatAppLog("log", "at U3_api/UI_api.ts:13", `[UI_api] ${tag} ${url} ◀ Response${ms ? ` (${ms}ms)` : ""}:`, resp);
  }
  function logError(tag, url, err) {
    formatAppLog("error", "at U3_api/UI_api.ts:16", `[UI_api] ${tag} ${url} ✖ Error:`, err);
  }
  async function getRestartQuestions() {
    const endpoint = "/UI/Questions/restart";
    const started = Date.now();
    logRequest("GET", endpoint, { QSCode: "restart" });
    try {
      const response = await getWithToast(
        endpoint,
        { QSCode: "restart" },
        { mode: "success" }
        // 黑色半透明小弹窗；不截断；自动消失
      );
      logResponse("GET", endpoint, response, Date.now() - started);
      return (response == null ? void 0 : response.Data) ?? response;
    } catch (error) {
      logError("GET", endpoint, error);
      throw error;
    }
  }
  async function getAllSettingsQuestions() {
    const endpoint = "/UI/Questions/Allsettings";
    const started = Date.now();
    logRequest("GET", endpoint);
    try {
      const response = await getWithToast(
        endpoint,
        void 0,
        { mode: "success" }
        // 黑色半透明小弹窗；不截断；自动消失
      );
      logResponse("GET", endpoint, response, Date.now() - started);
      return (response == null ? void 0 : response.Data) ?? response;
    } catch (error) {
      logError("GET", endpoint, error);
      throw error;
    }
  }
  async function postSettingAnswers(payload) {
    const endpoint = "/UI/Answers";
    const started = Date.now();
    logRequest("POST", endpoint, payload);
    try {
      const response = await postWithToast(
        endpoint,
        payload,
        { mode: "auto" }
        // 成功/失败都弹；黑色半透明小弹窗；不截断；自动消失
      );
      const data = (response == null ? void 0 : response.Data) ?? response;
      logResponse("POST", endpoint, response, Date.now() - started);
      return data;
    } catch (error) {
      logError("POST", endpoint, error);
      throw error;
    }
  }
  function useRestartQuestionsApi() {
    const getQuestions = async () => {
      const response = await getRestartQuestions();
      if (response && Array.isArray(response.questions)) {
        return response.questions;
      }
      return [];
    };
    return {
      getQuestions
    };
  }
  function useControl$r(emit2) {
    const isLoading = vue.ref(false);
    const { getQuestions } = useRestartQuestionsApi();
    const handleClick = async () => {
      if (isLoading.value)
        return;
      emit2("onClick");
      isLoading.value = true;
      try {
        formatAppLog("log", "at U2_components/P_4/P_4_C_3/P_4_C_3_control.ts:21", "[P_4_C_3_control] User initiated 'Restart Game' action. Fetching questions...");
        const questions = await getQuestions();
        emit2("questions-loaded", questions);
      } catch (error) {
        formatAppLog("error", "at U2_components/P_4/P_4_C_3/P_4_C_3_control.ts:27", "[P_4_C_3_control] Error fetching restart questions:", error);
        uni.showToast({
          title: "Failed to load restart options. Please try again.",
          icon: "none",
          duration: 2e3
        });
      } finally {
        isLoading.value = false;
      }
    };
    return {
      isLoading,
      handleClick
    };
  }
  const wrapper$i = {
    position: "absolute",
    left: "221.5px",
    top: "40px",
    width: "80px",
    height: "80px",
    zIndex: 2
  };
  const button$4 = {
    width: "100%",
    height: "100%",
    padding: "0px",
    border: "none",
    cursor: "pointer",
    backgroundColor: "transparent",
    backgroundImage: "url('/static/images/P_4_E_4.png')",
    backgroundSize: "100% 100%",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    transition: "transform 0.5s"
  };
  const styles$i = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
    __proto__: null,
    button: button$4,
    wrapper: wrapper$i
  }, Symbol.toStringTag, { value: "Module" }));
  const _sfc_main$F = /* @__PURE__ */ vue.defineComponent({
    __name: "P_4_C_3",
    emits: ["onClick", "questions-loaded"],
    setup(__props, { expose: __expose, emit: __emit }) {
      __expose();
      const emit2 = __emit;
      const { isLoading, handleClick } = useControl$r(emit2);
      const __returned__ = { emit: emit2, isLoading, handleClick, get styles() {
        return styles$i;
      } };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$F(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      "div",
      {
        style: vue.normalizeStyle($setup.styles.wrapper)
      },
      [
        vue.createElementVNode("button", {
          style: vue.normalizeStyle($setup.styles.button),
          onClick: _cache[0] || (_cache[0] = (...args) => $setup.handleClick && $setup.handleClick(...args)),
          disabled: $setup.isLoading,
          class: vue.normalizeClass({ "is-loading": $setup.isLoading })
        }, null, 14, ["disabled"])
      ],
      4
      /* STYLE */
    );
  }
  const P_4_C_3 = /* @__PURE__ */ _export_sfc(_sfc_main$F, [["render", _sfc_render$F], ["__scopeId", "data-v-d2a1b4ed"], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U2_components/P_4/P_4_C_3/P_4_C_3.vue"]]);
  function useControl$q(props, emit2) {
    const handleClick = () => {
      emit2("onClick");
      appNavigate("P_4_C_4");
    };
    return {
      handleClick
    };
  }
  const buildProps$2 = (props) => props;
  const propsDef$2 = buildProps$2({});
  const emits$3 = ["onClick"];
  const wrapper$h = {
    position: "absolute",
    left: "317.5px",
    top: "40px",
    width: "80px",
    height: "80px",
    zIndex: 2
  };
  const button$3 = {
    width: "100%",
    height: "100%",
    padding: "0px",
    border: "none",
    cursor: "pointer",
    backgroundColor: "transparent",
    backgroundImage: "url('/static/images/P_4_E_5.png')",
    backgroundSize: "100% 100%",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat"
  };
  const styles$h = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
    __proto__: null,
    button: button$3,
    wrapper: wrapper$h
  }, Symbol.toStringTag, { value: "Module" }));
  const _sfc_main$E = /* @__PURE__ */ vue.defineComponent({
    __name: "P_4_C_4",
    props: propsDef$2,
    emits: emits$3,
    setup(__props, { expose: __expose, emit: __emit }) {
      __expose();
      const props = __props;
      const emit2 = __emit;
      const { handleClick } = useControl$q(props, emit2);
      const __returned__ = { props, emit: emit2, handleClick, get styles() {
        return styles$h;
      } };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$E(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      "div",
      {
        style: vue.normalizeStyle($setup.styles.wrapper)
      },
      [
        vue.createElementVNode(
          "button",
          {
            style: vue.normalizeStyle($setup.styles.button),
            onClick: _cache[0] || (_cache[0] = (...args) => $setup.handleClick && $setup.handleClick(...args))
          },
          null,
          4
          /* STYLE */
        )
      ],
      4
      /* STYLE */
    );
  }
  const P_4_C_4 = /* @__PURE__ */ _export_sfc(_sfc_main$E, [["render", _sfc_render$E], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U2_components/P_4/P_4_C_4/P_4_C_4.vue"]]);
  function useVoiceStore() {
    const gameStore = useP_7_store_3Store();
    const voiceOptions = vue.computed(() => gameStore.voiceOptions);
    const currentVoiceLabel = vue.computed(() => {
      const selected = voiceOptions.value.find((opt) => opt.value === gameStore.currentVoice);
      return selected ? selected.label : gameStore.currentVoice || "Select Voice";
    });
    return {
      currentVoiceLabel,
      // 返回 label 用于按钮显示
      voiceOptions
      // 返回完整的对象数组用于列表渲染
    };
  }
  function useVoiceApi() {
    const STORAGE_KEY = "voicePreference";
    const resolveAudioUrl = (voiceCode, fileKey) => {
      return `/static/audio/${voiceCode}/${fileKey}.mp3`;
    };
    const persistVoicePreference = async (userId, voiceCode) => {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        const data = raw ? JSON.parse(raw) : {};
        data[userId] = voiceCode;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        return;
      } catch (e) {
      }
      try {
        await new Promise((resolve, reject) => {
          if (typeof uni === "undefined" || !uni.setStorage)
            return resolve();
          uni.setStorage({
            key: `${STORAGE_KEY}:${userId}`,
            data: voiceCode,
            success: () => resolve(),
            fail: (err) => reject(err)
          });
        });
      } catch (e) {
        throw e;
      }
    };
    const preloadVoiceAssets = async (voiceCode, keys) => {
      if (typeof Audio === "undefined") {
        return;
      }
      await Promise.all(
        keys.map((k) => {
          return new Promise((resolve) => {
            var _a2;
            try {
              const a = new Audio();
              a.preload = "auto";
              a.src = resolveAudioUrl(voiceCode, k);
              a.oncanplaythrough = () => resolve();
              a.onerror = () => resolve();
              (_a2 = a.load) == null ? void 0 : _a2.call(a);
            } catch {
              resolve();
            }
          });
        })
      );
    };
    return {
      resolveAudioUrl,
      persistVoicePreference,
      preloadVoiceAssets
    };
  }
  function useControl$p(emit2) {
    const isMenuOpen = vue.ref(false);
    const { currentVoiceLabel, voiceOptions } = useVoiceStore();
    const userStore2 = useUserStore();
    const gameStore = useP_7_store_3Store();
    const { persistVoicePreference, preloadVoiceAssets } = useVoiceApi();
    const buttonText = vue.computed(() => currentVoiceLabel.value);
    const toggleMenu = () => {
      isMenuOpen.value = !isMenuOpen.value;
    };
    const handleOptionClick = async (option) => {
      var _a2, _b;
      const userId = userStore2.userId;
      const newVoiceValue = option.value;
      if (!userId) {
        formatAppLog("error", "at U2_components/P_4/P_4_C_5/P_4_C_5_control.ts:33", "[P_4_C_5 Control] 切换语音失败: 用户未登录。");
        try {
          (_a2 = uni == null ? void 0 : uni.showToast) == null ? void 0 : _a2.call(uni, { title: "Please log in first", icon: "none", duration: 1600 });
        } catch {
        }
        isMenuOpen.value = false;
        return;
      }
      if (gameStore.currentVoice === newVoiceValue) {
        isMenuOpen.value = false;
        return;
      }
      gameStore.setCurrentVoice(newVoiceValue);
      try {
        await preloadVoiceAssets(newVoiceValue, ["thescoreis", "serve1", "serve2", "point"]);
      } catch (e) {
        formatAppLog("warn", "at U2_components/P_4/P_4_C_5/P_4_C_5_control.ts:55", "[P_4_C_5 Control] 预加载语音资源失败（忽略继续）:", e);
      }
      try {
        await persistVoicePreference(userId, newVoiceValue);
      } catch (e) {
        formatAppLog("error", "at U2_components/P_4/P_4_C_5/P_4_C_5_control.ts:62", "[P_4_C_5 Control] 持久化语音偏好失败:", e);
        try {
          (_b = uni == null ? void 0 : uni.showToast) == null ? void 0 : _b.call(uni, { title: "Saved locally. Sync failed.", icon: "none", duration: 1600 });
        } catch {
        }
      }
      emit2("voiceChanged", newVoiceValue);
      isMenuOpen.value = false;
    };
    return {
      isMenuOpen,
      buttonText,
      voiceOptions,
      toggleMenu,
      handleOptionClick
    };
  }
  const emits$2 = ["voiceChanged"];
  const wrapper$g = {
    position: "absolute",
    left: "96.5px",
    top: "124px",
    width: "200px",
    height: "35px",
    zIndex: 10
    // 确保菜单在顶层
  };
  const button$2 = {
    width: "100%",
    height: "100%",
    lineHeight: "35px",
    borderRadius: "30px",
    backgroundColor: "rgba(55,127,127,0.61)",
    color: "rgba(206,206,206,1)",
    fontSize: "16px",
    textAlign: "center",
    fontFamily: "PingFangSC-regular",
    border: "1px solid rgba(190,190,190,1)",
    cursor: "pointer",
    padding: "0 15px",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis"
  };
  const dropdownMenu = {
    position: "absolute",
    top: "105%",
    // 紧贴按钮下方
    left: "0",
    width: "100%",
    backgroundColor: "#333",
    borderRadius: "10px",
    border: "1px solid rgba(190,190,190,1)",
    zIndex: 9,
    overflow: "hidden",
    maxHeight: "200px",
    // 增加最大高度和滚动条
    overflowY: "auto"
  };
  const ul = {
    listStyle: "none",
    margin: "0",
    padding: "0"
  };
  const li = {
    padding: "10px",
    color: "white",
    cursor: "pointer",
    textAlign: "center",
    borderBottom: "1px solid #444"
  };
  const styles$g = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
    __proto__: null,
    button: button$2,
    dropdownMenu,
    li,
    ul,
    wrapper: wrapper$g
  }, Symbol.toStringTag, { value: "Module" }));
  const _sfc_main$D = /* @__PURE__ */ vue.defineComponent({
    __name: "P_4_C_5",
    emits: emits$2,
    setup(__props, { expose: __expose, emit: __emit }) {
      __expose();
      const emit2 = __emit;
      const {
        isMenuOpen,
        buttonText,
        voiceOptions,
        toggleMenu,
        handleOptionClick
      } = useControl$p(emit2);
      const __returned__ = { emit: emit2, isMenuOpen, buttonText, voiceOptions, toggleMenu, handleOptionClick, get styles() {
        return styles$g;
      } };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$D(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      "div",
      {
        style: vue.normalizeStyle($setup.styles.wrapper)
      },
      [
        vue.createElementVNode(
          "button",
          {
            style: vue.normalizeStyle($setup.styles.button),
            onClick: _cache[0] || (_cache[0] = (...args) => $setup.toggleMenu && $setup.toggleMenu(...args))
          },
          vue.toDisplayString($setup.buttonText),
          5
          /* TEXT, STYLE */
        ),
        $setup.isMenuOpen ? (vue.openBlock(), vue.createElementBlock(
          "div",
          {
            key: 0,
            style: vue.normalizeStyle($setup.styles.dropdownMenu)
          },
          [
            vue.createElementVNode(
              "ul",
              {
                style: vue.normalizeStyle($setup.styles.ul)
              },
              [
                (vue.openBlock(true), vue.createElementBlock(
                  vue.Fragment,
                  null,
                  vue.renderList($setup.voiceOptions, (option) => {
                    return vue.openBlock(), vue.createElementBlock("li", {
                      key: option.value,
                      style: vue.normalizeStyle($setup.styles.li),
                      onClick: ($event) => $setup.handleOptionClick(option),
                      class: "dropdown-item"
                    }, vue.toDisplayString(option.label), 13, ["onClick"]);
                  }),
                  128
                  /* KEYED_FRAGMENT */
                ))
              ],
              4
              /* STYLE */
            )
          ],
          4
          /* STYLE */
        )) : vue.createCommentVNode("v-if", true)
      ],
      4
      /* STYLE */
    );
  }
  const P_4_C_5 = /* @__PURE__ */ _export_sfc(_sfc_main$D, [["render", _sfc_render$D], ["__scopeId", "data-v-b1ef21ce"], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U2_components/P_4/P_4_C_5/P_4_C_5.vue"]]);
  function usePlayerNameStore$3() {
    const gameStore = useP_7_store_3Store();
    return {
      playerName: vue.computed(() => {
        const positionIndexAtUiPos2 = gameStore.pos2;
        const playerId = gameStore.playerIdByPositionIndex[positionIndexAtUiPos2];
        const player = gameStore.playersById[playerId];
        return player ? player.playerFullName : "Player 1B";
      })
    };
  }
  function useControl$o() {
    const { playerName } = usePlayerNameStore$3();
    return { playerName };
  }
  const wrapper$f = {
    position: "absolute",
    left: "35.5px",
    top: "176px",
    width: "100%",
    height: "36px",
    zIndex: 2
  };
  const text$9 = {
    width: "100%",
    height: "100%",
    lineHeight: "36px",
    color: "rgba(255,255,255,1)",
    fontSize: "25px",
    textAlign: "left",
    fontFamily: "PingFangSC-regular"
  };
  const styles$f = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
    __proto__: null,
    text: text$9,
    wrapper: wrapper$f
  }, Symbol.toStringTag, { value: "Module" }));
  const _sfc_main$C = /* @__PURE__ */ vue.defineComponent({
    __name: "P_4_C_6",
    setup(__props, { expose: __expose }) {
      __expose();
      const { playerName } = useControl$o();
      const __returned__ = { playerName, get styles() {
        return styles$f;
      } };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$C(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      "div",
      {
        style: vue.normalizeStyle($setup.styles.wrapper)
      },
      [
        vue.createElementVNode(
          "div",
          {
            style: vue.normalizeStyle($setup.styles.text)
          },
          vue.toDisplayString($setup.playerName),
          5
          /* TEXT, STYLE */
        )
      ],
      4
      /* STYLE */
    );
  }
  const P_4_C_6 = /* @__PURE__ */ _export_sfc(_sfc_main$C, [["render", _sfc_render$C], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U2_components/P_4/P_4_C_6/P_4_C_6.vue"]]);
  function usePlayerNameStore$2() {
    const gameStore = useP_7_store_3Store();
    return {
      playerName: vue.computed(() => {
        const positionIndexAtUiPos1 = gameStore.pos1;
        const playerId = gameStore.playerIdByPositionIndex[positionIndexAtUiPos1];
        const player = gameStore.playersById[playerId];
        return player ? player.playerFullName : "Player 1A";
      })
    };
  }
  function useControl$n() {
    const { playerName } = usePlayerNameStore$2();
    return { playerName };
  }
  const wrapper$e = {
    position: "absolute",
    left: "263.5px",
    top: "176px",
    width: "95px",
    height: "36px",
    zIndex: 2
  };
  const text$8 = {
    width: "100%",
    height: "100%",
    lineHeight: "36px",
    color: "rgba(255,255,255,1)",
    fontSize: "25px",
    textAlign: "right",
    fontFamily: "PingFangSC-regular"
  };
  const styles$e = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
    __proto__: null,
    text: text$8,
    wrapper: wrapper$e
  }, Symbol.toStringTag, { value: "Module" }));
  const _sfc_main$B = /* @__PURE__ */ vue.defineComponent({
    __name: "P_4_C_7",
    setup(__props, { expose: __expose }) {
      __expose();
      const { playerName } = useControl$n();
      const __returned__ = { playerName, get styles() {
        return styles$e;
      } };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$B(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      "div",
      {
        style: vue.normalizeStyle($setup.styles.wrapper)
      },
      [
        vue.createElementVNode(
          "div",
          {
            style: vue.normalizeStyle($setup.styles.text)
          },
          vue.toDisplayString($setup.playerName),
          5
          /* TEXT, STYLE */
        )
      ],
      4
      /* STYLE */
    );
  }
  const P_4_C_7 = /* @__PURE__ */ _export_sfc(_sfc_main$B, [["render", _sfc_render$B], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U2_components/P_4/P_4_C_7/P_4_C_7.vue"]]);
  function useBatteryStore$1() {
    const gameStore = useP_7_store_3Store();
    return {
      batteryLevel: vue.computed(() => gameStore.team1BatteryLevel)
    };
  }
  function useControl$m() {
    const { batteryLevel } = useBatteryStore$1();
    const progressStyle = vue.computed(() => ({
      width: `${batteryLevel.value}%`
    }));
    const batteryText = vue.computed(() => `${batteryLevel.value}%`);
    return {
      progressStyle,
      batteryText
    };
  }
  const wrapper$d = {
    position: "absolute",
    left: "130.5px",
    top: "232px",
    width: "110px",
    height: "38px",
    zIndex: 2
  };
  const icon$1 = {
    position: "absolute",
    left: "0",
    top: "8px",
    width: "30px",
    height: "30px",
    backgroundSize: "contain",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    // 将图片路径直接定义在这里
    backgroundImage: "url('/static/images/P_4_E_9.png')"
  };
  const text$7 = {
    position: "absolute",
    left: "57px",
    top: "0",
    width: "27px",
    height: "17px",
    lineHeight: "17px",
    color: "rgba(255, 255, 255, 1)",
    fontSize: "12px",
    textAlign: "center",
    fontFamily: "PingFangSC-regular"
  };
  const progressBarBg$1 = {
    position: "absolute",
    left: "30px",
    top: "22px",
    width: "80px",
    height: "11px",
    borderRadius: "10px",
    backgroundColor: "#555",
    overflow: "hidden"
  };
  const progressBar$1 = {
    height: "100%",
    borderRadius: "10px",
    backgroundColor: "rgba(162, 239, 77, 1)",
    transition: "width 0.3s ease-in-out"
  };
  const styles$d = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
    __proto__: null,
    icon: icon$1,
    progressBar: progressBar$1,
    progressBarBg: progressBarBg$1,
    text: text$7,
    wrapper: wrapper$d
  }, Symbol.toStringTag, { value: "Module" }));
  const _sfc_main$A = /* @__PURE__ */ vue.defineComponent({
    __name: "P_4_C_8",
    setup(__props, { expose: __expose }) {
      __expose();
      const { progressStyle, batteryText } = useControl$m();
      const __returned__ = { progressStyle, batteryText, get styles() {
        return styles$d;
      } };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$A(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      "div",
      {
        style: vue.normalizeStyle($setup.styles.wrapper)
      },
      [
        vue.createElementVNode(
          "div",
          {
            style: vue.normalizeStyle($setup.styles.icon),
            alt: "电量图标"
          },
          null,
          4
          /* STYLE */
        ),
        vue.createElementVNode(
          "div",
          {
            style: vue.normalizeStyle($setup.styles.text)
          },
          vue.toDisplayString($setup.batteryText),
          5
          /* TEXT, STYLE */
        ),
        vue.createElementVNode(
          "div",
          {
            style: vue.normalizeStyle($setup.styles.progressBarBg)
          },
          [
            vue.createElementVNode(
              "div",
              {
                style: vue.normalizeStyle([$setup.styles.progressBar, $setup.progressStyle])
              },
              null,
              4
              /* STYLE */
            )
          ],
          4
          /* STYLE */
        )
      ],
      4
      /* STYLE */
    );
  }
  const P_4_C_8 = /* @__PURE__ */ _export_sfc(_sfc_main$A, [["render", _sfc_render$A], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U2_components/P_4/P_4_C_8/P_4_C_8.vue"]]);
  function useTeamNameStore$1() {
    const gameStore = useP_7_store_3Store();
    return {
      teamName: vue.computed(() => gameStore.team1Name)
    };
  }
  function useControl$l() {
    const { teamName } = useTeamNameStore$1();
    return { teamName };
  }
  const wrapper$c = {
    position: "absolute",
    left: "154.5px",
    top: "279px",
    width: "100%",
    height: "25px",
    zIndex: 2
  };
  const text$6 = {
    width: "100%",
    height: "100%",
    lineHeight: "25px",
    color: "rgba(255,255,255,1)",
    fontSize: "18px",
    textAlign: "left",
    fontFamily: "PingFangSC-regular"
  };
  const styles$c = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
    __proto__: null,
    text: text$6,
    wrapper: wrapper$c
  }, Symbol.toStringTag, { value: "Module" }));
  const _sfc_main$z = /* @__PURE__ */ vue.defineComponent({
    __name: "P_4_C_9",
    setup(__props, { expose: __expose }) {
      __expose();
      const { teamName } = useControl$l();
      const __returned__ = { teamName, get styles() {
        return styles$c;
      } };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$z(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      "div",
      {
        style: vue.normalizeStyle($setup.styles.wrapper)
      },
      [
        vue.createElementVNode(
          "div",
          {
            style: vue.normalizeStyle($setup.styles.text)
          },
          vue.toDisplayString($setup.teamName),
          5
          /* TEXT, STYLE */
        )
      ],
      4
      /* STYLE */
    );
  }
  const P_4_C_9 = /* @__PURE__ */ _export_sfc(_sfc_main$z, [["render", _sfc_render$z], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U2_components/P_4/P_4_C_9/P_4_C_9.vue"]]);
  function useScore1Store() {
    const gameStore = useP_7_store_3Store();
    return {
      // 从 score12 读取数据
      score: vue.computed(() => gameStore.score12 ?? 0)
    };
  }
  function useControl$k() {
    const { score } = useScore1Store();
    return {
      score
    };
  }
  const wrapper$b = {
    position: "absolute",
    left: "170px",
    top: "320px",
    width: "56px",
    height: "73px",
    zIndex: 2
  };
  const text$5 = {
    width: "100%",
    height: "100%",
    lineHeight: "73px",
    color: "rgba(0,251,255,1)",
    fontSize: "100px",
    textAlign: "center",
    fontFamily: "PingFangSC-regular"
  };
  const styles$b = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
    __proto__: null,
    text: text$5,
    wrapper: wrapper$b
  }, Symbol.toStringTag, { value: "Module" }));
  const _sfc_main$y = /* @__PURE__ */ vue.defineComponent({
    __name: "P_4_C_10",
    setup(__props, { expose: __expose }) {
      __expose();
      const { score } = useControl$k();
      const __returned__ = { score, get styles() {
        return styles$b;
      } };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$y(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      "div",
      {
        style: vue.normalizeStyle($setup.styles.wrapper)
      },
      [
        vue.createElementVNode(
          "div",
          {
            style: vue.normalizeStyle($setup.styles.text)
          },
          vue.toDisplayString($setup.score),
          5
          /* TEXT, STYLE */
        )
      ],
      4
      /* STYLE */
    );
  }
  const P_4_C_10 = /* @__PURE__ */ _export_sfc(_sfc_main$y, [["render", _sfc_render$y], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U2_components/P_4/P_4_C_10/P_4_C_10.vue"]]);
  function usePossessionStore$3() {
    const gameStore = useP_7_store_3Store();
    const myPosition = 2;
    const isVisible = vue.computed(() => {
      return gameStore.serverPositionIndex === myPosition;
    });
    const ballCount = vue.computed(() => {
      return isVisible.value ? gameStore.serveCount : 0;
    });
    return { isVisible, ballCount };
  }
  function useControl$j() {
    const { isVisible, ballCount } = usePossessionStore$3();
    return {
      isVisible,
      ballCount
    };
  }
  const wrapper$a = {
    position: "absolute",
    left: "29.5px",
    top: "281px",
    width: "64px",
    height: "30px",
    zIndex: 2
  };
  const ball1$3 = {
    position: "absolute",
    left: "0px",
    top: "0px",
    width: "30px",
    height: "30px",
    backgroundImage: "url('/static/images/P_4_E_14.png')",
    // 使用您指定的图标
    backgroundSize: "contain",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat"
  };
  const ball2$3 = {
    position: "absolute",
    left: "34px",
    // 相对于第一颗球的偏移
    top: "0px",
    width: "30px",
    height: "30px",
    backgroundImage: "url('/static/images/P_4_E_14.png')",
    // 使用相同的图标
    backgroundSize: "contain",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat"
  };
  const styles$a = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
    __proto__: null,
    ball1: ball1$3,
    ball2: ball2$3,
    wrapper: wrapper$a
  }, Symbol.toStringTag, { value: "Module" }));
  const _sfc_main$x = /* @__PURE__ */ vue.defineComponent({
    __name: "P_4_C_11",
    setup(__props, { expose: __expose }) {
      __expose();
      const { isVisible, ballCount } = useControl$j();
      const __returned__ = { isVisible, ballCount, get styles() {
        return styles$a;
      } };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$x(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      vue.Fragment,
      null,
      [
        vue.createCommentVNode(" v-if 控制整个组件的显示/隐藏 "),
        $setup.isVisible ? (vue.openBlock(), vue.createElementBlock(
          "div",
          {
            key: 0,
            style: vue.normalizeStyle($setup.styles.wrapper)
          },
          [
            vue.createCommentVNode(" 第1颗球，只要组件可见就显示 "),
            vue.createElementVNode(
              "div",
              {
                style: vue.normalizeStyle($setup.styles.ball1)
              },
              null,
              4
              /* STYLE */
            ),
            vue.createCommentVNode(" 第2颗球，仅在 ballCount 为 2 时显示 "),
            $setup.ballCount === 2 ? (vue.openBlock(), vue.createElementBlock(
              "div",
              {
                key: 0,
                style: vue.normalizeStyle($setup.styles.ball2)
              },
              null,
              4
              /* STYLE */
            )) : vue.createCommentVNode("v-if", true)
          ],
          4
          /* STYLE */
        )) : vue.createCommentVNode("v-if", true)
      ],
      2112
      /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
    );
  }
  const P_4_C_11 = /* @__PURE__ */ _export_sfc(_sfc_main$x, [["render", _sfc_render$x], ["__scopeId", "data-v-8946df5b"], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U2_components/P_4/P_4_C_11/P_4_C_11.vue"]]);
  function usePossessionStore$2() {
    const gameStore = useP_7_store_3Store();
    const myPosition = 1;
    const isVisible = vue.computed(() => {
      return gameStore.serverPositionIndex === myPosition;
    });
    const ballCount = vue.computed(() => {
      return isVisible.value ? gameStore.serveCount : 0;
    });
    return { isVisible, ballCount };
  }
  function useControl$i() {
    const { isVisible, ballCount } = usePossessionStore$2();
    return {
      isVisible,
      ballCount
    };
  }
  const wrapper$9 = {
    position: "absolute",
    left: "299.5px",
    top: "281px",
    width: "64px",
    height: "30px",
    zIndex: 2
  };
  const ball1$2 = {
    position: "absolute",
    left: "0px",
    top: "0px",
    width: "30px",
    height: "30px",
    backgroundImage: "url('/static/images/P_4_E_17.png')",
    // 使用P_4_C_12的图标
    backgroundSize: "contain",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat"
  };
  const ball2$2 = {
    position: "absolute",
    left: "34px",
    top: "0px",
    width: "30px",
    height: "30px",
    backgroundImage: "url('/static/images/P_4_E_17.png')",
    // 使用相同的图标
    backgroundSize: "contain",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat"
  };
  const styles$9 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
    __proto__: null,
    ball1: ball1$2,
    ball2: ball2$2,
    wrapper: wrapper$9
  }, Symbol.toStringTag, { value: "Module" }));
  const _sfc_main$w = /* @__PURE__ */ vue.defineComponent({
    __name: "P_4_C_12",
    setup(__props, { expose: __expose }) {
      __expose();
      const { isVisible, ballCount } = useControl$i();
      const __returned__ = { isVisible, ballCount, get styles() {
        return styles$9;
      } };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$w(_ctx, _cache, $props, $setup, $data, $options) {
    return $setup.isVisible ? (vue.openBlock(), vue.createElementBlock(
      "div",
      {
        key: 0,
        style: vue.normalizeStyle($setup.styles.wrapper)
      },
      [
        vue.createElementVNode(
          "div",
          {
            style: vue.normalizeStyle($setup.styles.ball1)
          },
          null,
          4
          /* STYLE */
        ),
        $setup.ballCount === 2 ? (vue.openBlock(), vue.createElementBlock(
          "div",
          {
            key: 0,
            style: vue.normalizeStyle($setup.styles.ball2)
          },
          null,
          4
          /* STYLE */
        )) : vue.createCommentVNode("v-if", true)
      ],
      4
      /* STYLE */
    )) : vue.createCommentVNode("v-if", true);
  }
  const P_4_C_12 = /* @__PURE__ */ _export_sfc(_sfc_main$w, [["render", _sfc_render$w], ["__scopeId", "data-v-b67da1cd"], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U2_components/P_4/P_4_C_12/P_4_C_12.vue"]]);
  function usePlayerNameStore$1() {
    const gameStore = useP_7_store_3Store();
    return {
      playerName: vue.computed(() => {
        const positionIndexAtUiPos3 = gameStore.pos3;
        const playerId = gameStore.playerIdByPositionIndex[positionIndexAtUiPos3];
        const player = gameStore.playersById[playerId];
        return player ? player.playerFullName : "Player 2A";
      })
    };
  }
  function useControl$h() {
    const { playerName } = usePlayerNameStore$1();
    return { playerName };
  }
  const wrapper$8 = {
    position: "absolute",
    left: "35.5px",
    top: "638px",
    width: "100%",
    height: "36px",
    zIndex: 2
  };
  const text$4 = {
    width: "100%",
    height: "100%",
    lineHeight: "36px",
    color: "rgba(255,255,255,1)",
    fontSize: "25px",
    textAlign: "left",
    fontFamily: "PingFangSC-regular"
  };
  const styles$8 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
    __proto__: null,
    text: text$4,
    wrapper: wrapper$8
  }, Symbol.toStringTag, { value: "Module" }));
  const _sfc_main$v = /* @__PURE__ */ vue.defineComponent({
    __name: "P_4_C_13",
    setup(__props, { expose: __expose }) {
      __expose();
      const { playerName } = useControl$h();
      const __returned__ = { playerName, get styles() {
        return styles$8;
      } };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$v(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      "div",
      {
        style: vue.normalizeStyle($setup.styles.wrapper)
      },
      [
        vue.createElementVNode(
          "div",
          {
            style: vue.normalizeStyle($setup.styles.text)
          },
          vue.toDisplayString($setup.playerName),
          5
          /* TEXT, STYLE */
        )
      ],
      4
      /* STYLE */
    );
  }
  const P_4_C_13 = /* @__PURE__ */ _export_sfc(_sfc_main$v, [["render", _sfc_render$v], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U2_components/P_4/P_4_C_13/P_4_C_13.vue"]]);
  function usePlayerNameStore() {
    const gameStore = useP_7_store_3Store();
    return {
      playerName: vue.computed(() => {
        const positionIndexAtUiPos4 = gameStore.pos4;
        const playerId = gameStore.playerIdByPositionIndex[positionIndexAtUiPos4];
        const player = gameStore.playersById[playerId];
        return player ? player.playerFullName : "Player 2B";
      })
    };
  }
  function useControl$g() {
    const { playerName } = usePlayerNameStore();
    return { playerName };
  }
  const wrapper$7 = {
    position: "absolute",
    left: "263.5px",
    top: "638px",
    width: "95px",
    height: "36px",
    zIndex: 2
  };
  const text$3 = {
    width: "100%",
    height: "100%",
    lineHeight: "36px",
    color: "rgba(255,255,255,1)",
    fontSize: "25px",
    textAlign: "right",
    fontFamily: "PingFangSC-regular"
  };
  const styles$7 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
    __proto__: null,
    text: text$3,
    wrapper: wrapper$7
  }, Symbol.toStringTag, { value: "Module" }));
  const _sfc_main$u = /* @__PURE__ */ vue.defineComponent({
    __name: "P_4_C_14",
    setup(__props, { expose: __expose }) {
      __expose();
      const { playerName } = useControl$g();
      const __returned__ = { playerName, get styles() {
        return styles$7;
      } };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$u(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      "div",
      {
        style: vue.normalizeStyle($setup.styles.wrapper)
      },
      [
        vue.createElementVNode(
          "div",
          {
            style: vue.normalizeStyle($setup.styles.text)
          },
          vue.toDisplayString($setup.playerName),
          5
          /* TEXT, STYLE */
        )
      ],
      4
      /* STYLE */
    );
  }
  const P_4_C_14 = /* @__PURE__ */ _export_sfc(_sfc_main$u, [["render", _sfc_render$u], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U2_components/P_4/P_4_C_14/P_4_C_14.vue"]]);
  function useBatteryStore() {
    const gameStore = useP_7_store_3Store();
    return {
      batteryLevel: vue.computed(() => gameStore.team2BatteryLevel)
    };
  }
  function useControl$f() {
    const { batteryLevel } = useBatteryStore();
    const progressStyle = vue.computed(() => ({
      width: `${batteryLevel.value}%`
    }));
    const batteryText = vue.computed(() => `${batteryLevel.value}%`);
    return {
      progressStyle,
      batteryText
    };
  }
  const wrapper$6 = {
    position: "absolute",
    left: "130.5px",
    top: "581px",
    width: "110px",
    height: "39px",
    zIndex: 2
  };
  const icon = {
    position: "absolute",
    left: "0",
    top: "0",
    width: "30px",
    height: "30px",
    backgroundSize: "contain",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    // 将图片路径直接定义在这里
    backgroundImage: "url('/static/images/P_4_E_20.png')"
  };
  const text$2 = {
    position: "absolute",
    left: "54px",
    top: "22px",
    width: "27px",
    height: "17px",
    lineHeight: "17px",
    color: "rgba(255,255,255,1)",
    fontSize: "12px",
    textAlign: "center",
    fontFamily: "PingFangSC-regular"
  };
  const progressBarBg = {
    position: "absolute",
    left: "30px",
    top: "4px",
    width: "80px",
    height: "11px",
    borderRadius: "10px",
    backgroundColor: "#555",
    overflow: "hidden"
  };
  const progressBar = {
    height: "100%",
    borderRadius: "10px",
    backgroundColor: "rgba(255,245,0,1)",
    transition: "width 0.3s ease-in-out"
  };
  const styles$6 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
    __proto__: null,
    icon,
    progressBar,
    progressBarBg,
    text: text$2,
    wrapper: wrapper$6
  }, Symbol.toStringTag, { value: "Module" }));
  const _sfc_main$t = /* @__PURE__ */ vue.defineComponent({
    __name: "P_4_C_15",
    setup(__props, { expose: __expose }) {
      __expose();
      const { progressStyle, batteryText } = useControl$f();
      const __returned__ = { progressStyle, batteryText, get styles() {
        return styles$6;
      } };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$t(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      "div",
      {
        style: vue.normalizeStyle($setup.styles.wrapper)
      },
      [
        vue.createElementVNode(
          "div",
          {
            style: vue.normalizeStyle($setup.styles.icon),
            alt: "红方电量图标"
          },
          null,
          4
          /* STYLE */
        ),
        vue.createElementVNode(
          "div",
          {
            style: vue.normalizeStyle($setup.styles.text)
          },
          vue.toDisplayString($setup.batteryText),
          5
          /* TEXT, STYLE */
        ),
        vue.createElementVNode(
          "div",
          {
            style: vue.normalizeStyle($setup.styles.progressBarBg)
          },
          [
            vue.createElementVNode(
              "div",
              {
                style: vue.normalizeStyle([$setup.styles.progressBar, $setup.progressStyle])
              },
              null,
              4
              /* STYLE */
            )
          ],
          4
          /* STYLE */
        )
      ],
      4
      /* STYLE */
    );
  }
  const P_4_C_15 = /* @__PURE__ */ _export_sfc(_sfc_main$t, [["render", _sfc_render$t], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U2_components/P_4/P_4_C_15/P_4_C_15.vue"]]);
  function useTeamNameStore() {
    const gameStore = useP_7_store_3Store();
    return {
      teamName: vue.computed(() => gameStore.team2Name)
    };
  }
  function useControl$e() {
    const { teamName } = useTeamNameStore();
    return { teamName };
  }
  const wrapper$5 = {
    position: "absolute",
    left: "155px",
    top: "545px",
    width: "100%",
    height: "25px",
    zIndex: 2
  };
  const text$1 = {
    width: "100%",
    height: "100%",
    lineHeight: "25px",
    color: "rgba(255,255,255,1)",
    fontSize: "18px",
    textAlign: "left",
    fontFamily: "PingFangSC-regular"
  };
  const styles$5 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
    __proto__: null,
    text: text$1,
    wrapper: wrapper$5
  }, Symbol.toStringTag, { value: "Module" }));
  const _sfc_main$s = /* @__PURE__ */ vue.defineComponent({
    __name: "P_4_C_16",
    setup(__props, { expose: __expose }) {
      __expose();
      const { teamName } = useControl$e();
      const __returned__ = { teamName, get styles() {
        return styles$5;
      } };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$s(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      "div",
      {
        style: vue.normalizeStyle($setup.styles.wrapper)
      },
      [
        vue.createElementVNode(
          "div",
          {
            style: vue.normalizeStyle($setup.styles.text)
          },
          vue.toDisplayString($setup.teamName),
          5
          /* TEXT, STYLE */
        )
      ],
      4
      /* STYLE */
    );
  }
  const P_4_C_16 = /* @__PURE__ */ _export_sfc(_sfc_main$s, [["render", _sfc_render$s], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U2_components/P_4/P_4_C_16/P_4_C_16.vue"]]);
  function useScore2Store() {
    const gameStore = useP_7_store_3Store();
    return {
      // 从 score34 读取数据
      score: vue.computed(() => gameStore.score34 ?? 0)
    };
  }
  function useControl$d() {
    const { score } = useScore2Store();
    return {
      score
    };
  }
  const wrapper$4 = {
    position: "absolute",
    left: "168px",
    top: "458px",
    width: "60px",
    height: "73px",
    zIndex: 2
  };
  const text = {
    width: "100%",
    height: "100%",
    lineHeight: "73px",
    color: "rgba(233,157,66,1)",
    fontSize: "100px",
    textAlign: "center",
    fontFamily: "PingFangSC-regular"
  };
  const styles$4 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
    __proto__: null,
    text,
    wrapper: wrapper$4
  }, Symbol.toStringTag, { value: "Module" }));
  const _sfc_main$r = /* @__PURE__ */ vue.defineComponent({
    __name: "P_4_C_17",
    setup(__props, { expose: __expose }) {
      __expose();
      const { score } = useControl$d();
      const __returned__ = { score, get styles() {
        return styles$4;
      } };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$r(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      "div",
      {
        style: vue.normalizeStyle($setup.styles.wrapper)
      },
      [
        vue.createElementVNode(
          "div",
          {
            style: vue.normalizeStyle($setup.styles.text)
          },
          vue.toDisplayString($setup.score),
          5
          /* TEXT, STYLE */
        )
      ],
      4
      /* STYLE */
    );
  }
  const P_4_C_17 = /* @__PURE__ */ _export_sfc(_sfc_main$r, [["render", _sfc_render$r], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U2_components/P_4/P_4_C_17/P_4_C_17.vue"]]);
  function usePossessionStore$1() {
    const gameStore = useP_7_store_3Store();
    const myPosition = 4;
    const isVisible = vue.computed(() => {
      return gameStore.serverPositionIndex === myPosition;
    });
    const ballCount = vue.computed(() => {
      return isVisible.value ? gameStore.serveCount : 0;
    });
    return { isVisible, ballCount };
  }
  function useControl$c() {
    const { isVisible, ballCount } = usePossessionStore$1();
    return {
      isVisible,
      ballCount
    };
  }
  const wrapper$3 = {
    position: "absolute",
    left: "30px",
    top: "540px",
    width: "64px",
    height: "30px",
    zIndex: 2
  };
  const ball1$1 = {
    position: "absolute",
    left: "0px",
    top: "0px",
    width: "30px",
    height: "30px",
    backgroundImage: "url('/static/images/P_4_E_25.png')",
    // 使用P_4_C_18的图标
    backgroundSize: "contain",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat"
  };
  const ball2$1 = {
    position: "absolute",
    left: "34px",
    top: "0px",
    width: "30px",
    height: "30px",
    backgroundImage: "url('/static/images/P_4_E_25.png')",
    // 使用相同的图标
    backgroundSize: "contain",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat"
  };
  const styles$3 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
    __proto__: null,
    ball1: ball1$1,
    ball2: ball2$1,
    wrapper: wrapper$3
  }, Symbol.toStringTag, { value: "Module" }));
  const _sfc_main$q = /* @__PURE__ */ vue.defineComponent({
    __name: "P_4_C_18",
    setup(__props, { expose: __expose }) {
      __expose();
      const { isVisible, ballCount } = useControl$c();
      const __returned__ = { isVisible, ballCount, get styles() {
        return styles$3;
      } };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$q(_ctx, _cache, $props, $setup, $data, $options) {
    return $setup.isVisible ? (vue.openBlock(), vue.createElementBlock(
      "div",
      {
        key: 0,
        style: vue.normalizeStyle($setup.styles.wrapper)
      },
      [
        vue.createElementVNode(
          "div",
          {
            style: vue.normalizeStyle($setup.styles.ball1)
          },
          null,
          4
          /* STYLE */
        ),
        $setup.ballCount === 2 ? (vue.openBlock(), vue.createElementBlock(
          "div",
          {
            key: 0,
            style: vue.normalizeStyle($setup.styles.ball2)
          },
          null,
          4
          /* STYLE */
        )) : vue.createCommentVNode("v-if", true)
      ],
      4
      /* STYLE */
    )) : vue.createCommentVNode("v-if", true);
  }
  const P_4_C_18 = /* @__PURE__ */ _export_sfc(_sfc_main$q, [["render", _sfc_render$q], ["__scopeId", "data-v-2ddf0b7a"], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U2_components/P_4/P_4_C_18/P_4_C_18.vue"]]);
  function usePossessionStore() {
    const gameStore = useP_7_store_3Store();
    const myPosition = 3;
    const isVisible = vue.computed(() => {
      return gameStore.serverPositionIndex === myPosition;
    });
    const ballCount = vue.computed(() => {
      return isVisible.value ? gameStore.serveCount : 0;
    });
    return { isVisible, ballCount };
  }
  function useControl$b() {
    const { isVisible, ballCount } = usePossessionStore();
    return {
      isVisible,
      ballCount
    };
  }
  const wrapper$2 = {
    position: "absolute",
    left: "300px",
    top: "540px",
    width: "64px",
    height: "30px",
    zIndex: 2
  };
  const ball1 = {
    position: "absolute",
    left: "0px",
    top: "0px",
    width: "30px",
    height: "30px",
    backgroundImage: "url('/static/images/P_4_E_28.png')",
    // 使用P_4_C_19的图标
    backgroundSize: "contain",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat"
  };
  const ball2 = {
    position: "absolute",
    left: "34px",
    top: "0px",
    width: "30px",
    height: "30px",
    backgroundImage: "url('/static/images/P_4_E_28.png')",
    // 使用相同的图标
    backgroundSize: "contain",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat"
  };
  const styles$2 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
    __proto__: null,
    ball1,
    ball2,
    wrapper: wrapper$2
  }, Symbol.toStringTag, { value: "Module" }));
  const _sfc_main$p = /* @__PURE__ */ vue.defineComponent({
    __name: "P_4_C_19",
    setup(__props, { expose: __expose }) {
      __expose();
      const { isVisible, ballCount } = useControl$b();
      const __returned__ = { isVisible, ballCount, get styles() {
        return styles$2;
      } };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$p(_ctx, _cache, $props, $setup, $data, $options) {
    return $setup.isVisible ? (vue.openBlock(), vue.createElementBlock(
      "div",
      {
        key: 0,
        style: vue.normalizeStyle($setup.styles.wrapper)
      },
      [
        vue.createElementVNode(
          "div",
          {
            style: vue.normalizeStyle($setup.styles.ball1)
          },
          null,
          4
          /* STYLE */
        ),
        $setup.ballCount === 2 ? (vue.openBlock(), vue.createElementBlock(
          "div",
          {
            key: 0,
            style: vue.normalizeStyle($setup.styles.ball2)
          },
          null,
          4
          /* STYLE */
        )) : vue.createCommentVNode("v-if", true)
      ],
      4
      /* STYLE */
    )) : vue.createCommentVNode("v-if", true);
  }
  const P_4_C_19 = /* @__PURE__ */ _export_sfc(_sfc_main$p, [["render", _sfc_render$p], ["__scopeId", "data-v-1e2c1e7e"], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U2_components/P_4/P_4_C_19/P_4_C_19.vue"]]);
  function useControl$a(props, emit2) {
    const isModalOpen = vue.ref(false);
    const handleClick = () => {
      emit2("onClick");
      isModalOpen.value = !isModalOpen.value;
    };
    return {
      handleClick,
      isModalOpen
    };
  }
  const buildProps$1 = (props) => props;
  const propsDef$1 = buildProps$1({});
  const emits$1 = ["onClick"];
  const wrapper$1 = {
    position: "absolute",
    left: "32.51px",
    top: "740.75px",
    width: "85.91px",
    height: "70px",
    zIndex: 2
  };
  const button$1 = {
    width: "100%",
    height: "100%",
    padding: "0px",
    border: "none",
    cursor: "pointer",
    backgroundColor: "transparent",
    backgroundImage: "url('/static/images/P_4_E_29.png')",
    backgroundSize: "contain",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat"
  };
  const styles$1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
    __proto__: null,
    button: button$1,
    wrapper: wrapper$1
  }, Symbol.toStringTag, { value: "Module" }));
  const _sfc_main$o = /* @__PURE__ */ vue.defineComponent({
    __name: "P_4_C_20",
    props: propsDef$1,
    emits: emits$1,
    setup(__props, { expose: __expose, emit: __emit }) {
      __expose();
      const props = __props;
      const emit2 = __emit;
      const { handleClick } = useControl$a(props, emit2);
      const __returned__ = { props, emit: emit2, handleClick, get styles() {
        return styles$1;
      } };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$o(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      "div",
      {
        style: vue.normalizeStyle($setup.styles.wrapper)
      },
      [
        vue.createElementVNode(
          "button",
          {
            style: vue.normalizeStyle($setup.styles.button),
            onClick: _cache[0] || (_cache[0] = (...args) => $setup.handleClick && $setup.handleClick(...args))
          },
          null,
          4
          /* STYLE */
        )
      ],
      4
      /* STYLE */
    );
  }
  const P_4_C_20 = /* @__PURE__ */ _export_sfc(_sfc_main$o, [["render", _sfc_render$o], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U2_components/P_4/P_4_C_20/P_4_C_20.vue"]]);
  function useControl$9(props, emit2) {
    const handleClick = () => {
      emit2("onClick");
      appNavigate("P_4_C_21");
    };
    return {
      handleClick
    };
  }
  const buildProps = (props) => props;
  const propsDef = buildProps({});
  const emits = ["onClick"];
  const wrapper = {
    position: "absolute",
    left: "293.48px",
    top: "741.5px",
    width: "70px",
    height: "70px",
    zIndex: 2
  };
  const button = {
    width: "100%",
    height: "100%",
    padding: "0px",
    border: "none",
    cursor: "pointer",
    backgroundColor: "transparent",
    backgroundImage: "url('/static/images/P_4_E_30.png')",
    backgroundSize: "100% 100%",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat"
  };
  const styles = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
    __proto__: null,
    button,
    wrapper
  }, Symbol.toStringTag, { value: "Module" }));
  const _sfc_main$n = /* @__PURE__ */ vue.defineComponent({
    __name: "P_4_C_21",
    props: propsDef,
    emits,
    setup(__props, { expose: __expose, emit: __emit }) {
      __expose();
      const props = __props;
      const emit2 = __emit;
      const { handleClick } = useControl$9(props, emit2);
      const __returned__ = { props, emit: emit2, handleClick, get styles() {
        return styles;
      } };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$n(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      "div",
      {
        style: vue.normalizeStyle($setup.styles.wrapper)
      },
      [
        vue.createElementVNode(
          "button",
          {
            style: vue.normalizeStyle($setup.styles.button),
            onClick: _cache[0] || (_cache[0] = (...args) => $setup.handleClick && $setup.handleClick(...args))
          },
          null,
          4
          /* STYLE */
        )
      ],
      4
      /* STYLE */
    );
  }
  const P_4_C_21 = /* @__PURE__ */ _export_sfc(_sfc_main$n, [["render", _sfc_render$n], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U2_components/P_4/P_4_C_21/P_4_C_21.vue"]]);
  async function uploadScore(dto) {
    try {
      if (!dto.matchID) {
        throw new Error("上传分数失败：MatchID 不能为空");
      }
      formatAppLog("log", "at U3_api/P_7_api.ts:18", "[P_7_api] 调用 /ROC/Uploadscore 接口, dto:", dto);
      return await postWithToast("/ROC/Uploadscore", dto, { mode: "silent" });
    } catch (error) {
      const errorMessage = (error == null ? void 0 : error.message) || "unknown error";
      if (errorMessage.includes("Upload Score Okay")) {
        formatAppLog("warn", "at U3_api/P_7_api.ts:25", "[P_7_api] Non-200 but server message indicates success. Treat as OK.", error);
        return { status: 0, message: "Upload Score Okay" };
      }
      throw error;
    }
  }
  async function startNewGame(params) {
    formatAppLog("log", "at U3_api/P_7_api.ts:36", `[P_7_api] Calling POST /v2/ROCGame/StartNew with params:`, params);
    const response = await postWithToast("/ROCGame/StartNew", params, { mode: "auto" });
    if (response && response.gameID) {
      return response;
    } else {
      throw new Error("API response for startNewGame was invalid or did not contain a gameID.");
    }
  }
  function useStartNewGameApi() {
    const startNewGame$1 = (params) => {
      return startNewGame(params);
    };
    return {
      startNewGame: startNewGame$1
    };
  }
  function isDefaultFlag(v) {
    if (v == null)
      return false;
    const s = String(v).trim().toLowerCase();
    return s === "y" || s === "yes" || s === "true" || s === "1" || s === "t";
  }
  function pickYesNoPair(q) {
    const yes = q.answers.find((a) => (a.answerCode ?? "").toString().trim().toLowerCase().startsWith("y"));
    const no = q.answers.find((a) => (a.answerCode ?? "").toString().trim().toLowerCase().startsWith("n"));
    if (!yes || !no) {
      const [a, b] = q.answers;
      return { yes: yes ?? a, no: no ?? b };
    }
    return { yes, no };
  }
  function toYN(code) {
    return (code ?? "N").trim().toUpperCase().startsWith("Y") ? "Y" : "N";
  }
  function useControl$8(props, emit2) {
    const userAnswers = vue.ref({});
    const isLoading = vue.ref(false);
    const { startNewGame: startNewGame2 } = useStartNewGameApi();
    const gameStore = useP_7_store_3Store();
    vue.watch(
      () => props.questions,
      (newQuestions) => {
        const initial = {};
        if (Array.isArray(newQuestions)) {
          newQuestions.forEach((q) => {
            var _a2;
            const def = q.answers.find((a) => isDefaultFlag(a.isDefault));
            const fallback = q.answers[0];
            initial[q.qCode] = ((_a2 = def ?? fallback) == null ? void 0 : _a2.answerCode) ?? "";
          });
        }
        userAnswers.value = initial;
      },
      { immediate: true, deep: true }
    );
    const updateAnswer = (questionCode, answerCode) => {
      userAnswers.value[questionCode] = answerCode;
    };
    const handleSubmit = async () => {
      if (isLoading.value)
        return;
      isLoading.value = true;
      try {
        formatAppLog("log", "at U2_components/P_4/P_4_C_22/P_4_C_22_control.ts:63", "[RestartModal] Submit with answers(answerCode):", userAnswers.value);
        const requestDto = {
          currentGameID: gameStore.gameID || 0,
          // 与后端字段对齐：CloseCurGame / RedoPosition
          closeCurrent: toYN(userAnswers.value["CloseCurGame"]),
          redoPosition: toYN(userAnswers.value["RedoPosition"])
        };
        const response = await startNewGame2(requestDto);
        if (response && response.gameID) {
          formatAppLog("log", "at U2_components/P_4/P_4_C_22/P_4_C_22_control.ts:76", "[RestartModal] New game started OK:", response);
          gameStore.initializeNewGame(response);
          emit2("submit", { ...userAnswers.value });
          emit2("update:isVisible", false);
          emit2("close");
          const msg = response.message || "Restarted";
          if (msg) {
            uni.showToast({ title: msg, icon: "none", duration: 1600 });
          }
        } else {
          formatAppLog("error", "at U2_components/P_4/P_4_C_22/P_4_C_22_control.ts:88", "[RestartModal] Invalid response:", response);
          uni.showToast({
            title: "Failed to start new game. Please try again.",
            icon: "none",
            duration: 2e3
          });
        }
      } catch (error) {
        formatAppLog("error", "at U2_components/P_4/P_4_C_22/P_4_C_22_control.ts:96", "[RestartModal] Error submitting restart options:", error);
        uni.showToast({
          title: "An error occurred. Please check your connection and try again.",
          icon: "none",
          duration: 2e3
        });
      } finally {
        isLoading.value = false;
      }
    };
    const handleClose = () => {
      emit2("update:isVisible", false);
      emit2("close");
    };
    const handleOverlayClick = () => {
      handleClose();
    };
    return {
      userAnswers,
      isLoading,
      updateAnswer,
      handleSubmit,
      handleClose,
      handleOverlayClick,
      getYesNoPair: (q) => pickYesNoPair(q)
    };
  }
  function useUi$d() {
    const ui = {
      // 遮罩层：使用四边定位，避免 100vh 在部分端不准确
      overlay: {
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "rgba(0, 0, 0, 0.6)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 1e3,
        // 移动端手势下保证点击事件稳定分发
        touchAction: "none"
      },
      // 弹窗主体：居中
      modal: {
        backgroundColor: "#f8f9fa",
        padding: "24px",
        borderRadius: "12px",
        width: "90%",
        maxWidth: "400px",
        boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
        border: "1px solid #dee2e6"
      },
      title: {
        marginTop: "0",
        marginBottom: "24px",
        textAlign: "center",
        color: "#212529",
        fontSize: "20px",
        fontWeight: "600"
      },
      questionRow: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "16px",
        padding: "16px",
        backgroundColor: "white",
        borderRadius: "8px",
        boxShadow: "0 2px 4px rgba(0,0,0,0.05)"
      },
      promptContainer: {
        display: "flex",
        alignItems: "center",
        gap: "10px",
        position: "relative"
      },
      promptText: {
        color: "#495057",
        fontSize: "16px",
        fontWeight: 600
      },
      helpIcon: {
        width: "22px",
        height: "22px",
        borderRadius: "50%",
        backgroundColor: "#007bff",
        color: "white",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontSize: "14px",
        fontWeight: "bold",
        cursor: "pointer",
        userSelect: "none"
      },
      tooltip: {
        position: "absolute",
        bottom: "125%",
        left: "50%",
        transform: "translateX(-50%)",
        backgroundColor: "#343a40",
        color: "white",
        padding: "8px 12px",
        borderRadius: "6px",
        fontSize: "13px",
        whiteSpace: "nowrap",
        boxShadow: "0 2px 5px rgba(0,0,0,0.2)",
        zIndex: 1001,
        pointerEvents: "none",
        opacity: 0,
        transition: "opacity 0.2s ease-in-out"
      },
      tooltipVisible: {
        opacity: 1
      },
      toggleContainer: {
        display: "flex",
        border: "1px solid #ced4da",
        borderRadius: "15px",
        overflow: "hidden"
      },
      toggleButton: (isActive) => ({
        padding: "6px 16px",
        border: "none",
        cursor: "pointer",
        backgroundColor: isActive ? "#28a745" : "#e9ecef",
        color: isActive ? "white" : "#6c757d",
        fontWeight: isActive ? "bold" : "normal",
        transition: "all 0.2s ease",
        fontSize: "14px",
        textTransform: "capitalize"
      }),
      /* ===== 新增：底部按钮区 & 两种按钮风格 ===== */
      footer: {
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "16px",
        marginTop: "20px"
      },
      /**
       * action 按钮风格
       * @param variant 'primary' | 'ghost'
       * @param disabled 是否禁用（禁用时半透明并禁用指针事件）
       */
      actionButton: (variant, disabled) => ({
        height: "42px",
        borderRadius: "10px",
        border: "1.5px solid #333",
        backgroundColor: variant === "primary" ? "#ffffff" : "transparent",
        color: "#333",
        fontSize: "16px",
        fontWeight: 600,
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.5 : 1,
        boxShadow: "none",
        outline: "none"
      })
    };
    return { ui };
  }
  const emitsDef = {
    submit: (payload) => payload != null && typeof payload === "object",
    close: () => true,
    "update:isVisible": (v) => typeof v === "boolean"
  };
  const _sfc_main$m = /* @__PURE__ */ vue.defineComponent({
    __name: "P_4_C_22",
    props: {
      isVisible: { type: Boolean, required: true },
      questions: { type: Array, required: true }
    },
    emits: emitsDef,
    setup(__props, { expose: __expose, emit: __emit }) {
      __expose();
      const props = __props;
      const emit2 = __emit;
      const {
        userAnswers,
        isLoading,
        updateAnswer,
        handleSubmit,
        handleClose,
        handleOverlayClick,
        getYesNoPair
      } = useControl$8(props, emit2);
      const { ui } = useUi$d();
      const tooltipState = vue.ref({ visible: false, qid: null });
      const showTooltip = (qid) => {
        tooltipState.value = { visible: true, qid };
      };
      const hideTooltip = () => {
        tooltipState.value = { visible: false, qid: null };
      };
      const __returned__ = { props, emit: emit2, userAnswers, isLoading, updateAnswer, handleSubmit, handleClose, handleOverlayClick, getYesNoPair, ui, tooltipState, showTooltip, hideTooltip };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$m(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      vue.Fragment,
      null,
      [
        vue.createCommentVNode(" 用 isVisible 控制整体挂载 "),
        $setup.props.isVisible ? (vue.openBlock(), vue.createElementBlock(
          "div",
          {
            key: 0,
            style: vue.normalizeStyle($setup.ui.overlay),
            onClick: _cache[3] || (_cache[3] = (...args) => $setup.handleOverlayClick && $setup.handleOverlayClick(...args))
          },
          [
            vue.createCommentVNode(" 阻止弹窗内部点击冒泡到遮罩，避免误关闭 "),
            vue.createElementVNode(
              "div",
              {
                style: vue.normalizeStyle($setup.ui.modal),
                onClick: _cache[2] || (_cache[2] = vue.withModifiers(() => {
                }, ["stop"]))
              },
              [
                vue.createElementVNode(
                  "h3",
                  {
                    style: vue.normalizeStyle($setup.ui.title)
                  },
                  "Restart Game Options",
                  4
                  /* STYLE */
                ),
                vue.createCommentVNode(" 逐题渲染 "),
                (vue.openBlock(true), vue.createElementBlock(
                  vue.Fragment,
                  null,
                  vue.renderList($setup.props.questions, (question) => {
                    return vue.openBlock(), vue.createElementBlock(
                      "div",
                      {
                        key: question.qid,
                        style: vue.normalizeStyle($setup.ui.questionRow)
                      },
                      [
                        vue.createElementVNode(
                          "div",
                          {
                            style: vue.normalizeStyle($setup.ui.promptContainer)
                          },
                          [
                            vue.createElementVNode(
                              "span",
                              {
                                style: vue.normalizeStyle($setup.ui.promptText)
                              },
                              vue.toDisplayString(question.qPrompt),
                              5
                              /* TEXT, STYLE */
                            ),
                            vue.createCommentVNode(" 带提示的问号：悬停显示 tooltip "),
                            vue.createElementVNode("div", {
                              style: vue.normalizeStyle($setup.ui.helpIcon),
                              onMouseenter: ($event) => $setup.showTooltip(question.qid),
                              onMouseleave: $setup.hideTooltip
                            }, [
                              vue.createTextVNode(" ? "),
                              $setup.tooltipState.visible && $setup.tooltipState.qid === question.qid ? (vue.openBlock(), vue.createElementBlock(
                                "div",
                                {
                                  key: 0,
                                  style: vue.normalizeStyle([$setup.ui.tooltip, $setup.ui.tooltipVisible])
                                },
                                vue.toDisplayString(question.helpText),
                                5
                                /* TEXT, STYLE */
                              )) : vue.createCommentVNode("v-if", true)
                            ], 44, ["onMouseenter"])
                          ],
                          4
                          /* STYLE */
                        ),
                        vue.createCommentVNode(" 二选一按钮（来自后端 answers 的 is/label/code） "),
                        vue.createElementVNode(
                          "div",
                          {
                            style: vue.normalizeStyle($setup.ui.toggleContainer)
                          },
                          [
                            $setup.getYesNoPair(question).yes ? (vue.openBlock(), vue.createElementBlock("button", {
                              key: 0,
                              style: vue.normalizeStyle($setup.ui.toggleButton($setup.userAnswers[question.qCode] === $setup.getYesNoPair(question).yes.answerCode)),
                              onClick: ($event) => $setup.updateAnswer(question.qCode, $setup.getYesNoPair(question).yes.answerCode)
                            }, vue.toDisplayString($setup.getYesNoPair(question).yes.answerPrompt || "Yes"), 13, ["onClick"])) : vue.createCommentVNode("v-if", true),
                            $setup.getYesNoPair(question).no ? (vue.openBlock(), vue.createElementBlock("button", {
                              key: 1,
                              style: vue.normalizeStyle($setup.ui.toggleButton($setup.userAnswers[question.qCode] === $setup.getYesNoPair(question).no.answerCode)),
                              onClick: ($event) => $setup.updateAnswer(question.qCode, $setup.getYesNoPair(question).no.answerCode)
                            }, vue.toDisplayString($setup.getYesNoPair(question).no.answerPrompt || "No"), 13, ["onClick"])) : vue.createCommentVNode("v-if", true)
                          ],
                          4
                          /* STYLE */
                        )
                      ],
                      4
                      /* STYLE */
                    );
                  }),
                  128
                  /* KEYED_FRAGMENT */
                )),
                vue.createCommentVNode(" 按钮区：左 Restart，右 Cancel "),
                vue.createElementVNode(
                  "div",
                  {
                    style: vue.normalizeStyle($setup.ui.footer)
                  },
                  [
                    vue.createElementVNode("button", {
                      style: vue.normalizeStyle($setup.ui.actionButton("primary", $setup.isLoading)),
                      disabled: $setup.isLoading,
                      onClick: _cache[0] || (_cache[0] = (...args) => $setup.handleSubmit && $setup.handleSubmit(...args))
                    }, " Restart ", 12, ["disabled"]),
                    vue.createElementVNode("button", {
                      style: vue.normalizeStyle($setup.ui.actionButton("ghost", $setup.isLoading)),
                      disabled: $setup.isLoading,
                      onClick: _cache[1] || (_cache[1] = (...args) => $setup.handleClose && $setup.handleClose(...args))
                    }, " Cancel ", 12, ["disabled"])
                  ],
                  4
                  /* STYLE */
                )
              ],
              4
              /* STYLE */
            )
          ],
          4
          /* STYLE */
        )) : vue.createCommentVNode("v-if", true)
      ],
      2112
      /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
    );
  }
  const P_4_C_22 = /* @__PURE__ */ _export_sfc(_sfc_main$m, [["render", _sfc_render$m], ["__scopeId", "data-v-00c09828"], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U2_components/P_4/P_4_C_22/P_4_C_22.vue"]]);
  const _sfc_main$l = /* @__PURE__ */ vue.defineComponent({
    __name: "P_4",
    setup(__props, { expose: __expose }) {
      __expose();
      const isModalVisible = vue.ref(false);
      const restartQuestions = vue.ref([]);
      const handleQuestionsLoaded = (questions) => {
        if (questions && questions.length > 0) {
          restartQuestions.value = questions;
          isModalVisible.value = true;
        } else {
          formatAppLog("warn", "at U1_pages/P_4.vue:72", "[P_4.vue] Restart button emitted empty questions. Modal not shown.");
        }
      };
      const handleModalClose = () => {
        isModalVisible.value = false;
      };
      const { pageStyle } = useViewportScaler(394, 854);
      const __returned__ = { isModalVisible, restartQuestions, handleQuestionsLoaded, handleModalClose, pageStyle, P_4_C_1, P_4_C_2, P_4_C_3, P_4_C_4, P_4_C_5, P_4_C_6, P_4_C_7, P_4_C_8, P_4_C_9, P_4_C_10, P_4_C_11, P_4_C_12, P_4_C_13, P_4_C_14, P_4_C_15, P_4_C_16, P_4_C_17, P_4_C_18, P_4_C_19, P_4_C_20, P_4_C_21, P_4_C_22 };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$l(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("div", { class: "page-container" }, [
      vue.createElementVNode(
        "div",
        {
          class: "content-wrapper",
          style: vue.normalizeStyle($setup.pageStyle)
        },
        [
          vue.createVNode($setup["P_4_C_1"]),
          vue.createVNode($setup["P_4_C_2"]),
          vue.createVNode($setup["P_4_C_3"], { onQuestionsLoaded: $setup.handleQuestionsLoaded }),
          vue.createVNode($setup["P_4_C_4"]),
          vue.createVNode($setup["P_4_C_5"]),
          vue.createVNode($setup["P_4_C_6"]),
          vue.createVNode($setup["P_4_C_7"]),
          vue.createVNode($setup["P_4_C_8"]),
          vue.createVNode($setup["P_4_C_9"]),
          vue.createVNode($setup["P_4_C_10"]),
          vue.createVNode($setup["P_4_C_11"]),
          vue.createVNode($setup["P_4_C_12"]),
          vue.createVNode($setup["P_4_C_13"]),
          vue.createVNode($setup["P_4_C_14"]),
          vue.createVNode($setup["P_4_C_15"]),
          vue.createVNode($setup["P_4_C_16"]),
          vue.createVNode($setup["P_4_C_17"]),
          vue.createVNode($setup["P_4_C_18"]),
          vue.createVNode($setup["P_4_C_19"]),
          vue.createVNode($setup["P_4_C_20"]),
          vue.createVNode($setup["P_4_C_21"]),
          vue.createVNode($setup["P_4_C_22"], {
            "is-visible": $setup.isModalVisible,
            questions: $setup.restartQuestions,
            onSubmit: $setup.handleModalClose,
            onClose: $setup.handleModalClose
          }, null, 8, ["is-visible", "questions"])
        ],
        4
        /* STYLE */
      )
    ]);
  }
  const U1PagesP4 = /* @__PURE__ */ _export_sfc(_sfc_main$l, [["render", _sfc_render$l], ["__scopeId", "data-v-676e6d73"], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U1_pages/P_4.vue"]]);
  const useSettingStore = defineStore("settingStore", () => {
    const funTimeId = useStorage("setting:funTimeId", "");
    const voiceOptions = useStorage("setting:voiceOptions", []);
    const currentVoice = useStorage("setting:currentVoice", "");
    const scoreFormat = useStorage("setting:scoreFormat", "cs");
    const playTo = useStorage("setting:playTo", 7);
    const winBy = useStorage("setting:winBy", 1);
    const capPoints = useStorage("setting:capPoints", 0);
    const freeze = useStorage("setting:freeze", false);
    const changeEnds = useStorage("setting:changeEnds", false);
    const maskInput = useStorage("setting:maskInput", 0);
    const batteryAlarm = useStorage("setting:batteryAlarm", 10);
    const experience = useStorage("setting:experience", 1);
    const lockRoc = useStorage("setting:lockRoc", false);
    function updateSettings(payload) {
      if (payload.funTimeId !== void 0)
        funTimeId.value = payload.funTimeId;
      if (payload.voiceOptions !== void 0)
        voiceOptions.value = payload.voiceOptions;
      if (payload.currentVoice !== void 0)
        currentVoice.value = payload.currentVoice;
      if (payload.scoreFormat !== void 0)
        scoreFormat.value = String(payload.scoreFormat);
      if (payload.playTo !== void 0)
        playTo.value = Number(payload.playTo);
      if (payload.winBy !== void 0)
        winBy.value = Number(payload.winBy);
      if (payload.capPoints !== void 0)
        capPoints.value = Number(payload.capPoints);
      if (payload.freeze !== void 0)
        freeze.value = !!payload.freeze;
      if (payload.changeEnds !== void 0)
        changeEnds.value = !!payload.changeEnds;
      if (payload.maskInput !== void 0)
        maskInput.value = Number(payload.maskInput);
      if (payload.batteryAlarm !== void 0)
        batteryAlarm.value = Number(payload.batteryAlarm);
      if (payload.experience !== void 0)
        experience.value = Number(payload.experience);
      if (payload.lockRoc !== void 0)
        lockRoc.value = !!payload.lockRoc;
    }
    function updateFromDynamicSettings(answers) {
      formatAppLog("log", "at U4_stores/Y_5.ts:64", "[settingStore] Incoming codeMap (qCode -> answerCode):", answers);
      const get = (k) => answers[k];
      const toNum = (v) => Number(v);
      const toYN2 = (v) => String(v ?? "").toLowerCase() === "y";
      if (get("ScoreFormat") !== void 0)
        scoreFormat.value = String(get("ScoreFormat"));
      if (get("Playto") !== void 0)
        playTo.value = toNum(get("Playto"));
      if (get("WinBy") !== void 0)
        winBy.value = toNum(get("WinBy"));
      if (get("Capat") !== void 0)
        capPoints.value = toNum(get("Capat"));
      if (get("Freeze") !== void 0)
        freeze.value = toYN2(get("Freeze"));
      if (get("ChangeEnds") !== void 0)
        changeEnds.value = toYN2(get("ChangeEnds"));
      if (get("MaskInput") !== void 0)
        maskInput.value = toNum(get("MaskInput"));
      if (get("BatteryLow") !== void 0)
        batteryAlarm.value = toNum(get("BatteryLow"));
      if (get("Experience") !== void 0)
        experience.value = toNum(get("Experience"));
      if (get("LockRoc") !== void 0)
        lockRoc.value = toYN2(get("LockRoc"));
      const snapshot = {
        scoreFormat: scoreFormat.value,
        playTo: playTo.value,
        winBy: winBy.value,
        capPoints: capPoints.value,
        freeze: freeze.value,
        changeEnds: changeEnds.value,
        maskInput: maskInput.value,
        batteryAlarm: batteryAlarm.value,
        experience: experience.value,
        lockRoc: lockRoc.value
      };
      formatAppLog("log", "at U4_stores/Y_5.ts:97", "[settingStore] Persisted snapshot (after normalization):", snapshot);
    }
    return {
      // state
      funTimeId,
      voiceOptions,
      currentVoice,
      scoreFormat,
      playTo,
      winBy,
      capPoints,
      freeze,
      changeEnds,
      maskInput,
      batteryAlarm,
      experience,
      lockRoc,
      // actions
      updateSettings,
      updateFromDynamicSettings
    };
  });
  function normalizeYesNo(v) {
    const s = String(v ?? "").toLowerCase();
    return s === "y" ? "y" : "n";
  }
  function pickInitialAnswerCode_isDefaultAware(q) {
    const answers = Array.isArray(q.answers) ? q.answers : [];
    if (answers.length === 0)
      return "";
    if (q.fullAnswer != null) {
      const fa = String(q.fullAnswer);
      const hit = answers.find((a) => String(a.answerCode) === fa);
      if (hit)
        return hit.answerCode;
    }
    const def = answers.find((a) => String(a.isDefault || "").toLowerCase() === "y");
    if (def)
      return def.answerCode;
    if (q.qType === "yesno") {
      const noOpt = answers.find((a) => String(a.answerCode).toLowerCase() === "n");
      if (noOpt)
        return noOpt.answerCode;
    }
    return answers[0].answerCode;
  }
  function useSettingsControl() {
    const settingStore = useSettingStore();
    const state = vue.reactive({
      loading: true,
      saving: false,
      title: "AllSettings Page",
      questions: [],
      model: {},
      // qid -> answerCode
      saveButtonText: "Save"
    });
    const orderedQuestions = vue.computed(() => {
      const arr = state.questions.slice();
      arr.sort((a, b) => {
        const aTop = a.qCode === "ScoreFormat" ? 0 : 1;
        const bTop = b.qCode === "ScoreFormat" ? 0 : 1;
        if (aTop !== bTop)
          return aTop - bTop;
        return a.sortOrder - b.sortOrder || a.qid - b.qid;
      });
      return arr;
    });
    vue.onMounted(async () => {
      state.loading = true;
      try {
        const resp = await getAllSettingsQuestions();
        state.title = resp.qsTitle || "AllSettings Page";
        state.saveButtonText = resp.mainButtonText || "Save";
        const qs = Array.isArray(resp.questions) ? resp.questions : [];
        const validQs = qs.filter((q) => Array.isArray(q.answers) && q.answers.some((a) => a && a.answerCode != null && a.answerPrompt != null));
        state.questions = validQs;
        const m = {};
        validQs.forEach((q) => {
          m[q.qid] = pickInitialAnswerCode_isDefaultAware(q);
        });
        state.model = m;
        formatAppLog("log", "at U2_components/P_5/P_5_control.ts:88", "[P_5_control] Loaded Allsettings questions:", validQs);
        formatAppLog("log", "at U2_components/P_5/P_5_control.ts:89", "[P_5_control] Initial model (qid->answerCode from isDefault/fullAnswer):", m);
      } catch (e) {
        formatAppLog("error", "at U2_components/P_5/P_5_control.ts:91", "[P_5_control] load Allsettings failed:", e);
      } finally {
        state.loading = false;
      }
    });
    async function handleSubmit() {
      if (state.saving)
        return;
      state.saving = true;
      try {
        const answers = [];
        const codeMap = {};
        for (const q of orderedQuestions.value) {
          if (!Array.isArray(q.answers) || q.answers.length === 0 || q.answers.every((a) => a.answerCode == null || a.answerPrompt == null)) {
            formatAppLog("log", "at U2_components/P_5/P_5_control.ts:110", "[P_5_control] Skip invalid or placeholder question:", { qid: q.qid, qCode: q.qCode, pickedCode: state.model[q.qid] });
            continue;
          }
          const picked = String(state.model[q.qid] ?? "");
          const chosen = q.answers.find((a) => String(a.answerCode) === picked) ?? q.answers[0];
          if (!chosen)
            continue;
          answers.push({
            questionID: q.qid,
            answerID: chosen.answerID,
            answer: chosen.answerCode
          });
          codeMap[q.qCode] = q.qType === "yesno" ? normalizeYesNo(chosen.answerCode) : String(chosen.answerCode);
        }
        const payload = {
          questionSetCode: "Allsettings",
          questionAnswers: answers
        };
        formatAppLog("log", "at U2_components/P_5/P_5_control.ts:135", "[P_5_control] Submitting with current model:", state.model);
        formatAppLog("log", "at U2_components/P_5/P_5_control.ts:136", "[P_5_control] About to POST /UI/Answers payload:", payload);
        const postResp = await postSettingAnswers(payload);
        formatAppLog("log", "at U2_components/P_5/P_5_control.ts:140", "[P_5_control] POST /UI/Answers success. message =", postResp == null ? void 0 : postResp.message);
        formatAppLog("log", "at U2_components/P_5/P_5_control.ts:143", "[P_5_control] Writing to settingStore.updateFromDynamicSettings with codeMap:", codeMap);
        settingStore.updateFromDynamicSettings(codeMap);
        setTimeout(() => {
          formatAppLog("log", "at U2_components/P_5/P_5_control.ts:148", "[P_5_control] Navigating to Game Page (P_5_C_9)...");
          appNavigate("P_5_C_9");
        }, 600);
      } catch (e) {
        formatAppLog("error", "at U2_components/P_5/P_5_control.ts:153", "[P_5_control] save Allsettings failed:", e);
      } finally {
        state.saving = false;
      }
    }
    return {
      state,
      orderedQuestions,
      handleSubmit
    };
  }
  function useUserSessionActions() {
    const clearUserSession = () => {
      formatAppLog("log", "at U2_components/P_5/P_5_C_10/P_5_C_10_U4_STORE.ts:14", "[Store] 开始清理用户会话数据...");
      const userStore2 = useUserStore();
      userStore2.logoutUser();
      uni.removeStorageSync("funtime_user_auth");
      formatAppLog("log", "at U2_components/P_5/P_5_C_10/P_5_C_10_U4_STORE.ts:24", '[Store] uni.storage 中的 "funtime_user_auth" key 已被移除。');
      formatAppLog("log", "at U2_components/P_5/P_5_C_10/P_5_C_10_U4_STORE.ts:26", "[Store] 用户会话数据清理完毕。");
    };
    return {
      clearUserSession
    };
  }
  function domainLogout() {
    formatAppLog("log", "at U2_components/P_5/P_5_C_10/P_5_C_10_U9_DOMAIN.ts:13", "[Domain] 开始执行纯前端退出登录流程...");
    const { clearUserSession } = useUserSessionActions();
    try {
      clearUserSession();
      formatAppLog("log", "at U2_components/P_5/P_5_C_10/P_5_C_10_U9_DOMAIN.ts:20", "[Domain] 前端用户数据清理完毕。");
    } catch (error) {
      formatAppLog("error", "at U2_components/P_5/P_5_C_10/P_5_C_10_U9_DOMAIN.ts:23", "[Domain] 清理前端数据时发生错误:", error);
    }
  }
  const _sfc_main$k = /* @__PURE__ */ vue.defineComponent({
    __name: "InfoTip",
    props: {
      text: { type: [String, null], required: false }
    },
    setup(__props, { expose: __expose }) {
      __expose();
      const pressed = vue.ref(false);
      const __returned__ = { pressed };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$k(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("div", {
      class: "tip",
      title: $props.text || "",
      "aria-label": "help",
      onTouchstart: _cache[0] || (_cache[0] = ($event) => $setup.pressed = true),
      onTouchend: _cache[1] || (_cache[1] = ($event) => $setup.pressed = false),
      onMousedown: _cache[2] || (_cache[2] = ($event) => $setup.pressed = true),
      onMouseup: _cache[3] || (_cache[3] = ($event) => $setup.pressed = false),
      onMouseleave: _cache[4] || (_cache[4] = ($event) => $setup.pressed = false)
    }, [
      vue.createTextVNode(" ? "),
      vue.createCommentVNode(" 触屏/按压显示 "),
      $props.text ? vue.withDirectives((vue.openBlock(), vue.createElementBlock(
        "div",
        {
          key: 0,
          class: "tooltip"
        },
        vue.toDisplayString($props.text),
        513
        /* TEXT, NEED_PATCH */
      )), [
        [vue.vShow, $setup.pressed]
      ]) : vue.createCommentVNode("v-if", true),
      vue.createCommentVNode(" H5 悬浮显示 "),
      $props.text ? (vue.openBlock(), vue.createElementBlock(
        "div",
        {
          key: 1,
          class: "tooltip hover"
        },
        vue.toDisplayString($props.text),
        1
        /* TEXT */
      )) : vue.createCommentVNode("v-if", true)
    ], 40, ["title"]);
  }
  const InfoTip = /* @__PURE__ */ _export_sfc(_sfc_main$k, [["render", _sfc_render$k], ["__scopeId", "data-v-06cfa75e"], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U2_components/P_5/P_5_C_13/InfoTip.vue"]]);
  const _sfc_main$j = /* @__PURE__ */ vue.defineComponent({
    __name: "DropSelect",
    props: {
      modelValue: { type: null, required: false },
      options: { type: Array, required: true }
    },
    emits: ["update:modelValue"],
    setup(__props, { expose: __expose, emit: __emit }) {
      __expose();
      const props = __props;
      const emit2 = __emit;
      const uniqueOptions = vue.computed(() => {
        const seen = /* @__PURE__ */ new Set();
        const out = [];
        for (const o of props.options || []) {
          const value = String(o.code ?? "");
          const label = String(o.label ?? "");
          const key = value + "|" + label;
          if (value === "")
            continue;
          if (seen.has(key))
            continue;
          seen.add(key);
          out.push({ key, value, label });
        }
        return out;
      });
      const displayLabel = vue.computed(() => {
        const cur = String(props.modelValue ?? "");
        const hit = uniqueOptions.value.find((o) => o.value === cur) || uniqueOptions.value[0];
        return (hit == null ? void 0 : hit.label) ?? "";
      });
      const rangeLabels = vue.computed(() => uniqueOptions.value.map((o) => o.label));
      const selectedIndex = vue.computed(() => {
        const cur = String(props.modelValue ?? "");
        const idx = uniqueOptions.value.findIndex((o) => o.value === cur);
        return idx >= 0 ? idx : 0;
      });
      function onPickerChange(e) {
        var _a2;
        const idx = Number(((_a2 = e == null ? void 0 : e.detail) == null ? void 0 : _a2.value) ?? 0);
        const item = uniqueOptions.value[idx];
        emit2("update:modelValue", (item == null ? void 0 : item.value) ?? "");
      }
      const __returned__ = { props, emit: emit2, uniqueOptions, displayLabel, rangeLabels, selectedIndex, onPickerChange };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$j(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      vue.Fragment,
      null,
      [
        vue.createCommentVNode(" App-Plus / 小程序：原生 picker 覆盖整个盒子 "),
        vue.createElementVNode("view", { class: "select select--picker" }, [
          vue.createElementVNode("picker", {
            class: "picker-box",
            mode: "selector",
            range: $setup.rangeLabels,
            value: $setup.selectedIndex,
            onChange: $setup.onPickerChange
          }, [
            vue.createElementVNode(
              "view",
              { class: "picker-inner" },
              vue.toDisplayString($setup.displayLabel),
              1
              /* TEXT */
            )
          ], 40, ["range", "value"]),
          vue.createElementVNode("text", { class: "chev" }, "▾")
        ]),
        vue.createCommentVNode(" H5：透明原生 select 全覆盖 + 可视文本层 ")
      ],
      2112
      /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
    );
  }
  const DropSelect = /* @__PURE__ */ _export_sfc(_sfc_main$j, [["render", _sfc_render$j], ["__scopeId", "data-v-80991ec0"], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U2_components/P_5/P_5_C_13/DropSelect.vue"]]);
  const _sfc_main$i = /* @__PURE__ */ vue.defineComponent({
    __name: "YesNoToggle",
    props: {
      modelValue: { type: null, required: false }
    },
    emits: ["update:modelValue"],
    setup(__props, { expose: __expose, emit: __emit }) {
      __expose();
      const props = __props;
      const emit2 = __emit;
      const value = vue.computed(() => {
        const v = (props.modelValue ?? "n").toString().toLowerCase();
        return v === "y" ? "y" : "n";
      });
      function setYes() {
        emit2("update:modelValue", "y");
      }
      function setNo() {
        emit2("update:modelValue", "n");
      }
      const __returned__ = { props, emit: emit2, value, setYes, setNo };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$i(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("div", { class: "toggle" }, [
      vue.createElementVNode(
        "button",
        {
          class: vue.normalizeClass(["btn", $setup.value === "y" ? "on" : "off"]),
          onClick: $setup.setYes
        },
        "Yes",
        2
        /* CLASS */
      ),
      vue.createElementVNode(
        "button",
        {
          class: vue.normalizeClass(["btn", $setup.value === "n" ? "on" : "off"]),
          onClick: $setup.setNo
        },
        "No",
        2
        /* CLASS */
      )
    ]);
  }
  const YesNoToggle = /* @__PURE__ */ _export_sfc(_sfc_main$i, [["render", _sfc_render$i], ["__scopeId", "data-v-5da17c30"], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U2_components/P_5/P_5_C_13/YesNoToggle.vue"]]);
  const _sfc_main$h = /* @__PURE__ */ vue.defineComponent({
    __name: "P_5",
    setup(__props, { expose: __expose }) {
      __expose();
      const { pageStyle } = useViewportScaler(393, 852);
      const { state, orderedQuestions, handleSubmit } = useSettingsControl();
      function onLogout() {
        try {
          domainLogout();
          appNavigate("P_5_C_10");
        } catch (err) {
          formatAppLog("error", "at U1_pages/P_5.vue:74", "[P_5] logout error:", err);
        }
      }
      const __returned__ = { pageStyle, state, orderedQuestions, handleSubmit, onLogout, InfoTip, DropSelect, YesNoToggle };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$h(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("div", { class: "page" }, [
      vue.createElementVNode(
        "div",
        {
          class: "wrap",
          style: vue.normalizeStyle($setup.pageStyle)
        },
        [
          vue.createElementVNode(
            "div",
            { class: "title" },
            vue.toDisplayString($setup.state.title),
            1
            /* TEXT */
          ),
          $setup.state.loading ? (vue.openBlock(), vue.createElementBlock("div", {
            key: 0,
            class: "loading"
          }, "Loading Settings...")) : (vue.openBlock(), vue.createElementBlock("div", {
            key: 1,
            class: "form"
          }, [
            vue.createCommentVNode(" 已在控制器排序、去重并清洗 "),
            (vue.openBlock(true), vue.createElementBlock(
              vue.Fragment,
              null,
              vue.renderList($setup.orderedQuestions, (q) => {
                return vue.openBlock(), vue.createElementBlock("div", {
                  key: q.qid,
                  class: "row"
                }, [
                  vue.createElementVNode("div", { class: "left" }, [
                    vue.createVNode($setup["InfoTip"], {
                      text: q.helpText || ""
                    }, null, 8, ["text"])
                  ]),
                  vue.createElementVNode("div", { class: "mid" }, [
                    vue.createElementVNode(
                      "label",
                      { class: "label" },
                      vue.toDisplayString(q.qPrompt),
                      1
                      /* TEXT */
                    )
                  ]),
                  vue.createElementVNode("div", { class: "right" }, [
                    vue.createCommentVNode(" 下拉：跨端选择器（App 走 picker，H5 走 select） "),
                    q.qType === "drop" ? (vue.openBlock(), vue.createBlock($setup["DropSelect"], {
                      key: 0,
                      modelValue: $setup.state.model[q.qid],
                      "onUpdate:modelValue": ($event) => $setup.state.model[q.qid] = $event,
                      options: q.answers.map((a) => ({ code: String(a.answerCode), label: a.answerPrompt }))
                    }, null, 8, ["modelValue", "onUpdate:modelValue", "options"])) : q.qType === "yesno" ? (vue.openBlock(), vue.createElementBlock(
                      vue.Fragment,
                      { key: 1 },
                      [
                        vue.createCommentVNode(" Yes/No "),
                        vue.createVNode($setup["YesNoToggle"], {
                          modelValue: $setup.state.model[q.qid],
                          "onUpdate:modelValue": ($event) => $setup.state.model[q.qid] = $event
                        }, null, 8, ["modelValue", "onUpdate:modelValue"])
                      ],
                      2112
                      /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
                    )) : (vue.openBlock(), vue.createElementBlock(
                      vue.Fragment,
                      { key: 2 },
                      [
                        vue.createCommentVNode(" 未识别类型的兜底展示 "),
                        vue.createElementVNode(
                          "div",
                          { class: "unknown" },
                          " Unsupported: " + vue.toDisplayString(q.qType) + " (" + vue.toDisplayString(q.qCode) + ") ",
                          1
                          /* TEXT */
                        )
                      ],
                      2112
                      /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
                    ))
                  ])
                ]);
              }),
              128
              /* KEYED_FRAGMENT */
            )),
            vue.createElementVNode("button", {
              class: "submit",
              disabled: $setup.state.saving,
              onClick: _cache[0] || (_cache[0] = (...args) => $setup.handleSubmit && $setup.handleSubmit(...args))
            }, vue.toDisplayString($setup.state.saving ? "Saving..." : $setup.state.saveButtonText), 9, ["disabled"]),
            vue.createCommentVNode(" 纯文字 Sign out "),
            vue.createElementVNode("div", {
              class: "signout",
              onClick: $setup.onLogout
            }, "Sign out")
          ]))
        ],
        4
        /* STYLE */
      )
    ]);
  }
  const U1PagesP5 = /* @__PURE__ */ _export_sfc(_sfc_main$h, [["render", _sfc_render$h], ["__scopeId", "data-v-82a571e1"], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U1_pages/P_5.vue"]]);
  function useP_6_C_1Store() {
    const btStore = useBluetoothStore();
    const { leftDevice } = storeToRefs(btStore);
    const roc1State = vue.computed(() => ({
      isConnected: leftDevice.value.isConnected,
      macAddress: leftDevice.value.deviceId || "--",
      rawDeviceId: leftDevice.value.deviceId
    }));
    return { roc1State };
  }
  function useP6C1Control() {
    const { roc1State } = useP_6_C_1Store();
    const handleDisconnect = () => {
      const deviceId = roc1State.value.rawDeviceId;
      if (deviceId) {
        formatAppLog("log", "at U2_components/P_6/P_6_C_1/P_6_C_1_control.ts:18", `[P_6_C_1_control] Emitting CMD:FORGET_ROC for ${deviceId}.`);
        eventBus.emit("CMD:FORGET_ROC", { deviceId, position: 1 });
      } else {
        formatAppLog("warn", "at U2_components/P_6/P_6_C_1/P_6_C_1_control.ts:21", "[P_6_C_1_control] No deviceId to forget.");
      }
    };
    return {
      state: roc1State,
      handleDisconnect
    };
  }
  function useUi$c() {
    const ui = vue.reactive({
      wrapperStyle: {
        width: "100%",
        display: "flex",
        flexDirection: "column",
        gap: "12px"
        // ↑ 从 10px 增加
      },
      headerStyle: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      },
      rocTitleStyle: {
        backgroundColor: "rgba(222,134,143,1)",
        color: "#111827",
        fontSize: "16px",
        // ↑ 从 14px 增加
        fontWeight: 700,
        padding: "6px 10px",
        // ↑ 内边距略增
        borderRadius: "8px",
        textAlign: "center",
        letterSpacing: "0.2px"
      },
      infoRowStyle: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      },
      macAddressGroupStyle: {
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: "2px"
      },
      macAddressLabelStyle: {
        color: "#6b7280",
        fontSize: "15px"
        // ↑
      },
      macAddressValueStyle: {
        color: "#1f2937",
        fontSize: "15px",
        // ↑
        fontWeight: 600,
        fontFamily: "monospace",
        letterSpacing: "0.3px"
      },
      statusStyle: {
        connected: {
          color: "#16a34a",
          fontSize: "15px",
          fontWeight: 700
        },
        disconnected: {
          color: "#6b7280",
          fontSize: "15px",
          fontWeight: 600
        }
      },
      forgetButtonStyle: {
        color: "#ef4444",
        fontSize: "15px",
        fontWeight: 600,
        cursor: "pointer",
        textDecoration: "underline",
        background: "none",
        border: "none",
        padding: 0
      }
    });
    return { ui };
  }
  const _sfc_main$g = /* @__PURE__ */ vue.defineComponent({
    __name: "P_6_C_1",
    setup(__props, { expose: __expose }) {
      __expose();
      const { state, handleDisconnect } = useP6C1Control();
      const { ui } = useUi$c();
      const __returned__ = { state, handleDisconnect, ui };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$g(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      "div",
      {
        style: vue.normalizeStyle($setup.ui.wrapperStyle)
      },
      [
        vue.createCommentVNode(" 头部: 标题和连接状态 "),
        vue.createElementVNode(
          "div",
          {
            style: vue.normalizeStyle($setup.ui.headerStyle)
          },
          [
            vue.createElementVNode(
              "span",
              {
                style: vue.normalizeStyle($setup.ui.rocTitleStyle)
              },
              "ROC 1",
              4
              /* STYLE */
            ),
            $setup.state.isConnected ? (vue.openBlock(), vue.createElementBlock(
              "span",
              {
                key: 0,
                style: vue.normalizeStyle($setup.ui.statusStyle.connected)
              },
              "Connected",
              4
              /* STYLE */
            )) : (vue.openBlock(), vue.createElementBlock(
              "span",
              {
                key: 1,
                style: vue.normalizeStyle($setup.ui.statusStyle.disconnected)
              },
              "Not connected",
              4
              /* STYLE */
            ))
          ],
          4
          /* STYLE */
        ),
        vue.createCommentVNode(" 信息行: MAC 地址和忘记按钮 "),
        vue.createElementVNode(
          "div",
          {
            style: vue.normalizeStyle($setup.ui.infoRowStyle)
          },
          [
            vue.createElementVNode(
              "div",
              {
                style: vue.normalizeStyle($setup.ui.macAddressGroupStyle)
              },
              [
                vue.createElementVNode(
                  "span",
                  {
                    style: vue.normalizeStyle($setup.ui.macAddressLabelStyle)
                  },
                  "Mac Address:",
                  4
                  /* STYLE */
                ),
                vue.createElementVNode(
                  "span",
                  {
                    style: vue.normalizeStyle($setup.ui.macAddressValueStyle)
                  },
                  vue.toDisplayString($setup.state.macAddress),
                  5
                  /* TEXT, STYLE */
                )
              ],
              4
              /* STYLE */
            ),
            $setup.state.isConnected ? (vue.openBlock(), vue.createElementBlock(
              "button",
              {
                key: 0,
                style: vue.normalizeStyle($setup.ui.forgetButtonStyle),
                onClick: _cache[0] || (_cache[0] = (...args) => $setup.handleDisconnect && $setup.handleDisconnect(...args))
              },
              "Forget",
              4
              /* STYLE */
            )) : vue.createCommentVNode("v-if", true)
          ],
          4
          /* STYLE */
        )
      ],
      4
      /* STYLE */
    );
  }
  const P_6_C_1 = /* @__PURE__ */ _export_sfc(_sfc_main$g, [["render", _sfc_render$g], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U2_components/P_6/P_6_C_1/P_6_C_1.vue"]]);
  function useP_6_C_2Store() {
    const btStore = useBluetoothStore();
    const { rightDevice } = storeToRefs(btStore);
    const roc2State = vue.computed(() => ({
      isConnected: rightDevice.value.isConnected,
      macAddress: rightDevice.value.deviceId || "--",
      rawDeviceId: rightDevice.value.deviceId
    }));
    return { roc2State };
  }
  function useP6C2Control() {
    const { roc2State } = useP_6_C_2Store();
    const handleDisconnect = () => {
      const deviceId = roc2State.value.rawDeviceId;
      if (deviceId) {
        formatAppLog("log", "at U2_components/P_6/P_6_C_2/P_6_C_2_control.ts:18", `[P_6_C_2_control] Emitting CMD:FORGET_ROC for ${deviceId}.`);
        eventBus.emit("CMD:FORGET_ROC", { deviceId, position: 2 });
      } else {
        formatAppLog("warn", "at U2_components/P_6/P_6_C_2/P_6_C_2_control.ts:21", "[P_6_C_2_control] No deviceId to forget.");
      }
    };
    return {
      state: roc2State,
      handleDisconnect
    };
  }
  function useUi$b() {
    const ui = vue.reactive({
      wrapperStyle: {
        width: "100%",
        display: "flex",
        flexDirection: "column",
        gap: "12px"
      },
      headerStyle: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      },
      rocTitleStyle: {
        backgroundColor: "rgba(222,134,143,1)",
        color: "#111827",
        fontSize: "16px",
        fontWeight: 700,
        padding: "6px 10px",
        borderRadius: "8px",
        textAlign: "center",
        letterSpacing: "0.2px"
      },
      infoRowStyle: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      },
      macAddressGroupStyle: {
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: "2px"
      },
      macAddressLabelStyle: {
        color: "#6b7280",
        fontSize: "15px"
      },
      macAddressValueStyle: {
        color: "#1f2937",
        fontSize: "15px",
        fontWeight: 600,
        fontFamily: "monospace",
        letterSpacing: "0.3px"
      },
      statusStyle: {
        connected: {
          color: "#16a34a",
          fontSize: "15px",
          fontWeight: 700
        },
        disconnected: {
          color: "#6b7280",
          fontSize: "15px",
          fontWeight: 600
        }
      },
      forgetButtonStyle: {
        color: "#ef4444",
        fontSize: "15px",
        fontWeight: 600,
        cursor: "pointer",
        textDecoration: "underline",
        background: "none",
        border: "none",
        padding: 0
      }
    });
    return { ui };
  }
  const _sfc_main$f = /* @__PURE__ */ vue.defineComponent({
    __name: "P_6_C_2",
    setup(__props, { expose: __expose }) {
      __expose();
      const { state, handleDisconnect } = useP6C2Control();
      const { ui } = useUi$b();
      const __returned__ = { state, handleDisconnect, ui };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$f(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      "div",
      {
        style: vue.normalizeStyle($setup.ui.wrapperStyle)
      },
      [
        vue.createCommentVNode(" 头部: 标题和连接状态 "),
        vue.createElementVNode(
          "div",
          {
            style: vue.normalizeStyle($setup.ui.headerStyle)
          },
          [
            vue.createElementVNode(
              "span",
              {
                style: vue.normalizeStyle($setup.ui.rocTitleStyle)
              },
              "ROC 2",
              4
              /* STYLE */
            ),
            $setup.state.isConnected ? (vue.openBlock(), vue.createElementBlock(
              "span",
              {
                key: 0,
                style: vue.normalizeStyle($setup.ui.statusStyle.connected)
              },
              "Connected",
              4
              /* STYLE */
            )) : (vue.openBlock(), vue.createElementBlock(
              "span",
              {
                key: 1,
                style: vue.normalizeStyle($setup.ui.statusStyle.disconnected)
              },
              "Not connected",
              4
              /* STYLE */
            ))
          ],
          4
          /* STYLE */
        ),
        vue.createCommentVNode(" 信息行: MAC 地址和忘记按钮 "),
        vue.createElementVNode(
          "div",
          {
            style: vue.normalizeStyle($setup.ui.infoRowStyle)
          },
          [
            vue.createElementVNode(
              "div",
              {
                style: vue.normalizeStyle($setup.ui.macAddressGroupStyle)
              },
              [
                vue.createElementVNode(
                  "span",
                  {
                    style: vue.normalizeStyle($setup.ui.macAddressLabelStyle)
                  },
                  "Mac Address:",
                  4
                  /* STYLE */
                ),
                vue.createElementVNode(
                  "span",
                  {
                    style: vue.normalizeStyle($setup.ui.macAddressValueStyle)
                  },
                  vue.toDisplayString($setup.state.macAddress),
                  5
                  /* TEXT, STYLE */
                )
              ],
              4
              /* STYLE */
            ),
            $setup.state.isConnected ? (vue.openBlock(), vue.createElementBlock(
              "button",
              {
                key: 0,
                style: vue.normalizeStyle($setup.ui.forgetButtonStyle),
                onClick: _cache[0] || (_cache[0] = (...args) => $setup.handleDisconnect && $setup.handleDisconnect(...args))
              },
              "Forget",
              4
              /* STYLE */
            )) : vue.createCommentVNode("v-if", true)
          ],
          4
          /* STYLE */
        )
      ],
      4
      /* STYLE */
    );
  }
  const P_6_C_2 = /* @__PURE__ */ _export_sfc(_sfc_main$f, [["render", _sfc_render$f], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U2_components/P_6/P_6_C_2/P_6_C_2.vue"]]);
  function useP_6_C_3Store() {
    const btStore = useBluetoothStore();
    const { unconnectedDevices } = storeToRefs(btStore);
    return {
      availableDevices: unconnectedDevices
    };
  }
  function useP6C3Control() {
    const { availableDevices } = useP_6_C_3Store();
    const handleConnect = (device) => {
      if (device && device.deviceId) {
        formatAppLog("log", "at U2_components/P_6/P_6_C_3/P_6_C_3_control.ts:17", `[P_6_C_3_control] Emitting CMD:CONNECT_DEVICE for ${device.deviceId}`);
        eventBus.emit("CMD:CONNECT_DEVICE", { deviceId: device.deviceId });
      }
    };
    return {
      availableDevices,
      handleConnect
    };
  }
  function useUi$a() {
    const ui = vue.reactive({
      scrollContainerStyle: {
        width: "100%",
        /* 列表上限给到视口高度的 28%，下限 80px，既不拥挤又能显示多行 */
        minHeight: "80px",
        maxHeight: "28vh",
        overflowY: "auto",
        backgroundColor: "#FFFFFF",
        borderRadius: "8px",
        border: "1px solid #e5e7eb",
        padding: "6px",
        boxSizing: "border-box"
      },
      listItemContainerStyle: () => ({
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "10px 12px",
        borderBottom: "1px solid #f3f4f6"
      }),
      deviceTextStyle: {
        color: "#374151",
        fontSize: "14px",
        lineHeight: "18px"
      },
      connectIconStyle: {
        width: "22px",
        height: "22px",
        cursor: "pointer",
        backgroundImage: "url(/static/images/P_6_E_15.png)",
        backgroundSize: "contain",
        backgroundRepeat: "no-repeat"
      },
      emptyTextStyle: {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "80px",
        color: "#6b7280",
        fontSize: "14px"
      }
    });
    return { ui };
  }
  const _sfc_main$e = /* @__PURE__ */ vue.defineComponent({
    __name: "P_6_C_3",
    setup(__props, { expose: __expose }) {
      __expose();
      const { availableDevices, handleConnect } = useP6C3Control();
      const { ui } = useUi$a();
      const __returned__ = { availableDevices, handleConnect, ui };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$e(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      "div",
      {
        style: vue.normalizeStyle($setup.ui.scrollContainerStyle)
      },
      [
        $setup.availableDevices.length > 0 ? (vue.openBlock(true), vue.createElementBlock(
          vue.Fragment,
          { key: 0 },
          vue.renderList($setup.availableDevices, (device) => {
            return vue.openBlock(), vue.createElementBlock(
              "div",
              {
                key: device.deviceId,
                style: vue.normalizeStyle($setup.ui.listItemContainerStyle())
              },
              [
                vue.createElementVNode(
                  "div",
                  {
                    style: vue.normalizeStyle($setup.ui.deviceTextStyle)
                  },
                  [
                    vue.createCommentVNode(" 显示设备名称，如果名称不存在则显示部分 deviceId 作为备用 "),
                    vue.createTextVNode(
                      " " + vue.toDisplayString(device.name || `Device (${device.deviceId.slice(-6)})`),
                      1
                      /* TEXT */
                    )
                  ],
                  4
                  /* STYLE */
                ),
                vue.createCommentVNode(" 点击图标以连接设备 "),
                vue.createElementVNode("div", {
                  style: vue.normalizeStyle($setup.ui.connectIconStyle),
                  onClick: ($event) => $setup.handleConnect(device)
                }, null, 12, ["onClick"])
              ],
              4
              /* STYLE */
            );
          }),
          128
          /* KEYED_FRAGMENT */
        )) : (vue.openBlock(), vue.createElementBlock(
          vue.Fragment,
          { key: 1 },
          [
            vue.createCommentVNode(" 如果列表为空，显示提示信息 "),
            vue.createElementVNode(
              "div",
              {
                style: vue.normalizeStyle($setup.ui.emptyTextStyle)
              },
              " No Bluetooth devices found ",
              4
              /* STYLE */
            )
          ],
          2112
          /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
        ))
      ],
      4
      /* STYLE */
    );
  }
  const P_6_C_3 = /* @__PURE__ */ _export_sfc(_sfc_main$e, [["render", _sfc_render$e], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U2_components/P_6/P_6_C_3/P_6_C_3.vue"]]);
  function useP_6_C_4Store() {
    const btStore = useBluetoothStore();
    const { isScanning } = storeToRefs(btStore);
    return {
      isScanning
    };
  }
  function useP6C4Control() {
    const { isScanning } = useP_6_C_4Store();
    const handleClick = () => {
      if (isScanning.value)
        return;
      formatAppLog("log", "at U2_components/P_6/P_6_C_4/P_6_C_4_control.ts:24", "[P_6_C_4_control] Scan button clicked. Emitting CMD:MANUAL_SCAN to event bus.");
      eventBus.emit("CMD:MANUAL_SCAN");
    };
    return {
      isScanning,
      handleClick
    };
  }
  function useUi$9(state, computedProps) {
    const ui = vue.reactive({
      buttonStyle: vue.computed(() => ({
        width: "100%",
        minHeight: "48px",
        backgroundColor: computedProps.isDisabled.value ? "#9ca3af" : "#2563eb",
        color: "#ffffff",
        fontSize: "16px",
        fontWeight: 700,
        padding: "12px 16px",
        borderRadius: "10px",
        border: "none",
        cursor: computedProps.isDisabled.value ? "not-allowed" : "pointer",
        opacity: computedProps.isDisabled.value ? 0.6 : 1,
        transition: "all 0.15s ease-in-out",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
        boxSizing: "border-box"
      }))
    });
    return { ui };
  }
  const _sfc_main$d = /* @__PURE__ */ vue.defineComponent({
    __name: "P_6_C_4",
    setup(__props, { expose: __expose }) {
      __expose();
      const { isScanning, handleClick } = useP6C4Control();
      const state = vue.computed(() => ({
        isScanning: isScanning.value
      }));
      const computedProps = {
        isDisabled: isScanning
      };
      const { ui } = useUi$9(state.value, computedProps);
      const __returned__ = { isScanning, handleClick, state, computedProps, ui };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$d(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      vue.Fragment,
      null,
      [
        vue.createCommentVNode(" [已修改] 移除了绑定中的 .value "),
        vue.createElementVNode("button", {
          style: vue.normalizeStyle($setup.ui.buttonStyle),
          onClick: _cache[0] || (_cache[0] = (...args) => $setup.handleClick && $setup.handleClick(...args)),
          disabled: $setup.isScanning
        }, vue.toDisplayString($setup.isScanning ? "Scanning…" : "Connect ROCs"), 13, ["disabled"])
      ],
      2112
      /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
    );
  }
  const P_6_C_4 = /* @__PURE__ */ _export_sfc(_sfc_main$d, [["render", _sfc_render$d], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U2_components/P_6/P_6_C_4/P_6_C_4.vue"]]);
  function useRouter$5() {
    const goBack = () => {
      appNavigate("P_6_C_5");
    };
    return {
      goBack
    };
  }
  function useP6C5Control() {
    const { goBack } = useRouter$5();
    const handleClick = () => {
      formatAppLog("log", "at U2_components/P_6/P_6_C_5/P_6_C_5_control.ts:14", "[P_6_C_5_control] OK button clicked. Triggering navigation.");
      goBack();
    };
    return {
      handleClick
    };
  }
  function useUi$8() {
    const ui = vue.reactive({
      buttonStyle: {
        margin: "8px auto 0 auto",
        width: "68px",
        height: "68px",
        backgroundColor: "#1f2937",
        color: "#ffffff",
        fontWeight: 700,
        borderRadius: "9999px",
        border: "none",
        cursor: "pointer",
        transition: "all 0.15s ease-in-out",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "18px",
        boxShadow: "0 6px 14px rgba(0,0,0,0.10)",
        /* 底部安全区留白，避免被全面屏小横条遮挡 */
        paddingBottom: "calc(env(safe-area-inset-bottom, 0px))"
      }
    });
    return { ui };
  }
  const _sfc_main$c = /* @__PURE__ */ vue.defineComponent({
    __name: "P_6_C_5",
    setup(__props, { expose: __expose }) {
      __expose();
      const { handleClick } = useP6C5Control();
      const { ui } = useUi$8();
      const __returned__ = { handleClick, ui };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$c(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      "button",
      {
        style: vue.normalizeStyle($setup.ui.buttonStyle),
        onClick: _cache[0] || (_cache[0] = (...args) => $setup.handleClick && $setup.handleClick(...args))
      },
      " OK ",
      4
      /* STYLE */
    );
  }
  const P_6_C_5 = /* @__PURE__ */ _export_sfc(_sfc_main$c, [["render", _sfc_render$c], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U2_components/P_6/P_6_C_5/P_6_C_5.vue"]]);
  function useColorStore$1() {
    const btStore = useBluetoothStore();
    const { availableColors, leftDevice } = storeToRefs(btStore);
    const colorOptions = vue.computed(() => availableColors.value);
    const colorList = vue.computed(() => colorOptions.value.map((c) => c.colorCode));
    const selectedCode = vue.computed(() => leftDevice.value.colorCode || "");
    const selectedIndex = vue.computed(() => {
      const idx = colorList.value.findIndex((code) => code === selectedCode.value);
      return idx > -1 ? idx : 0;
    });
    return {
      colorOptions,
      colorList,
      selectedCode,
      selectedIndex
    };
  }
  function normalizeName(name) {
    return String(name || "").replace(/\s+Team$/i, "").trim();
  }
  function handleColorSelection(dto) {
    const store = useBluetoothStore();
    const position = dto.position;
    const colorCode = normalizeName(dto.colorCode);
    const found = store.availableColors.find((c) => normalizeName(c.colorCode) === colorCode);
    if (!found) {
      formatAppLog("error", "at U9_domain/U9_0_adaper/hardware/updateColor.ts:26", "[Adapter/updateColor] invalid colorCode:", dto.colorCode);
      return;
    }
    formatAppLog("log", "at U9_domain/U9_0_adaper/hardware/updateColor.ts:30", "[Adapter/updateColor] emit CMD:UPDATE_TEAM_COLOR", { position, colorCode });
    eventBus.emit("CMD:UPDATE_TEAM_COLOR", { position, colorCode });
  }
  function useControl$7() {
    const { colorOptions, colorList, selectedCode, selectedIndex } = useColorStore$1();
    const handleSelect = (e) => {
      var _a2;
      const newIndex = Number(((_a2 = e == null ? void 0 : e.detail) == null ? void 0 : _a2.value) ?? 0);
      const selectedOption = colorOptions.value[newIndex];
      if (!selectedOption)
        return;
      if (selectedOption.colorCode !== selectedCode.value) {
        formatAppLog("log", "at U2_components/P_6/P_6_C_6/P_6_C_6_control.ts:14", "[P_6_C_6] selected colorCode =", selectedOption.colorCode);
        handleColorSelection({
          position: 1,
          colorCode: selectedOption.colorCode
          // 直接是名称，如 'Orange'
        });
      }
    };
    return {
      colorList,
      selectedDisplay: selectedCode,
      // 直接显示 colorCode
      selectedIndex,
      handleSelect
    };
  }
  function useUi$7() {
    const ui = {
      wrapper: {
        display: "flex",
        alignItems: "center",
        marginTop: "10px",
        gap: "10px",
        width: "100%"
      },
      label: {
        fontSize: "16px",
        color: "#333",
        minWidth: "56px"
      },
      picker: {
        flex: 1,
        height: "48px",
        // ↑ 从 44 提到 48
        border: "1px solid #d1d5db",
        borderRadius: "10px",
        backgroundColor: "#fff",
        boxSizing: "border-box"
      },
      pickerView: {
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        paddingLeft: "12px",
        fontSize: "16px",
        color: "#111827"
      }
    };
    return { ui };
  }
  const _sfc_main$b = /* @__PURE__ */ vue.defineComponent({
    __name: "P_6_C_6",
    setup(__props, { expose: __expose }) {
      __expose();
      const { colorList, selectedDisplay, selectedIndex, handleSelect } = useControl$7();
      const { ui } = useUi$7();
      const __returned__ = { colorList, selectedDisplay, selectedIndex, handleSelect, ui };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$b(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      "div",
      {
        style: vue.normalizeStyle($setup.ui.wrapper)
      },
      [
        vue.createElementVNode(
          "label",
          {
            style: vue.normalizeStyle($setup.ui.label)
          },
          "Color:",
          4
          /* STYLE */
        ),
        vue.createElementVNode("picker", {
          mode: "selector",
          style: vue.normalizeStyle($setup.ui.picker),
          range: $setup.colorList,
          value: $setup.selectedIndex,
          onChange: _cache[0] || (_cache[0] = (...args) => $setup.handleSelect && $setup.handleSelect(...args))
        }, [
          vue.createElementVNode(
            "view",
            {
              style: vue.normalizeStyle($setup.ui.pickerView)
            },
            vue.toDisplayString($setup.selectedDisplay || "Select Color"),
            5
            /* TEXT, STYLE */
          )
        ], 44, ["range", "value"])
      ],
      4
      /* STYLE */
    );
  }
  const P_6_C_6 = /* @__PURE__ */ _export_sfc(_sfc_main$b, [["render", _sfc_render$b], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U2_components/P_6/P_6_C_6/P_6_C_6.vue"]]);
  function useColorStore() {
    const btStore = useBluetoothStore();
    const { availableColors, rightDevice } = storeToRefs(btStore);
    const colorOptions = vue.computed(() => availableColors.value);
    const colorList = vue.computed(() => colorOptions.value.map((c) => c.colorCode));
    const selectedCode = vue.computed(() => rightDevice.value.colorCode || "");
    const selectedIndex = vue.computed(() => {
      const idx = colorList.value.findIndex((code) => code === selectedCode.value);
      return idx > -1 ? idx : 0;
    });
    return {
      colorOptions,
      colorList,
      selectedCode,
      selectedIndex
    };
  }
  function useControl$6() {
    const { colorOptions, colorList, selectedCode, selectedIndex } = useColorStore();
    const handleSelect = (e) => {
      var _a2;
      const newIndex = Number(((_a2 = e == null ? void 0 : e.detail) == null ? void 0 : _a2.value) ?? 0);
      const selectedOption = colorOptions.value[newIndex];
      if (!selectedOption)
        return;
      if (selectedOption.colorCode !== selectedCode.value) {
        formatAppLog("log", "at U2_components/P_6/P_6_C_7/P_6_C_7_control.ts:13", "[P_6_C_7] selected colorCode =", selectedOption.colorCode);
        handleColorSelection({
          position: 2,
          colorCode: selectedOption.colorCode
        });
      }
    };
    return {
      colorList,
      selectedDisplay: selectedCode,
      selectedIndex,
      handleSelect
    };
  }
  function useUi$6() {
    const ui = {
      wrapper: {
        display: "flex",
        alignItems: "center",
        marginTop: "10px",
        gap: "10px",
        width: "100%"
      },
      label: {
        fontSize: "16px",
        color: "#333",
        minWidth: "56px"
      },
      picker: {
        flex: 1,
        height: "48px",
        // ↑ 从 44 提到 48
        border: "1px solid #d1d5db",
        borderRadius: "10px",
        backgroundColor: "#fff",
        boxSizing: "border-box"
      },
      pickerView: {
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        paddingLeft: "12px",
        fontSize: "16px",
        color: "#111827"
      }
    };
    return { ui };
  }
  const _sfc_main$a = /* @__PURE__ */ vue.defineComponent({
    __name: "P_6_C_7",
    setup(__props, { expose: __expose }) {
      __expose();
      const { colorList, selectedDisplay, selectedIndex, handleSelect } = useControl$6();
      const { ui } = useUi$6();
      const __returned__ = { colorList, selectedDisplay, selectedIndex, handleSelect, ui };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$a(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      "div",
      {
        style: vue.normalizeStyle($setup.ui.wrapper)
      },
      [
        vue.createElementVNode(
          "label",
          {
            style: vue.normalizeStyle($setup.ui.label)
          },
          "Color:",
          4
          /* STYLE */
        ),
        vue.createElementVNode("picker", {
          mode: "selector",
          style: vue.normalizeStyle($setup.ui.picker),
          range: $setup.colorList,
          value: $setup.selectedIndex,
          onChange: _cache[0] || (_cache[0] = (...args) => $setup.handleSelect && $setup.handleSelect(...args))
        }, [
          vue.createElementVNode(
            "view",
            {
              style: vue.normalizeStyle($setup.ui.pickerView)
            },
            vue.toDisplayString($setup.selectedDisplay || "Select Color"),
            5
            /* TEXT, STYLE */
          )
        ], 44, ["range", "value"])
      ],
      4
      /* STYLE */
    );
  }
  const P_6_C_7 = /* @__PURE__ */ _export_sfc(_sfc_main$a, [["render", _sfc_render$a], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U2_components/P_6/P_6_C_7/P_6_C_7.vue"]]);
  const _sfc_main$9 = /* @__PURE__ */ vue.defineComponent({
    __name: "P_6",
    setup(__props, { expose: __expose }) {
      __expose();
      vue.onMounted(() => {
        eventBus.emit("CMD:FETCH_COLOR_CONFIG");
      });
      const __returned__ = { P_6_C_1, P_6_C_2, P_6_C_3, P_6_C_4, P_6_C_5, P_6_C_6, P_6_C_7 };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$9(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      vue.Fragment,
      null,
      [
        vue.createCommentVNode(" 根容器：铺满视口，并处理刘海安全区 "),
        vue.createElementVNode("div", { class: "page-container" }, [
          vue.createElementVNode("div", { class: "content-wrapper" }, [
            vue.createElementVNode("div", { class: "title" }, "Mannual ROC Connect"),
            vue.createCommentVNode(" ROC1 卡片区 "),
            vue.createElementVNode("div", { class: "roc-section" }, [
              vue.createVNode($setup["P_6_C_1"]),
              vue.createVNode($setup["P_6_C_6"])
            ]),
            vue.createCommentVNode(" ROC2 卡片区 "),
            vue.createElementVNode("div", { class: "roc-section" }, [
              vue.createVNode($setup["P_6_C_2"]),
              vue.createVNode($setup["P_6_C_7"])
            ]),
            vue.createCommentVNode(" 可用设备列表 "),
            vue.createVNode($setup["P_6_C_3"]),
            vue.createCommentVNode(" 按钮区 "),
            vue.createVNode($setup["P_6_C_4"]),
            vue.createVNode($setup["P_6_C_5"])
          ])
        ])
      ],
      2112
      /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
    );
  }
  const U1PagesP6 = /* @__PURE__ */ _export_sfc(_sfc_main$9, [["render", _sfc_render$9], ["__scopeId", "data-v-b72aa287"], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U1_pages/P_6.vue"]]);
  function useControl$5(props, emit2) {
    const onInput = (event) => {
      const target = event.target;
      emit2("update:modelValue", target.value);
    };
    return {
      onInput
    };
  }
  function useUi$5() {
    const ui = vue.reactive({
      placeholder: "*Please enter your order id",
      containerStyle: {
        position: "absolute",
        left: "15px",
        top: "402.01px",
        width: "363px",
        height: "47.93px",
        backgroundColor: "rgba(206,140,73,1)",
        border: "1px solid rgba(255,255,255,1)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
      },
      inputStyle: {
        width: "100%",
        height: "100%",
        background: "transparent",
        border: "none",
        outline: "none",
        color: "rgba(255,255,255,1)",
        fontSize: "15px",
        textAlign: "center",
        fontFamily: "PingFangSC-regular"
      }
    });
    return { ui };
  }
  const _sfc_main$8 = /* @__PURE__ */ vue.defineComponent({
    __name: "P_7_C_1",
    props: {
      modelValue: { type: String, required: true }
    },
    emits: ["update:modelValue"],
    setup(__props, { expose: __expose, emit: __emit }) {
      __expose();
      const props = __props;
      const emit2 = __emit;
      const { onInput } = useControl$5(props, emit2);
      const { ui } = useUi$5();
      const __returned__ = { props, emit: emit2, onInput, ui };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$8(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      "div",
      {
        style: vue.normalizeStyle($setup.ui.containerStyle)
      },
      [
        vue.createElementVNode("input", {
          value: $props.modelValue,
          onInput: _cache[0] || (_cache[0] = (...args) => $setup.onInput && $setup.onInput(...args)),
          placeholder: $setup.ui.placeholder,
          style: vue.normalizeStyle($setup.ui.inputStyle)
        }, null, 44, ["value", "placeholder"])
      ],
      4
      /* STYLE */
    );
  }
  const P_7_C_1 = /* @__PURE__ */ _export_sfc(_sfc_main$8, [["render", _sfc_render$8], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U2_components/P_7/P_7_C_1/P_7_C_1.vue"]]);
  const initialState$1 = {
    isSubmitting: false
  };
  function useApi$1() {
    const submitOrderId = async (orderId) => {
      formatAppLog("log", "at U2_components/P_7/P_7_C_2/P_7_C_2_U3_API.ts:4", `Submitting Order ID: ${orderId}`);
      return new Promise((resolve) => {
        setTimeout(() => {
          if (orderId && orderId.length > 3) {
            resolve({ success: true });
          } else {
            resolve({ success: false, error: "Invalid Order ID" });
          }
        }, 500);
      });
    };
    return { submitOrderId };
  }
  function useRouter$4() {
    const navigateToHome = () => {
      appNavigate("P_1");
    };
    return {
      navigateToHome
    };
  }
  function useControl$4(props, emit2) {
    const state = vue.reactive(initialState$1);
    const { submitOrderId } = useApi$1();
    const { navigateToHome } = useRouter$4();
    const isDisabled = vue.computed(() => !props.orderId || state.isSubmitting);
    const handleClick = async () => {
      if (isDisabled.value)
        return;
      state.isSubmitting = true;
      try {
        const response = await submitOrderId(props.orderId);
        if (response.success) {
          emit2("submit_order_id", props.orderId);
          navigateToHome();
        } else {
          formatAppLog("error", "at U2_components/P_7/P_7_C_2/P_7_C_2_control.ts:24", "Submission failed:", response.error);
        }
      } catch (e) {
        formatAppLog("error", "at U2_components/P_7/P_7_C_2/P_7_C_2_control.ts:27", "Error submitting Order ID:", e);
      } finally {
        state.isSubmitting = false;
      }
    };
    return {
      state,
      isDisabled,
      handleClick
    };
  }
  function useUi$4(computedProps) {
    const ui = vue.reactive({
      buttonStyle: vue.computed(() => ({
        position: "absolute",
        left: "51px",
        top: "510px",
        width: "300px",
        height: "40px",
        lineHeight: "40px",
        borderRadius: "50px",
        background: "linear-gradient(180deg, rgba(67,214,215,1) 0%,rgba(17,116,117,1) 100%)",
        color: "rgba(255,255,255,1)",
        fontSize: "18px",
        textAlign: "center",
        fontFamily: "PingFangSC-regular",
        border: "none",
        cursor: computedProps.isDisabled.value ? "not-allowed" : "pointer",
        opacity: computedProps.isDisabled.value ? 0.6 : 1
      }))
    });
    return { ui };
  }
  const _sfc_main$7 = /* @__PURE__ */ vue.defineComponent({
    __name: "P_7_C_2",
    props: {
      orderId: { type: String, required: true }
    },
    emits: ["submit_order_id"],
    setup(__props, { expose: __expose, emit: __emit }) {
      __expose();
      const props = __props;
      const emit2 = __emit;
      const { state, isDisabled, handleClick } = useControl$4(props, emit2);
      const { ui } = useUi$4({ isDisabled });
      const __returned__ = { props, emit: emit2, state, isDisabled, handleClick, ui };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$7(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("button", {
      style: vue.normalizeStyle($setup.ui.buttonStyle),
      onClick: _cache[0] || (_cache[0] = (...args) => $setup.handleClick && $setup.handleClick(...args)),
      disabled: $setup.isDisabled
    }, " Submit ", 12, ["disabled"]);
  }
  const P_7_C_2 = /* @__PURE__ */ _export_sfc(_sfc_main$7, [["render", _sfc_render$7], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U2_components/P_7/P_7_C_2/P_7_C_2.vue"]]);
  function useRouter$3() {
    const navigateToHome = () => {
      appNavigate("P_1");
    };
    return {
      navigateToHome
    };
  }
  function useControl$3() {
    const { navigateToHome } = useRouter$3();
    const handleClick = () => {
      navigateToHome();
    };
    return {
      handleClick
    };
  }
  function useUi$3() {
    const ui = vue.reactive({
      buttonStyle: {
        position: "absolute",
        left: "51px",
        top: "579px",
        width: "300px",
        height: "40px",
        lineHeight: "40px",
        borderRadius: "50px",
        background: "linear-gradient(180deg, rgba(67,214,215,1) 0%,rgba(17,116,117,1) 100%)",
        color: "rgba(255,255,255,1)",
        fontSize: "18px",
        textAlign: "center",
        fontFamily: "PingFangSC-regular",
        border: "none",
        cursor: "pointer"
      }
    });
    return { ui };
  }
  const _sfc_main$6 = /* @__PURE__ */ vue.defineComponent({
    __name: "P_7_C_3",
    setup(__props, { expose: __expose }) {
      __expose();
      const { handleClick } = useControl$3();
      const { ui } = useUi$3();
      const __returned__ = { handleClick, ui };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$6(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      "button",
      {
        style: vue.normalizeStyle($setup.ui.buttonStyle),
        onClick: _cache[0] || (_cache[0] = (...args) => $setup.handleClick && $setup.handleClick(...args))
      },
      " Skip This Time ",
      4
      /* STYLE */
    );
  }
  const P_7_C_3 = /* @__PURE__ */ _export_sfc(_sfc_main$6, [["render", _sfc_render$6], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U2_components/P_7/P_7_C_3/P_7_C_3.vue"]]);
  function useRouter$2() {
    const navigateToHome = () => {
      appNavigate("P_7_C_4");
    };
    return {
      navigateToHome
    };
  }
  function useStore$1() {
    const setSkipPermanently = () => {
      formatAppLog("log", "at U2_components/P_7/P_7_C_4/P_7_C_4_U4_STORE.ts:9", "Setting skipOrderIdScreen to true in userSettingsStore");
    };
    return { setSkipPermanently };
  }
  function useControl$2() {
    const { navigateToHome } = useRouter$2();
    const { setSkipPermanently } = useStore$1();
    const handleClick = () => {
      setSkipPermanently();
      navigateToHome();
    };
    return {
      handleClick
    };
  }
  function useUi$2() {
    const ui = vue.reactive({
      buttonStyle: {
        position: "absolute",
        left: "51px",
        top: "648px",
        width: "300px",
        height: "40px",
        lineHeight: "40px",
        borderRadius: "50px",
        background: "linear-gradient(180deg, rgba(67,214,215,1) 0%,rgba(17,116,117,1) 100%)",
        color: "rgba(255,255,255,1)",
        fontSize: "18px",
        textAlign: "center",
        fontFamily: "PingFangSC-regular",
        border: "none",
        cursor: "pointer"
      }
    });
    return { ui };
  }
  const _sfc_main$5 = /* @__PURE__ */ vue.defineComponent({
    __name: "P_7_C_4",
    setup(__props, { expose: __expose }) {
      __expose();
      const { handleClick } = useControl$2();
      const { ui } = useUi$2();
      const __returned__ = { handleClick, ui };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$5(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      "button",
      {
        style: vue.normalizeStyle($setup.ui.buttonStyle),
        onClick: _cache[0] || (_cache[0] = (...args) => $setup.handleClick && $setup.handleClick(...args))
      },
      " Skip Permanently ",
      4
      /* STYLE */
    );
  }
  const P_7_C_4 = /* @__PURE__ */ _export_sfc(_sfc_main$5, [["render", _sfc_render$5], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U2_components/P_7/P_7_C_4/P_7_C_4.vue"]]);
  const _sfc_main$4 = /* @__PURE__ */ vue.defineComponent({
    __name: "P_7",
    setup(__props, { expose: __expose }) {
      __expose();
      const { pageStyle } = useViewportScaler(393, 852);
      const orderId = vue.ref("");
      const __returned__ = { pageStyle, orderId, P_7_C_1, P_7_C_2, P_7_C_3, P_7_C_4 };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$4(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("div", { class: "page-container" }, [
      vue.createElementVNode(
        "div",
        {
          class: "content-wrapper",
          style: vue.normalizeStyle($setup.pageStyle)
        },
        [
          vue.createElementVNode("div", { class: "background" }),
          vue.createElementVNode("div", { class: "text-description" }, " This feature is only available for ROCS devices purchased from our official online store. If you have an order ID, please enter it below. "),
          vue.createElementVNode("div", { class: "order-id-label" }, "Order ID"),
          vue.createVNode($setup["P_7_C_1"], {
            modelValue: $setup.orderId,
            "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.orderId = $event)
          }, null, 8, ["modelValue"]),
          vue.createVNode($setup["P_7_C_2"], { "order-id": $setup.orderId }, null, 8, ["order-id"]),
          vue.createVNode($setup["P_7_C_3"]),
          vue.createVNode($setup["P_7_C_4"])
        ],
        4
        /* STYLE */
      )
    ]);
  }
  const U1PagesP7 = /* @__PURE__ */ _export_sfc(_sfc_main$4, [["render", _sfc_render$4], ["__scopeId", "data-v-2fd75c0d"], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U1_pages/P_7.vue"]]);
  const initialState = {
    isDeleting: false
  };
  function useApi() {
    const deleteAccount = async (userId) => {
      formatAppLog("log", "at U2_components/P_8/P_8_C_1/P_8_C_1_U3_API.ts:9", `Calling deleteAccount API at /account/delete for user: ${userId}`);
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve({ status: "success" });
        }, 500);
      });
    };
    return {
      deleteAccount
    };
  }
  const userStore = {
    userId: "user-123",
    token: "xyz-abc-123"
  };
  function useStore() {
    const getUserId = () => {
      return userStore.userId;
    };
    const clearUserData = () => {
      formatAppLog("log", "at U2_components/P_8/P_8_C_1/P_8_C_1_U4_STORE.ts:13", "Clearing all fields from userStore");
      userStore.userId = "";
      userStore.token = "";
    };
    return {
      getUserId,
      clearUserData
    };
  }
  function useRouter$1() {
    const navigateToHome = () => {
      appNavigate("P_8_C_1");
    };
    return {
      navigateToHome
    };
  }
  function useControl$1(props, emit2) {
    const state = vue.reactive(initialState);
    const { getUserId, clearUserData } = useStore();
    const { deleteAccount } = useApi();
    const { navigateToHome } = useRouter$1();
    const handleClick = async () => {
      if (state.isDeleting)
        return;
      state.isDeleting = true;
      emit2("delete_user_account");
      try {
        const userId = getUserId();
        const response = await deleteAccount(userId);
        if (response.status === "success") {
          clearUserData();
          navigateToHome();
        } else {
          formatAppLog("error", "at U2_components/P_8/P_8_C_1/P_8_C_1_control.ts:27", "Failed to delete account:", response.reason);
        }
      } catch (error) {
        formatAppLog("error", "at U2_components/P_8/P_8_C_1/P_8_C_1_control.ts:30", "Error deleting account:", error);
      } finally {
        state.isDeleting = false;
      }
    };
    return {
      state,
      handleClick
    };
  }
  function useUi$1(state) {
    const ui = vue.reactive({
      buttonStyle: vue.computed(() => ({
        position: "absolute",
        left: "46.5px",
        top: "421px",
        width: "300px",
        height: "40px",
        lineHeight: "40px",
        borderRadius: "50px",
        backgroundColor: "rgba(255,255,255,1)",
        color: "rgba(195,0,0,1)",
        fontSize: "18px",
        textAlign: "center",
        fontFamily: "PingFangSC-regular",
        border: "1px solid rgba(187,187,187,1)",
        cursor: state.isDeleting ? "wait" : "pointer",
        opacity: state.isDeleting ? 0.7 : 1
      }))
    });
    return { ui };
  }
  const _sfc_main$3 = /* @__PURE__ */ vue.defineComponent({
    __name: "P_8_C_1",
    emits: ["delete_user_account"],
    setup(__props, { expose: __expose, emit: __emit }) {
      __expose();
      const emit2 = __emit;
      const { state, handleClick } = useControl$1({}, emit2);
      const { ui } = useUi$1(state);
      const __returned__ = { emit: emit2, state, handleClick, ui };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$3(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("button", {
      style: vue.normalizeStyle($setup.ui.buttonStyle),
      onClick: _cache[0] || (_cache[0] = (...args) => $setup.handleClick && $setup.handleClick(...args)),
      disabled: $setup.state.isDeleting
    }, " Delete account ", 12, ["disabled"]);
  }
  const P_8_C_1 = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["render", _sfc_render$3], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U2_components/P_8/P_8_C_1/P_8_C_1.vue"]]);
  function useRouter() {
    const navigateToTarget = () => {
      appNavigate("P_8_C_2");
    };
    return {
      navigateToTarget
    };
  }
  function useControl(emit2) {
    const { navigateToTarget } = useRouter();
    const handleClick = () => {
      emit2("onClick");
      navigateToTarget();
    };
    return {
      handleClick
    };
  }
  function useUi() {
    const ui = vue.reactive({
      buttonStyle: {
        position: "absolute",
        left: "47px",
        top: "487px",
        width: "300px",
        height: "40px",
        lineHeight: "40px",
        borderRadius: "50px",
        backgroundColor: "rgba(195,0,0,1)",
        color: "rgba(255,255,255,1)",
        fontSize: "18px",
        textAlign: "center",
        fontFamily: "PingFangSC-regular",
        border: "none",
        cursor: "pointer"
      }
    });
    return { ui };
  }
  const _sfc_main$2 = /* @__PURE__ */ vue.defineComponent({
    __name: "P_8_C_2",
    emits: ["onClick"],
    setup(__props, { expose: __expose, emit: __emit }) {
      __expose();
      const emit2 = __emit;
      const { handleClick } = useControl(emit2);
      const { ui } = useUi();
      const __returned__ = { emit: emit2, handleClick, ui };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$2(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      "button",
      {
        style: vue.normalizeStyle($setup.ui.buttonStyle),
        onClick: _cache[0] || (_cache[0] = (...args) => $setup.handleClick && $setup.handleClick(...args))
      },
      " Cancel ",
      4
      /* STYLE */
    );
  }
  const P_8_C_2 = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["render", _sfc_render$2], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U2_components/P_8/P_8_C_2/P_8_C_2.vue"]]);
  const _sfc_main$1 = /* @__PURE__ */ vue.defineComponent({
    __name: "P_8",
    setup(__props, { expose: __expose }) {
      __expose();
      const { pageStyle } = useViewportScaler(394, 852);
      const content = vue.reactive({
        title: "Warning",
        warningIconSrc: "/static/images/P_8_E_2.png",
        deleteTitle: "Delete Account",
        confirmText: "Are you sure you want to delete the account? All your data will be permanently lost."
      });
      const __returned__ = { pageStyle, content, P_8_C_1, P_8_C_2 };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("div", { class: "page-container" }, [
      vue.createElementVNode(
        "div",
        {
          class: "content-wrapper",
          style: vue.normalizeStyle($setup.pageStyle)
        },
        [
          vue.createElementVNode(
            "div",
            { class: "title" },
            vue.toDisplayString($setup.content.title),
            1
            /* TEXT */
          ),
          vue.createElementVNode("img", {
            src: $setup.content.warningIconSrc,
            class: "warning-icon"
          }, null, 8, ["src"]),
          vue.createElementVNode(
            "div",
            { class: "delete-title" },
            vue.toDisplayString($setup.content.deleteTitle),
            1
            /* TEXT */
          ),
          vue.createElementVNode(
            "div",
            { class: "confirm-text" },
            vue.toDisplayString($setup.content.confirmText),
            1
            /* TEXT */
          ),
          vue.createVNode($setup["P_8_C_1"]),
          vue.createVNode($setup["P_8_C_2"])
        ],
        4
        /* STYLE */
      )
    ]);
  }
  const U1PagesP8 = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["render", _sfc_render$1], ["__scopeId", "data-v-e30c3e17"], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/U1_pages/P_8.vue"]]);
  __definePage("U1_pages/P_1", U1PagesP1);
  __definePage("U1_pages/P_2", U1PagesP2);
  __definePage("U1_pages/P_3", U1PagesP3);
  __definePage("U1_pages/P_4", U1PagesP4);
  __definePage("U1_pages/P_5", U1PagesP5);
  __definePage("U1_pages/P_6", U1PagesP6);
  __definePage("U1_pages/P_7", U1PagesP7);
  __definePage("U1_pages/P_8", U1PagesP8);
  (() => {
    const g = typeof globalThis !== "undefined" && globalThis || typeof self !== "undefined" && self || typeof window !== "undefined" && window || typeof global !== "undefined" && global || {};
    if (typeof g.AbortController === "undefined") {
      class PolyAbortSignal {
        constructor() {
          this.aborted = false;
          this.onabort = null;
        }
        addEventListener(_, __) {
        }
        removeEventListener(_, __) {
        }
        dispatchEvent(_) {
          if (typeof this.onabort === "function")
            this.onabort();
          return true;
        }
      }
      class PolyAbortController {
        constructor() {
          this.signal = new PolyAbortSignal();
        }
        abort() {
          if (this.signal.aborted)
            return;
          this.signal.aborted = true;
          this.signal.dispatchEvent({ type: "abort" });
        }
      }
      g.AbortController = PolyAbortController;
      g.AbortSignal = PolyAbortSignal;
      formatAppLog("log", "at U7_utils/polyfills.ts:46", "[Polyfill] AbortController polyfilled for this runtime");
    }
  })();
  function initializeStoreConnector() {
    formatAppLog("log", "at U10_service/S_1/S_1_M_2_U4_store.ts:14", "[Store Connector] Initializing...");
    const store = useBluetoothStore();
    eventBus.on("EVT:DEVICE_DISCOVERED", ({ device }) => {
      store.addUnconnectedDevice(device);
    });
    eventBus.on("EVT:DEVICE_CONNECTED", ({ deviceId }) => {
      const discoveredDevice = store.unconnectedDevices.find((d) => d.deviceId === deviceId);
      if (discoveredDevice) {
        if (!store.leftDevice.deviceId) {
          store.assignDeviceToLeftSlot(discoveredDevice);
        } else if (!store.rightDevice.deviceId) {
          store.assignDeviceToRightSlot(discoveredDevice);
        }
      }
      store.setDeviceConnectionStatus(deviceId, true);
    });
    eventBus.on("EVT:DEVICE_DISCONNECTED", ({ deviceId }) => {
      store.setDeviceConnectionStatus(deviceId, false);
    });
    formatAppLog("log", "at U10_service/S_1/S_1_M_2_U4_store.ts:37", "[Store Connector] Now listening to event bus.");
  }
  const SENSITIVE_KEYS = /* @__PURE__ */ new Set([
    "authToken",
    "token",
    "authorization",
    "Authorization",
    "X-Device-ID",
    "deviceId",
    "rocId",
    "userId",
    "FunTimeID",
    "X-User-ID"
  ]);
  function has$1(fn) {
    return typeof fn === "function";
  }
  function genReqId() {
    return `${Math.random().toString(36).slice(2, 6)}-${Date.now().toString(36).slice(-4)}`;
  }
  function maskString(v) {
    if (!v)
      return "***";
    if (v.length <= 6)
      return "***";
    return `${v.slice(0, 3)}***${v.slice(-3)}`;
  }
  function redact(obj, depth = 2) {
    if (obj == null || typeof obj !== "object")
      return obj;
    if (depth <= 0)
      return Array.isArray(obj) ? `[Array(${obj.length})]` : "[Object]";
    const out = Array.isArray(obj) ? [] : {};
    for (const k of Object.keys(obj)) {
      const v = obj[k];
      if (SENSITIVE_KEYS.has(k)) {
        out[k] = typeof v === "string" ? maskString(v) : "***";
        continue;
      }
      out[k] = v != null && typeof v === "object" ? redact(v, depth - 1) : typeof v === "string" && v.length > 200 ? `${v.slice(0, 200)}…(${v.length})` : v;
    }
    return out;
  }
  function openGroup$1(label) {
    if (has$1(console.groupCollapsed))
      console.groupCollapsed(label);
    else
      formatAppLog("log", "at U3_api/ROC_api.ts:37", label);
  }
  function closeGroup$1() {
    if (has$1(console.groupEnd))
      console.groupEnd();
  }
  function withRocLogging(name, fn) {
    return async (req) => {
      const id = genReqId();
      const t0 = typeof performance !== "undefined" && has$1(performance == null ? void 0 : performance.now) ? performance.now() : Date.now();
      const title = `[ROC_api][${name}] #${id}`;
      try {
        openGroup$1(`${title} ▶ Request`);
        formatAppLog("log", "at U3_api/ROC_api.ts:47", "payload =", req !== void 0 ? redact(req) : "(none)");
        closeGroup$1();
        const res = await fn(req);
        const t1 = typeof performance !== "undefined" && has$1(performance == null ? void 0 : performance.now) ? performance.now() : Date.now();
        openGroup$1(`${title} ◀ Response (${(t1 - t0).toFixed(1)}ms)`);
        formatAppLog("log", "at U3_api/ROC_api.ts:50", "data    =", redact(res));
        closeGroup$1();
        return res;
      } catch (err) {
        const t1 = typeof performance !== "undefined" && has$1(performance == null ? void 0 : performance.now) ? performance.now() : Date.now();
        openGroup$1(`${title} ✖ Error (${(t1 - t0).toFixed(1)}ms)`);
        formatAppLog("error", "at U3_api/ROC_api.ts:54", "error   =", redact((err == null ? void 0 : err.response) || (err == null ? void 0 : err.data) || err));
        closeGroup$1();
        throw err;
      }
    };
  }
  const rocInit = withRocLogging(
    "Init",
    async (payload) => {
      const response = await getWithToast("/ROC", payload, { mode: "success" });
      return response;
    }
  );
  const rocCheck = withRocLogging(
    "Check",
    async (payload) => {
      formatAppLog("log", "at U3_api/ROC_api.ts:75", `/ROC/Check payload =`, JSON.stringify(payload));
      const response = await postWithToast("/ROC/Check", payload, { mode: "auto" });
      formatAppLog("log", "at U3_api/ROC_api.ts:77", ` Response:`, response);
      return response;
    }
  );
  const rocConnect = withRocLogging(
    "Connect",
    async (payload) => {
      formatAppLog("log", "at U3_api/ROC_api.ts:86", `/ROC/Connect payload =`, JSON.stringify(payload));
      const response = await postWithToast("/ROC/Connect", payload, { mode: "auto" });
      formatAppLog("log", "at U3_api/ROC_api.ts:88", ` Response:`, response);
      return response;
    }
  );
  const rocDisconnect = withRocLogging(
    "Disconnect",
    async (payload) => {
      formatAppLog("log", "at U3_api/ROC_api.ts:97", `/ROC/Disconnect payload =`, JSON.stringify(payload));
      const response = await postWithToast("/ROC/Disconnect", payload, { mode: "auto" });
      formatAppLog("log", "at U3_api/ROC_api.ts:99", ` Response:`, response);
      return response;
    }
  );
  const rocForget = withRocLogging(
    "Forget",
    async (payload) => {
      formatAppLog("log", "at U3_api/ROC_api.ts:108", `/ROC/Forget payload =`, JSON.stringify(payload));
      const response = await postWithToast("/ROC/Forget", payload, { mode: "auto" });
      formatAppLog("log", "at U3_api/ROC_api.ts:110", ` Response:`, response);
      return response;
    }
  );
  const rocEventProcess = withRocLogging(
    "EventProcess",
    async (payload) => {
      try {
        formatAppLog("log", "at U3_api/ROC_api.ts:120", `/ROC/EventProcess payload =`, JSON.stringify(payload));
        const response = await postWithToast("/ROC/EventProcess", payload, { mode: "error" });
        formatAppLog("log", "at U3_api/ROC_api.ts:122", ` Response:`, response);
        return response;
      } catch (error) {
        formatAppLog("error", "at U3_api/ROC_api.ts:125", `✖ Error`, error);
        throw error;
      }
    }
  );
  async function rocUpdateColor(payload) {
    const uniqueId = Math.random().toString(36).substring(2, 6);
    const trace = `[ROC_api][UpdateColor] #${uniqueId}`;
    try {
      formatAppLog("log", "at U3_api/ROC_api.ts:136", `${trace} ▶ Request`);
      formatAppLog("log", "at U3_api/ROC_api.ts:137", `payload =`, JSON.stringify(payload));
      const response = await postWithToast("/ROC/UpdateColor", payload, { mode: "auto" });
      formatAppLog("log", "at U3_api/ROC_api.ts:139", `${trace} ◀ Response`, response);
      return response;
    } catch (error) {
      formatAppLog("error", "at U3_api/ROC_api.ts:142", `${trace} ✖ Error`, error);
      throw error;
    }
  }
  const rocGetColors = withRocLogging(
    "GetColors",
    async (payload) => {
      const response = await getWithToast("/ROC/Colors", payload, { mode: "success" });
      return response;
    }
  );
  function getCurrentModuleFromPage() {
    const pages = getCurrentPages();
    if (!pages || pages.length === 0) {
      formatAppLog("warn", "at U7_utils/page_context.ts:17", '[PageContext] Could not get current pages, defaulting to "ROCApp"');
      return "ROCApp";
    }
    const currentPage = pages[pages.length - 1];
    const currentPageRoute = currentPage.route;
    formatAppLog("log", "at U7_utils/page_context.ts:25", `[PageContext] Current page route is: ${currentPageRoute}`);
    switch (currentPageRoute) {
      case "U1_pages/P_1":
        return "Home";
      case "U1_pages/P_4":
        return "Score";
      case "U1_pages/P_5":
        return "Setting";
      case "U1_pages/P_3":
        return "AutoBT";
      case "U1_pages/P_6":
        return "ManualBT";
      default:
        return "ROCApp";
    }
  }
  const _notifyEnabledByDevice = /* @__PURE__ */ new Map();
  const _notifSeqByDevice = /* @__PURE__ */ new Map();
  const _skipDisconnectApiFor = /* @__PURE__ */ new Set();
  const _audioCooldown = /* @__PURE__ */ new Map();
  const AUDIO_COOLDOWN_MS = 6e4;
  const PREFERRED_KEY = "rocPreferredSlots_v1";
  const RAW_TO_INPUT = {
    // 常见：主键/次键/功能键
    "01": "1",
    "1": "1",
    "02": "2",
    "2": "2",
    "03": "3",
    "3": "3",
    // 某些固件可能会送“0300”或“300”代表特定长按/功能
    "0300": "300",
    "300": "300"
  };
  function buildUploadScoreDto(gameStore) {
    var _a2, _b, _c, _d;
    const state = gameStore.$state;
    const getPlayerIdAtUiPos = (uiPos) => {
      const positionIndex = state[`pos${uiPos}`];
      return state.playerIdByPositionIndex[positionIndex] || null;
    };
    return {
      appID: "2154411f-a9a1-451e-9b92-d8db15037faf",
      // 【新增】这些字段以匹配 API 文档中的 schema
      gameNumber: 0,
      // 假设 gameNumber 为 0 或需要从别处获取
      funTimeID: useUserStore().userId || "0",
      eventID: 0,
      matchID: state.gameID,
      // 确保 matchID 属性存在
      rocGameID: state.gameID,
      funTimeID1: ((_a2 = getPlayerIdAtUiPos(1)) == null ? void 0 : _a2.toString()) || null,
      funTimeID2: ((_b = getPlayerIdAtUiPos(2)) == null ? void 0 : _b.toString()) || null,
      funTimeID3: ((_c = getPlayerIdAtUiPos(3)) == null ? void 0 : _c.toString()) || null,
      funTimeID4: ((_d = getPlayerIdAtUiPos(4)) == null ? void 0 : _d.toString()) || null,
      score12: state.score12.toString(),
      score34: state.score34.toString(),
      startTime: (/* @__PURE__ */ new Date()).toISOString(),
      endTime: (/* @__PURE__ */ new Date()).toISOString(),
      gpsLat: "0",
      gpsLng: "0",
      gameSequence: ""
    };
  }
  const _lastSubmitAt = /* @__PURE__ */ new Map();
  const DEBOUNCE_MS = 350;
  function passDebounce(deviceId) {
    const now2 = Date.now();
    const last = _lastSubmitAt.get(deviceId) || 0;
    if (now2 - last < DEBOUNCE_MS)
      return false;
    _lastSubmitAt.set(deviceId, now2);
    return true;
  }
  function parseRawSignalAlways(rawHex) {
    const r = String(rawHex || "").trim().toLowerCase();
    if (!r)
      return { type: "unknown" };
    if (r.startsWith("04")) {
      try {
        if (r.length >= 4) {
          const batteryHex = r.substring(2, 4);
          const batteryLevel = parseInt(batteryHex, 16);
          if (!Number.isNaN(batteryLevel) && batteryLevel >= 0 && batteryLevel <= 100) {
            return { type: "battery", level: batteryLevel };
          }
        }
      } catch {
      }
      return { type: "unknown" };
    }
    const norm = r.replace(/^0+/, "") || "0";
    if (RAW_TO_INPUT[norm])
      return { type: "score", input: RAW_TO_INPUT[norm] };
    const head2 = norm.slice(0, 2);
    if (RAW_TO_INPUT[head2])
      return { type: "score", input: RAW_TO_INPUT[head2] };
    return { type: "unknown" };
  }
  function loadPreferred() {
    try {
      const raw = uni.getStorageSync(PREFERRED_KEY);
      if (!raw)
        return /* @__PURE__ */ new Map();
      const obj = typeof raw === "string" ? JSON.parse(raw) : raw;
      return new Map(Object.entries(obj).map(([k, v]) => [k, Number(v)]));
    } catch {
      return /* @__PURE__ */ new Map();
    }
  }
  function savePreferred(map) {
    const obj = {};
    map.forEach((v, k) => obj[k] = v);
    uni.setStorageSync(PREFERRED_KEY, obj);
  }
  const _preferredSlotByMac = loadPreferred();
  function canonicalPositionOf(deviceId) {
    const store = useBluetoothStore();
    if (store.leftDevice.deviceId === deviceId)
      return 1;
    if (store.rightDevice.deviceId === deviceId)
      return 2;
    return null;
  }
  function pickPosition(deviceId) {
    const store = useBluetoothStore();
    const pref = _preferredSlotByMac.get(deviceId);
    if (pref === 1 && (!store.leftDevice.deviceId || store.leftDevice.deviceId === deviceId)) {
      return 1;
    }
    if (pref === 2 && (!store.rightDevice.deviceId || store.rightDevice.deviceId === deviceId)) {
      return 2;
    }
    if (!store.leftDevice.deviceId)
      return 1;
    if (!store.rightDevice.deviceId)
      return 2;
    return pref || 1;
  }
  function toHex(value) {
    if (!value)
      return "";
    return Array.from(new Uint8Array(value)).map((b) => b.toString(16).padStart(2, "0")).join("");
  }
  async function enableAllNotifyFor(deviceId) {
    if (!deviceId)
      return;
    if (_notifyEnabledByDevice.get(deviceId))
      return;
    const services = await new Promise((resolve, reject) => {
      uni.getBLEDeviceServices({
        deviceId,
        success: (r) => resolve(r.services || []),
        fail: reject
      });
    });
    for (const svc of services) {
      const serviceId = svc.uuid || svc.serviceId;
      if (!serviceId)
        continue;
      const chars = await new Promise((resolve) => {
        uni.getBLEDeviceCharacteristics({
          deviceId,
          serviceId,
          success: (r) => resolve(r.characteristics || []),
          fail: (err) => {
            formatAppLog("warn", "at U10_service/S_1/S_1_M_3_roc_bridge.ts:209", "[ROC Bridge] getBLEDeviceCharacteristics 失败:", serviceId, err);
            resolve([]);
          }
        });
      });
      for (const ch of chars) {
        const props = ch.properties || {};
        const characteristicId = ch.uuid || ch.characteristicId;
        if (props.notify && serviceId && characteristicId) {
          await new Promise((resolve) => {
            uni.notifyBLECharacteristicValueChange({
              deviceId,
              serviceId,
              characteristicId,
              state: true,
              success: () => {
                formatAppLog("log", "at U10_service/S_1/S_1_M_3_roc_bridge.ts:226", "[ROC Bridge] 通知已启用:", { deviceId, serviceId, characteristicId });
                resolve();
              },
              fail: (err) => {
                formatAppLog("warn", "at U10_service/S_1/S_1_M_3_roc_bridge.ts:230", "[ROC Bridge] 通知启用失败:", { deviceId, serviceId, characteristicId, err });
                resolve();
              }
            });
          });
        }
      }
    }
    _notifyEnabledByDevice.set(deviceId, true);
  }
  function handleAudioFromResponse(res) {
    var _a2;
    const gameStore = useP_7_store_3Store();
    const rawPlayAudio = (res == null ? void 0 : res.playAudio) ?? ((_a2 = res == null ? void 0 : res.data) == null ? void 0 : _a2.playAudio);
    const absPaths = resolveAudioPaths(rawPlayAudio, gameStore.currentVoice);
    if (absPaths.length > 0) {
      const now2 = Date.now();
      const filtered = absPaths.filter((p) => {
        const name = p.split("/").pop() || p;
        if (name.toLowerCase() === "batterylow.mp3") {
          const last = _audioCooldown.get(name) || 0;
          if (now2 - last < AUDIO_COOLDOWN_MS)
            return false;
          _audioCooldown.set(name, now2);
        }
        return true;
      });
      if (filtered.length > 0) {
        formatAppLog("log", "at U10_service/S_1/S_1_M_3_roc_bridge.ts:267", "[ROC Bridge] Enqueuing resolved audio paths:", filtered);
        gameStore.appendAudioSequence(filtered);
      }
    }
  }
  function isNotFoundUnlink(resOrErr) {
    var _a2, _b;
    const msg = String((resOrErr == null ? void 0 : resOrErr.message) ?? ((_a2 = resOrErr == null ? void 0 : resOrErr.data) == null ? void 0 : _a2.message) ?? "").toLowerCase();
    const status = Number((resOrErr == null ? void 0 : resOrErr.status) ?? ((_b = resOrErr == null ? void 0 : resOrErr.data) == null ? void 0 : _b.status) ?? NaN);
    return msg.includes("not found") || msg.includes("unlink") || status === -1;
  }
  async function callForgetOnce(deviceId, position, traceId) {
    var _a2, _b;
    const res = await rocForget({
      position,
      rocId: deviceId,
      _traceId: traceId,
      _traceKey: "post_roc_forget",
      _origin: { module: "src/U10_service/S_1/S_1_M_3_roc_bridge.ts", fn: "callForgetOnce" }
    });
    const status = Number(((_a2 = res == null ? void 0 : res.data) == null ? void 0 : _a2.status) ?? (res == null ? void 0 : res.status) ?? 0);
    if (status !== 0) {
      const err = new Error(((_b = res == null ? void 0 : res.data) == null ? void 0 : _b.message) ?? (res == null ? void 0 : res.message) ?? "Forget failed");
      err.status = status;
      err.positionTried = position;
      throw err;
    }
    return res;
  }
  async function forgetWithFallback(deviceId, hintedPos, traceId) {
    const canonical = canonicalPositionOf(deviceId);
    const first = canonical ?? hintedPos ?? _preferredSlotByMac.get(deviceId) ?? 1;
    try {
      const res = await callForgetOnce(deviceId, first, traceId);
      return { res, finalPos: first };
    } catch (e) {
      if (!isNotFoundUnlink(e))
        throw e;
      const alt = first === 1 ? 2 : 1;
      const res = await callForgetOnce(deviceId, alt, traceId);
      return { res, finalPos: alt };
    }
  }
  function ensureTraceId(traceKey, given) {
    return given || CICDReporter.getTrace(traceKey);
  }
  function metaOrigin(fn) {
    return { module: "src/U10_service/S_1/S_1_M_3_roc_bridge.ts", fn };
  }
  function reportRocBridgeError(context, err, extras) {
    const message = `[${context}] ${(err == null ? void 0 : err.message) || String(err)}${extras ? ` | extras=${safeJSONStringify(extras)}` : ""}`;
    void reportError({
      module: "src/U10_service/S_1/S_1_M_3_roc_bridge.ts",
      errorMessage: message,
      stackTrace: err == null ? void 0 : err.stack
    });
  }
  function safeJSONStringify(obj) {
    try {
      return JSON.stringify(obj);
    } catch {
      return "[Unserializable Extras]";
    }
  }
  function initializeRocBridge() {
    formatAppLog("log", "at U10_service/S_1/S_1_M_3_roc_bridge.ts:339", "[RocBridge] initialize...");
    eventBus.on("CMD:MANUAL_SCAN", () => {
      CICDReporter.newTrace("manual_scan");
    });
    eventBus.on("CMD:ROC_INIT", async (payload) => {
      const traceKey = "roc_init";
      const traceId = ensureTraceId(traceKey, payload == null ? void 0 : payload.traceId);
      try {
        formatAppLog("log", "at U10_service/S_1/S_1_M_3_roc_bridge.ts:354", "[RocBridge] CMD:ROC_INIT received");
        const tracePayload = {
          _traceId: traceId,
          _traceKey: "get_roc_init",
          _origin: metaOrigin("CMD:ROC_INIT")
        };
        const res = await rocInit(tracePayload);
        handleAudioFromResponse(res);
        eventBus.emit("EVT:ROC_INIT_DONE", { traceId, traceKey });
      } catch (err) {
        formatAppLog("error", "at U10_service/S_1/S_1_M_3_roc_bridge.ts:369", "[RocBridge] ROC init failed:", err);
        reportRocBridgeError("CMD:ROC_INIT", err, { traceKey, traceId });
        eventBus.emit("EVT:ROC_INIT_FAILED", { error: (err == null ? void 0 : err.message) || String(err), traceId, traceKey });
      }
    });
    eventBus.on("CMD:CHECK_DEVICE", async ({ device, traceId: t }) => {
      const traceKey = "roc_check";
      const traceId = ensureTraceId(traceKey, t);
      try {
        if (!(device == null ? void 0 : device.deviceId))
          throw new Error("CMD:CHECK_DEVICE missing device.deviceId");
        const posCanonical = canonicalPositionOf(device.deviceId);
        const position = posCanonical ?? pickPosition(device.deviceId);
        const res = await rocCheck({
          rocId: device.deviceId,
          position,
          _traceId: traceId,
          _traceKey: "post_roc_check",
          _origin: metaOrigin("CMD:CHECK_DEVICE")
        });
        handleAudioFromResponse(res);
        eventBus.emit("EVT:DEVICE_CHECK_SUCCESS", { ...res, position, traceId, traceKey });
      } catch (err) {
        formatAppLog("error", "at U10_service/S_1/S_1_M_3_roc_bridge.ts:396", "[RocBridge] Check failed:", err);
        reportRocBridgeError("CMD:CHECK_DEVICE", err, { traceKey, traceId, deviceId: device == null ? void 0 : device.deviceId });
        eventBus.emit("EVT:DEVICE_CHECK_FAILED", { error: (err == null ? void 0 : err.message) || String(err), traceId, traceKey });
      }
    });
    eventBus.on("CMD:FORGET_ROC", async ({ deviceId, position, traceId: t }) => {
      const traceKey = "roc_forget";
      const traceId = ensureTraceId(traceKey, t);
      try {
        if (!deviceId)
          throw new Error("CMD:FORGET_ROC 缺少 deviceId");
        const { res, finalPos } = await forgetWithFallback(deviceId, position, traceId);
        handleAudioFromResponse(res);
        _skipDisconnectApiFor.add(deviceId);
        await bleControl.disconnect(deviceId);
        const store = useBluetoothStore();
        store.clearDeviceSlot(deviceId);
        eventBus.emit("EVT:FORGET_DONE", { deviceId, position: finalPos, traceId, traceKey });
      } catch (err) {
        formatAppLog("error", "at U10_service/S_1/S_1_M_3_roc_bridge.ts:419", "[RocBridge] 忘记设备失败:", err);
        reportRocBridgeError("CMD:FORGET_ROC", err, { traceKey, traceId, deviceId, position });
        eventBus.emit("EVT:FORGET_FAILED", { deviceId, position, error: (err == null ? void 0 : err.message) || String(err), traceId, traceKey });
      }
    });
    eventBus.on("EVT:DEVICE_CONNECTED", async ({ deviceId, traceId: t }) => {
      const traceKey = "roc_connect";
      const traceId = ensureTraceId(traceKey, t);
      try {
        formatAppLog("log", "at U10_service/S_1/S_1_M_3_roc_bridge.ts:434", "[RocBridge] DEVICE_CONNECTED:", deviceId);
        await enableAllNotifyFor(deviceId);
        const posCanonical = canonicalPositionOf(deviceId);
        const position = posCanonical ?? pickPosition(deviceId);
        const payload = { position, rocId: deviceId };
        const res = await rocConnect({
          ...payload,
          _traceId: traceId,
          _traceKey: "post_roc_connect",
          _origin: metaOrigin("EVT:DEVICE_CONNECTED")
        });
        handleAudioFromResponse(res);
        const data = (res == null ? void 0 : res.data) || res || {};
        const serverPos = Number(data.position ?? position);
        const codeFromSrv = String(data.colorCode ?? data.teamName ?? "").replace(/\s+Team$/i, "").trim();
        const teamFromSrv = String(data.teamName ?? `${codeFromSrv} Team`);
        const store = useBluetoothStore();
        if (serverPos === 1) {
          store.setDeviceColor(1, codeFromSrv);
          store.selectLeftTeam(teamFromSrv);
        } else if (serverPos === 2) {
          store.setDeviceColor(2, codeFromSrv);
          store.selectRightTeam(teamFromSrv);
        }
        formatAppLog("log", "at U10_service/S_1/S_1_M_3_roc_bridge.ts:462", `[RocBridge] Sync color from connect: pos=${serverPos}, colorCode=${codeFromSrv}`);
        _preferredSlotByMac.set(deviceId, serverPos);
        savePreferred(_preferredSlotByMac);
      } catch (err) {
        formatAppLog("error", "at U10_service/S_1/S_1_M_3_roc_bridge.ts:467", "[RocBridge] Connect flow failed:", err);
        reportRocBridgeError("EVT:DEVICE_CONNECTED", err, { traceKey, traceId, deviceId });
      }
    });
    eventBus.on("EVT:DEVICE_DISCONNECTED", async ({ deviceId, traceId: t }) => {
      const traceKey = "roc_disconnect";
      const traceId = ensureTraceId(traceKey, t);
      try {
        formatAppLog("log", "at U10_service/S_1/S_1_M_3_roc_bridge.ts:477", "[RocBridge] DEVICE_DISCONNECTED:", deviceId);
        if (_skipDisconnectApiFor.has(deviceId)) {
          _skipDisconnectApiFor.delete(deviceId);
          _notifyEnabledByDevice.delete(deviceId);
          _notifSeqByDevice.delete(deviceId);
          return;
        }
        const posCanonical = canonicalPositionOf(deviceId);
        const position = posCanonical ?? _preferredSlotByMac.get(deviceId) ?? 1;
        const payload = { position, rocId: deviceId };
        const res = await rocDisconnect({
          ...payload,
          _traceId: traceId,
          _traceKey: "post_roc_disconnect",
          _origin: metaOrigin("EVT:DEVICE_DISCONNECTED")
        });
        handleAudioFromResponse(res);
        _notifyEnabledByDevice.delete(deviceId);
        _notifSeqByDevice.delete(deviceId);
      } catch (err) {
        formatAppLog("error", "at U10_service/S_1/S_1_M_3_roc_bridge.ts:501", "[RocBridge] 断开流程失败:", err);
        reportRocBridgeError("EVT:DEVICE_DISCONNECTED", err, { traceKey, traceId, deviceId });
      }
    });
    eventBus.on("CMD:PROCESS_BLE_NOTIFICATION", async ({ deviceId, value, traceId }) => {
      const gameStore = useP_7_store_3Store();
      try {
        const rawHex = toHex(value);
        if (!rawHex)
          return;
        const parsed = parseRawSignalAlways(rawHex);
        let pos = canonicalPositionOf(deviceId);
        if (!pos) {
          pos = pickPosition(deviceId);
          formatAppLog("warn", "at U10_service/S_1/S_1_M_3_roc_bridge.ts:521", `[RocBridge] Device ${deviceId} not assigned yet, fallback pickPosition => index=${pos}`);
        }
        const gid = gameStore.gameID == null ? 0 : gameStore.gameID;
        const base = {
          fromModule: getCurrentModuleFromPage(),
          gameID: gid,
          inputCount: 0,
          index: pos,
          deviceId,
          // 原样带上
          rawHex
          // 原样带上
        };
        if (parsed.type === "battery") {
          const payload2 = {
            ...base,
            eventType: "battery",
            input: "",
            // 规范化输入对电池无意义，置空
            battery: parsed.level
          };
          formatAppLog("log", "at U10_service/S_1/S_1_M_3_roc_bridge.ts:544", "[RocBridge] (BATTERY) ▶ POST /ROC/EventProcess payload =", payload2);
          const res2 = await rocEventProcess({ ...payload2, _traceId: traceId, _traceKey: "post_roc_eventprocess", _origin: metaOrigin("CMD:PROCESS_BLE_NOTIFICATION") });
          formatAppLog("log", "at U10_service/S_1/S_1_M_3_roc_bridge.ts:546", "[RocBridge] (BATTERY) ◀ Response =", res2);
          if (pos === 1)
            gameStore.mergeLocalState({ team1BatteryLevel: parsed.level });
          else
            gameStore.mergeLocalState({ team2BatteryLevel: parsed.level });
          handleAudioFromResponse(res2);
          const biz2 = res2 ?? {};
          const updateItem2 = String(biz2.UpdateItem ?? biz2.updateItem ?? "").toLowerCase();
          if (updateItem2 === "roc") {
            const r = biz2.roC_Update ?? biz2.roc_Update ?? biz2.roc_update ?? biz2.roc;
            if (r && typeof r.index === "number" && typeof r.battery === "number") {
              if (r.index === 1)
                gameStore.mergeLocalState({ team1BatteryLevel: r.battery });
              else if (r.index === 2)
                gameStore.mergeLocalState({ team2BatteryLevel: r.battery });
            }
          }
          return;
        }
        if (parsed.type === "score") {
          if (!passDebounce(deviceId))
            return;
          const payload2 = {
            ...base,
            eventType: "score",
            input: parsed.input
          };
          formatAppLog("log", "at U10_service/S_1/S_1_M_3_roc_bridge.ts:575", "[RocBridge] (SCORE) ▶ POST /ROC/EventProcess payload =", payload2);
          const res2 = await rocEventProcess({ ...payload2, _traceId: traceId, _traceKey: "post_roc_eventprocess", _origin: metaOrigin("CMD:PROCESS_BLE_NOTIFICATION") });
          formatAppLog("log", "at U10_service/S_1/S_1_M_3_roc_bridge.ts:577", "[RocBridge] (SCORE) ◀ Response =", res2);
          handleAudioFromResponse(res2);
          const biz2 = res2 ?? {};
          const updateItem2 = String(biz2.UpdateItem ?? biz2.updateItem ?? "").toLowerCase();
          if (updateItem2 === "game") {
            const g = biz2.game_Update ?? biz2.game_update ?? biz2.game;
            if (g) {
              gameStore.updateGameState(g);
              if (g.gameID && g.gameID > 0) {
                const uploadDto = buildUploadScoreDto(gameStore);
                try {
                  const uploadResponse = await uploadScore(uploadDto);
                  formatAppLog("log", "at U10_service/S_1/S_1_M_3_roc_bridge.ts:590", "[RocBridge] Score uploaded successfully, server response:", uploadResponse);
                } catch (e) {
                  formatAppLog("error", "at U10_service/S_1/S_1_M_3_roc_bridge.ts:592", "[RocBridge] Failed to upload score:", e);
                }
              }
            }
          } else if (updateItem2 === "roc") {
            const r = biz2.roC_Update ?? biz2.roc_Update ?? biz2.roc_update ?? biz2.roc;
            if (r && typeof r.index === "number" && typeof r.battery === "number") {
              if (r.index === 1)
                gameStore.mergeLocalState({ team1BatteryLevel: r.battery });
              else if (r.index === 2)
                gameStore.mergeLocalState({ team2BatteryLevel: r.battery });
            }
          }
          return;
        }
        const payload = {
          ...base,
          eventType: "unknown",
          input: ""
          // 未知帧不提供规范化输入
        };
        formatAppLog("log", "at U10_service/S_1/S_1_M_3_roc_bridge.ts:613", "[RocBridge] (UNKNOWN) ▶ POST /ROC/EventProcess payload =", payload);
        const res = await rocEventProcess({ ...payload, _traceId: traceId, _traceKey: "post_roc_eventprocess", _origin: metaOrigin("CMD:PROCESS_BLE_NOTIFICATION") });
        formatAppLog("log", "at U10_service/S_1/S_1_M_3_roc_bridge.ts:615", "[RocBridge] (UNKNOWN) ◀ Response =", res);
        handleAudioFromResponse(res);
        const biz = res ?? {};
        const updateItem = String(biz.UpdateItem ?? biz.updateItem ?? "").toLowerCase();
        if (updateItem === "game") {
          const g = biz.game_Update ?? biz.game_update ?? biz.game;
          if (g)
            gameStore.updateGameState(g);
        } else if (updateItem === "roc") {
          const r = biz.roC_Update ?? biz.roc_Update ?? biz.roc_update ?? biz.roc;
          if (r && typeof r.index === "number" && typeof r.battery === "number") {
            if (r.index === 1)
              gameStore.mergeLocalState({ team1BatteryLevel: r.battery });
            else if (r.index === 2)
              gameStore.mergeLocalState({ team2BatteryLevel: r.battery });
          }
        }
      } catch (err) {
        formatAppLog("error", "at U10_service/S_1/S_1_M_3_roc_bridge.ts:631", "[RocBridge] Error processing BLE notification:", err);
        reportRocBridgeError("CMD:PROCESS_BLE_NOTIFICATION", err, { deviceId, traceId });
      }
    });
    eventBus.on("CMD:FETCH_COLOR_CONFIG", async (p) => {
      const traceKey = "roc_colors";
      const traceId = ensureTraceId(traceKey, p == null ? void 0 : p.traceId);
      try {
        formatAppLog("log", "at U10_service/S_1/S_1_M_3_roc_bridge.ts:644", "[RocBridge] CMD:FETCH_COLOR_CONFIG received");
        const payload = {
          _traceId: traceId,
          _traceKey: "get_roc_colors",
          _origin: metaOrigin("CMD:FETCH_COLOR_CONFIG")
        };
        const response = await rocGetColors(payload);
        formatAppLog("log", "at U10_service/S_1/S_1_M_3_roc_bridge.ts:651", "[RocBridge] Color:", response);
        const businessData = (response == null ? void 0 : response.data) ? response.data : response;
        if (businessData && businessData.status === 0) {
          const availableColorsRaw = Array.isArray(businessData.colors) ? businessData.colors : [];
          const formattedColors = availableColorsRaw.map((c) => ({
            colorId: c.color_ID ?? c.colorId ?? c.id,
            colorCode: c.colorCode ?? c.code,
            colorName: c.colorName ?? c.name
          })).filter((c) => c.colorId && c.colorCode && c.colorName);
          const store = useBluetoothStore();
          store.setAvailableColors(formattedColors);
          eventBus.emit("EVT:COLOR_CONFIG_FETCHED", { colors: store.availableColors, traceId, traceKey });
          formatAppLog("log", "at U10_service/S_1/S_1_M_3_roc_bridge.ts:666", "[RocBridge] Available colors fetched and store updated.");
        } else {
          const errorMessage = (businessData == null ? void 0 : businessData.message) || "Failed to fetch color config from API";
          throw new Error(errorMessage);
        }
      } catch (err) {
        formatAppLog("error", "at U10_service/S_1/S_1_M_3_roc_bridge.ts:672", "[RocBridge] Fetching color config failed:", err);
        reportRocBridgeError("CMD:FETCH_COLOR_CONFIG", err, { traceKey, traceId });
        eventBus.emit("EVT:COLOR_CONFIG_FETCHED", { colors: [], traceId, traceKey });
      }
    });
    eventBus.on("CMD:UPDATE_TEAM_COLOR", async ({ position, colorCode, traceId: t }) => {
      const traceKey = "roc_color_update";
      const traceId = ensureTraceId(traceKey, t);
      try {
        const clean = String(colorCode).replace(/\s+Team$/i, "").trim();
        const res = await rocUpdateColor({
          position,
          colorCode,
          _traceId: traceId,
          _traceKey: "post_roc_updatecolor",
          _origin: metaOrigin("CMD:UPDATE_TEAM_COLOR")
        });
        const biz = (res == null ? void 0 : res.data) ?? res;
        const status = Number((biz == null ? void 0 : biz.status) ?? -1);
        const message = (biz == null ? void 0 : biz.message) ?? "Update color failed on backend";
        if (status !== 0)
          throw new Error(message);
        const serverPos = Number((biz == null ? void 0 : biz.position) ?? position);
        const serverCode = String((biz == null ? void 0 : biz.colorCode) ?? clean).replace(/\s+Team$/i, "").trim();
        const store = useBluetoothStore();
        const teamName = `${serverCode} Team`;
        if (serverPos === 1) {
          store.setDeviceColor(1, serverCode);
          store.selectLeftTeam(teamName);
        } else {
          store.setDeviceColor(2, serverCode);
          store.selectRightTeam(teamName);
        }
        formatAppLog("log", "at U10_service/S_1/S_1_M_3_roc_bridge.ts:711", `[RocBridge] Color updated OK: pos=${serverPos}, colorCode=${serverCode}`);
        handleAudioFromResponse(res);
        eventBus.emit("EVT:COLOR_UPDATE_SUCCESS", { position: serverPos, colorCode: serverCode, traceId, traceKey });
      } catch (err) {
        formatAppLog("error", "at U10_service/S_1/S_1_M_3_roc_bridge.ts:715", `[RocBridge] Updating color for position ${position} failed:`, err);
        reportRocBridgeError("CMD:UPDATE_TEAM_COLOR", err, { traceKey, traceId, position, colorCode });
        eventBus.emit("EVT:COLOR_UPDATE_FAILED", { position, error: err.message || String(err), traceId, traceKey });
      }
    });
    formatAppLog("log", "at U10_service/S_1/S_1_M_3_roc_bridge.ts:721", "[RocBridge] ready.");
  }
  async function bootBluetoothService() {
    formatAppLog("log", "at U10_service/S_1/S_1_M_0_boot.ts:18", "[Boot] (entered) bootBluetoothService called");
    formatAppLog("log", "at U10_service/S_1/S_1_M_0_boot.ts:19", "[Boot] Starting Bluetooth Service boot sequence...");
    try {
      await bleControl.initialize();
      formatAppLog("log", "at U10_service/S_1/S_1_M_0_boot.ts:22", "[Boot] Bluetooth native listeners initialized.");
      initializeStoreConnector();
      initializeRocBridge();
      eventBus.emit("CMD:START_AUTO_CONNECT");
    } catch (error) {
      formatAppLog("error", "at U10_service/S_1/S_1_M_0_boot.ts:29", "[Boot] Failed to initialize bluetooth service core.", error);
    }
  }
  function useAutoLogin() {
    const userStore2 = useUserStore();
    const execute = async () => {
      try {
        if (!userStore2.authToken && !userStore2.refreshToken) {
          formatAppLog("log", "at U2_components/P_1/P_1_C_17/auto_login_control.ts:16", "[AutoLogin] No local token/refresh token. Skip FastLogin.");
          return;
        }
        formatAppLog("log", "at U2_components/P_1/P_1_C_17/auto_login_control.ts:20", "[AutoLogin] Performing fast login API call...");
        const response = await fastLogin({
          authToken: userStore2.authToken || void 0,
          userID: userStore2.userId || void 0
        });
        if (response.authToken) {
          const displayName = [response.fName, response.lName].filter(Boolean).join(" ").trim() || "";
          formatAppLog("log", "at U2_components/P_1/P_1_C_17/auto_login_control.ts:32", "[AutoLogin] Fast login successful. Updating user store.");
          userStore2.setLoggedInUser({
            authToken: response.authToken,
            userId: String(response.userID ?? "").trim(),
            userName: displayName,
            // 新增：把 FastLogin 的姓名形态也存入 store（便于 UI 选择性使用）
            firstName: response.fName || "",
            lastName: response.lName || "",
            displayAs: response.displayAs || displayName,
            // 新增：记录最近一次 FastLogin 结果（便于诊断/埋点）
            lastFastLoginStatus: typeof response.status === "number" ? response.status : null,
            lastFastLoginMessage: response.message ?? null,
            // 如果你有角色控制，这里仍保底
            userRoles: userStore2.userRoles.length ? userStore2.userRoles : ["user"]
          });
        } else {
          throw new Error(response.message || "Fast login failed: No auth token returned.");
        }
      } catch (error) {
        formatAppLog("error", "at U2_components/P_1/P_1_C_17/auto_login_control.ts:55", "[AutoLogin] An error occurred during fast login:", (error == null ? void 0 : error.message) || error);
      }
    };
    return { execute };
  }
  async function checkAppVersion(payload) {
    formatAppLog("log", "at U3_api/App_api.ts:16", "[App_api] Calling /App/CheckAppVersion with:", payload);
    const response = await postWithToast("/App/CheckAppVersion", payload, { mode: "success" });
    return response;
  }
  async function initializeApp() {
    formatAppLog("log", "at U7_utils/app_boot.ts:16", "[AppBoot] Starting application initialization...");
    try {
      formatAppLog("log", "at U7_utils/app_boot.ts:20", "[AppBoot] Checking app version...");
      checkAppVersion({ version: "1.0.0" }).then((response) => {
        if (response.status !== 0) {
          uni.showModal({
            title: "Update Available",
            content: response.message || "A new version is available.",
            showCancel: false
          });
        }
        formatAppLog("log", "at U7_utils/app_boot.ts:29", "[AppBoot] App version check complete.");
      }).catch((err) => {
        formatAppLog("warn", "at U7_utils/app_boot.ts:31", "[AppBoot] App version check failed, proceeding anyway:", err);
      });
      formatAppLog("log", "at U7_utils/app_boot.ts:35", "[AppBoot] Attempting to load user session from storage...");
      const userStore2 = useUserStore();
      userStore2.loadUserFromStorage();
      const hasLocalSession = !!userStore2.authToken && !!userStore2.userId;
      if (hasLocalSession) {
        formatAppLog("log", "at U7_utils/app_boot.ts:44", "[AppBoot] Session restored. Attempting fast login to refresh token...");
        await useAutoLogin().execute();
      } else {
        formatAppLog("log", "at U7_utils/app_boot.ts:47", "[AppBoot] No active session found. User is logged out.");
      }
    } catch (error) {
      formatAppLog("error", "at U7_utils/app_boot.ts:51", "[AppBoot] An error occurred during app initialization:", error);
    } finally {
      formatAppLog("log", "at U7_utils/app_boot.ts:53", "[AppBoot] Initialization complete. Showing main screen.");
    }
  }
  class AudioStoreAdapter {
    get gameStore() {
      return useP_7_store_3Store();
    }
    /**
     * 从 Store 中读取当前的语音包设置。
     * @returns 当前语音包名称 (e.g., "USM1")
     */
    getCurrentVoice() {
      return this.gameStore.currentVoice || "USM1";
    }
    /**
     * 更新 Store 中的可选语音列表。
     * @param voiceOptions - 从 index.json 解析出的新语音选项数组。
     */
    updateVoiceOptions(voiceOptions) {
      this.gameStore.updateGameState({ voiceOptions });
      formatAppLog("log", "at U10_service/S_2/S_2_M_2_U4_store.ts:30", "[S2_StoreAdapter] voiceOptions in gameStateStore updated:", voiceOptions);
    }
  }
  const audioStoreAdapter = new AudioStoreAdapter();
  class AudioPool {
    constructor(poolSize = 3) {
      this.poolSize = poolSize;
      this.pool = [];
      for (let i = 0; i < poolSize; i++) {
        const audio = uni.createInnerAudioContext();
        audio.autoplay = false;
        this.pool.push(audio);
      }
    }
    /**
     * 获取一个可用的音频实例
     */
    acquire() {
      if (this.pool.length > 0) {
        return this.pool.pop();
      }
      const audio = uni.createInnerAudioContext();
      audio.autoplay = false;
      return audio;
    }
    /**
     * 释放一个音频实例，将其归还到池中
     * 关键修复：先 stop，再把 src 清空，确保下次复用不会残留同一路径导致 onEnded 不触发
     */
    release(audioInstance) {
      try {
        audioInstance.stop();
        audioInstance.src = "";
      } catch (e) {
        formatAppLog("error", "at U10_service/S_2/S_2_M_1_control.ts:51", "清理音频实例错误:", e);
      }
      if (this.pool.length < this.poolSize) {
        this.pool.push(audioInstance);
      } else {
        audioInstance.destroy();
      }
    }
  }
  function playAudioSequence(audioPaths, { delay = 300, onComplete } = {}) {
    const queue = (audioPaths || []).map((s) => String(s || "").trim()).filter(Boolean);
    if (queue.length === 0)
      return;
    let cancelled = false;
    let currentIndex = 0;
    let currentAudioInstance = null;
    const pool = new AudioPool(3);
    let currentTimeout = null;
    let lastPlayedPath = "";
    let onCanplayHandler;
    let onEndedHandler;
    let onErrorHandler;
    const clearListeners = () => {
      try {
        currentAudioInstance.offCanplay(onCanplayHandler);
      } catch {
      }
      try {
        currentAudioInstance.offEnded(onEndedHandler);
      } catch {
      }
      try {
        currentAudioInstance.offError(onErrorHandler);
      } catch {
      }
    };
    const cancel2 = () => {
      cancelled = true;
      if (currentTimeout !== null)
        clearTimeout(currentTimeout);
      if (currentAudioInstance) {
        try {
          currentAudioInstance.stop();
        } catch {
        }
        clearListeners();
        pool.release(currentAudioInstance);
      }
      formatAppLog("log", "at U10_service/S_2/S_2_M_1_control.ts:105", "播放序列已取消");
    };
    const playNext = () => {
      if (cancelled)
        return;
      if (currentIndex >= queue.length) {
        formatAppLog("log", "at U10_service/S_2/S_2_M_1_control.ts:111", "所有音频播放完毕");
        onComplete == null ? void 0 : onComplete();
        return;
      }
      const currentPath = queue[currentIndex];
      if (currentPath === lastPlayedPath) {
        currentAudioInstance = uni.createInnerAudioContext();
        currentAudioInstance.autoplay = false;
      } else {
        currentAudioInstance = pool.acquire();
      }
      const lowerCandidate = (() => {
        const i = currentPath.lastIndexOf("/");
        if (i === -1)
          return currentPath.toLowerCase();
        return currentPath.slice(0, i + 1) + currentPath.slice(i + 1).toLowerCase();
      })();
      const fallbackCandidate = currentPath.replace(/\/(USM1|SPM1|USF1|SPF1)\//i, "/USM1/");
      let triedLower = false;
      let triedFallback = false;
      let finished = false;
      onCanplayHandler = () => {
        if (cancelled || finished)
          return;
        formatAppLog("log", "at U10_service/S_2/S_2_M_1_control.ts:141", "音频数据加载完毕，开始播放:", currentPath);
        currentTimeout = setTimeout(() => {
          if (!cancelled)
            currentAudioInstance.play();
        }, 50);
      };
      onEndedHandler = () => {
        if (finished)
          return;
        finished = true;
        formatAppLog("log", "at U10_service/S_2/S_2_M_1_control.ts:150", "音频播放结束:", currentPath);
        clearListeners();
        pool.release(currentAudioInstance);
        lastPlayedPath = currentPath;
        currentIndex++;
        currentTimeout = setTimeout(playNext, delay);
      };
      onErrorHandler = (err) => {
        if (finished)
          return;
        if (!triedLower && lowerCandidate !== currentPath) {
          triedLower = true;
          formatAppLog("warn", "at U10_service/S_2/S_2_M_1_control.ts:164", "播放失败，尝试小写重试 →", lowerCandidate, err);
          clearListeners();
          try {
            currentAudioInstance.stop();
          } catch {
          }
          currentAudioInstance.src = lowerCandidate;
          bindAndPlay();
          return;
        }
        if (!triedFallback && fallbackCandidate !== currentPath) {
          triedFallback = true;
          formatAppLog("warn", "at U10_service/S_2/S_2_M_1_control.ts:175", "播放失败，尝试回退 USM1 →", fallbackCandidate, err);
          clearListeners();
          try {
            currentAudioInstance.stop();
          } catch {
          }
          currentAudioInstance.src = fallbackCandidate;
          bindAndPlay();
          return;
        }
        finished = true;
        formatAppLog("error", "at U10_service/S_2/S_2_M_1_control.ts:185", "播放音频失败，已跳过:", currentPath, err);
        clearListeners();
        pool.release(currentAudioInstance);
        lastPlayedPath = currentPath;
        currentIndex++;
        currentTimeout = setTimeout(playNext, delay);
      };
      const bindAndPlay = () => {
        try {
          currentAudioInstance.offCanplay(onCanplayHandler);
        } catch {
        }
        try {
          currentAudioInstance.offEnded(onEndedHandler);
        } catch {
        }
        try {
          currentAudioInstance.offError(onErrorHandler);
        } catch {
        }
        currentAudioInstance.onCanplay(onCanplayHandler);
        currentAudioInstance.onEnded(onEndedHandler);
        currentAudioInstance.onError(onErrorHandler);
      };
      currentAudioInstance.src = currentPath;
      formatAppLog("log", "at U10_service/S_2/S_2_M_1_control.ts:206", "播放音频:", currentPath);
      bindAndPlay();
    };
    playNext();
    return { cancel: cancel2 };
  }
  const RESOURCE_API_URL = "https://pietest.funtimepb.com/v2/APP/CheckResourceVersion";
  const BACKEND_APP_ID_FALLBACK = "2154411f-a9a1-451e-9b92-d8db15037faf";
  function dumpJSON(name, val) {
    try {
      formatAppLog("log", "at U10_service/S_2/S_2_M_0_boot.ts:25", `${name}(JSON)=
` + JSON.stringify(val, null, 2));
    } catch {
      formatAppLog("log", "at U10_service/S_2/S_2_M_0_boot.ts:27", name + "=", val);
    }
  }
  function has(fn) {
    return typeof fn === "function";
  }
  function openGroup(label) {
    if (has(console.groupCollapsed))
      console.groupCollapsed(label);
    else
      formatAppLog("log", "at U10_service/S_2/S_2_M_0_boot.ts:31", label);
  }
  function closeGroup() {
    if (has(console.groupEnd))
      console.groupEnd();
  }
  function genTraceForResourceCheck() {
    var _a2;
    const traceKey = "post_app_checkresourceversion";
    try {
      const t = (_a2 = CICDReporter.getTrace) == null ? void 0 : _a2.call(CICDReporter, traceKey);
      if (t)
        return { traceKey, traceId: t };
    } catch {
    }
    const rand = Math.random().toString(36).slice(2, 6);
    const traceId = `${traceKey}-req_${rand}_${Date.now().toString(36)}`;
    return { traceKey, traceId };
  }
  function bootAudioService() {
    formatAppLog("log", "at U10_service/S_2/S_2_M_0_boot.ts:51", "[S2_Boot] Starting Audio Service boot sequence...");
    const gameStore = useP_7_store_3Store();
    const userStore2 = useUserStore();
    let currentAudioTask = void 0;
    vue.watch(
      () => gameStore.audioSequence,
      (newSequence, oldSequence) => {
        if (newSequence && newSequence.length > 0 && JSON.stringify(newSequence) !== JSON.stringify(oldSequence)) {
          formatAppLog("log", "at U10_service/S_2/S_2_M_0_boot.ts:62", "[S2_Boot] Detected audioSequence change, triggering audio control:", newSequence);
          if (currentAudioTask) {
            currentAudioTask.cancel();
          }
          currentAudioTask = playAudioSequence(newSequence, {
            onComplete: () => {
              formatAppLog("log", "at U10_service/S_2/S_2_M_0_boot.ts:70", "[S2_Boot] Audio task completed. Clearing task reference.");
              currentAudioTask = void 0;
              gameStore.clearAudioSequence();
            }
          });
        }
      },
      { deep: true }
    );
    formatAppLog("log", "at U10_service/S_2/S_2_M_0_boot.ts:79", "[S2_Boot] Audio service is now watching gameStateStore for changes.");
    vue.watch(
      () => userStore2.userId,
      (newUserId, oldUserId) => {
        if (newUserId && !oldUserId) {
          formatAppLog("log", "at U10_service/S_2/S_2_M_0_boot.ts:85", `[S2_Boot] User logged in with ID: ${newUserId}. Triggering resource check.`);
          checkAudioResources(newUserId);
        }
      },
      { immediate: true }
    );
  }
  async function checkAudioResources(funTimeID) {
    var _a2;
    if (!funTimeID) {
      formatAppLog("warn", "at U10_service/S_2/S_2_M_0_boot.ts:102", "[S2_Boot] checkAudioResources called without funTimeID. Skipping.");
      return;
    }
    let deviceId = BACKEND_APP_ID_FALLBACK;
    let platform = "H5";
    try {
      const sys = (_a2 = uni.getSystemInfoSync) == null ? void 0 : _a2.call(uni);
      deviceId = (sys == null ? void 0 : sys.deviceId) || BACKEND_APP_ID_FALLBACK;
      platform = (sys == null ? void 0 : sys.platform) ? String(sys.platform) : "H5";
    } catch {
      deviceId = BACKEND_APP_ID_FALLBACK;
      platform = "H5";
    }
    const userStore2 = useUserStore();
    const rawToken = userStore2.authToken || "";
    const userIdStr = userStore2.userId ? String(userStore2.userId) : "0";
    const bearer = rawToken ? rawToken.startsWith("Bearer ") ? rawToken : `Bearer ${rawToken}` : "";
    const { traceKey, traceId } = genTraceForResourceCheck();
    const currentVersion = uni.getStorageSync("audio_resource_version") || {
      resourceVersionID: 0,
      versionCode: ""
    };
    try {
      const headers = {
        "Content-Type": "application/json",
        "X-Device-ID": deviceId,
        "X-Platform": platform,
        "Authorization": bearer,
        // 可能为空字符串
        "AuthToken": rawToken,
        // 裸 token
        "X-Auth-Token": rawToken,
        // 裸 token（兼容后端）
        "X-User-ID": userIdStr,
        "X-Trace-Id": traceId
      };
      const requestData = {
        FunTimeID: funTimeID,
        currentResourceVersionID: currentVersion.resourceVersionID,
        currentVersionCode: currentVersion.versionCode,
        deviceId,
        // ★ 新增：Body 中也带 deviceId
        platform,
        // ★ 新增：Body 中也带 platform
        _traceId: traceId,
        // ★ 新增：trace 元数据（便于后端串联）
        _traceKey: traceKey,
        _origin: { module: "src/U10_service/S_2/S_2_M_0_boot.ts", fn: "checkAudioResources" }
      };
      const t0 = typeof performance !== "undefined" && typeof performance.now === "function" ? performance.now() : Date.now();
      const titleBase = `[ResourceCheck] POST /APP/CheckResourceVersion (traceId=${traceId})`;
      openGroup(`${titleBase} ▶ Request`);
      formatAppLog("log", "at U10_service/S_2/S_2_M_0_boot.ts:161", "URL    =", RESOURCE_API_URL);
      dumpJSON("HEADERS", headers);
      dumpJSON("BODY", requestData);
      closeGroup();
      const res = await uni.request({
        url: RESOURCE_API_URL,
        method: "POST",
        header: headers,
        data: requestData
      });
      const t1 = typeof performance !== "undefined" && typeof performance.now === "function" ? performance.now() : Date.now();
      const dur = (t1 - t0).toFixed(1);
      openGroup(`${titleBase} ◀ Response (${dur}ms)`);
      formatAppLog("log", "at U10_service/S_2/S_2_M_0_boot.ts:179", "status =", res.statusCode);
      dumpJSON("data", res.data);
      closeGroup();
      const data = res.data;
      try {
        const msgForToast = String((data == null ? void 0 : data.message) ?? "").trim();
        if (msgForToast) {
          uni.showToast({ title: msgForToast, icon: "none", duration: 2500 });
        }
      } catch {
      }
      if (res.statusCode >= 200 && res.statusCode < 300 && data && data.needDownload === "Y") {
        uni.showModal({
          title: "Update Tips",
          content: "A new voice resource pack has been found. Do you want to download it immediately?",
          success: (modalRes) => {
            if (modalRes.confirm) {
              formatAppLog("log", "at U10_service/S_2/S_2_M_0_boot.ts:200", "[S2_Boot] User confirmed download. Starting...");
              downloadAndUnzip(data);
            } else {
              formatAppLog("log", "at U10_service/S_2/S_2_M_0_boot.ts:203", "[S2_Boot] User cancelled download.");
            }
          }
        });
      } else {
        formatAppLog("log", "at U10_service/S_2/S_2_M_0_boot.ts:208", "[S2_Boot] Audio resources are up to date or no download needed.");
      }
    } catch (error) {
      try {
        const errMsg = (error == null ? void 0 : error.message) || "Failed to check audio resources";
        uni.showToast({ title: errMsg, icon: "none", duration: 2500 });
      } catch {
      }
      formatAppLog("error", "at U10_service/S_2/S_2_M_0_boot.ts:217", "[S2_Boot] Failed to check for audio resources:", error);
    }
  }
  async function downloadAndUnzip(resourceInfo) {
    try {
      uni.showLoading({ title: "正在下载资源..." });
      const { statusCode, tempFilePath } = await uni.downloadFile({
        url: resourceInfo.downloadUrl
      });
      if (statusCode !== 200)
        throw new Error(`Download failed: ${statusCode}`);
      formatAppLog("log", "at U10_service/S_2/S_2_M_0_boot.ts:228", "[S2_Boot] Download success 👉", tempFilePath);
      uni.showLoading({ title: "正在应用更新..." });
      const docPath = plus.io.convertLocalFileSystemURL("_doc/");
      const targetPath = `${docPath}static/audio/`;
      await ensureDirRecursive("static/audio");
      await new Promise((resolve, reject) => {
        plus.zip.decompress(
          tempFilePath,
          targetPath,
          () => {
            formatAppLog("log", "at U10_service/S_2/S_2_M_0_boot.ts:239", "[S2_Boot] Unzip success 👉", targetPath);
            resolve();
          },
          (err) => {
            formatAppLog("error", "at U10_service/S_2/S_2_M_0_boot.ts:240", "[S2_Boot] Unzip failed", err);
            reject(err);
          }
        );
      });
      const indexEntry = await getFileEntry(`${targetPath}index.json`);
      const indexJson = await readAsText(indexEntry);
      const indexData = JSON.parse(indexJson);
      if (indexData == null ? void 0 : indexData.Voices) {
        audioStoreAdapter.updateVoiceOptions(indexData.Voices);
      }
      uni.setStorageSync("audio_resource_version", {
        resourceVersionID: resourceInfo.resourceVersionID,
        versionCode: resourceInfo.versionCode
      });
      uni.hideLoading();
      const readySound = `${targetPath}${audioStoreAdapter.getCurrentVoice()}/connected.mp3`;
      playAudioSequence([readySound]);
    } catch (err) {
      uni.hideLoading();
      uni.showToast({ title: "资源更新失败", icon: "none" });
      formatAppLog("error", "at U10_service/S_2/S_2_M_0_boot.ts:263", "[S2_Boot] Failed to download / unzip audio files:", err);
    }
  }
  function ensureDirRecursive(relativePath) {
    return new Promise((resolve, reject) => {
      const parts = relativePath.split("/").filter((p) => p);
      plus.io.resolveLocalFileSystemURL("_doc/", (rootEntry) => {
        let currentEntry = rootEntry;
        function createNextPart(index) {
          if (index >= parts.length) {
            resolve();
            return;
          }
          const part = parts[index];
          currentEntry.getDirectory(
            part,
            { create: true },
            (dirEntry) => {
              currentEntry = dirEntry;
              createNextPart(index + 1);
            },
            (err) => reject(new Error(`Failed to create directory ${part}: ${err.message}`))
          );
        }
        createNextPart(0);
      }, (err) => reject(new Error(`Failed to resolve _doc/ root: ${err.message}`)));
    });
  }
  function getFileEntry(filePath) {
    return new Promise((resolve, reject) => {
      plus.io.resolveLocalFileSystemURL(
        filePath,
        (entry) => resolve(entry),
        (err) => reject(new Error(`Resolve file entry error: ${err.message}`))
      );
    });
  }
  function readAsText(entry) {
    return new Promise((resolve, reject) => {
      entry.file((file) => {
        const reader = new plus.io.FileReader();
        reader.onloadend = (e) => resolve(e.target.result);
        reader.onerror = (e) => {
          var _a2;
          return reject(new Error(`File reader error: ${(_a2 = e.target.error) == null ? void 0 : _a2.message}`));
        };
        reader.readAsText(file, "utf-8");
      }, (err) => reject(new Error(`Get file error: ${err.message}`)));
    });
  }
  async function updateGpsLocation(payload) {
    formatAppLog("log", "at U3_api/GPS_api.ts:13", "[GPS_api] Calling /GPS/Update with:", payload);
    const response = await postWithToast("/GPS/Update", payload, { mode: "error" });
    return response;
  }
  function watchGameIdAndReportLocation() {
    const gameStore = useP_7_store_3Store();
    vue.watch(() => gameStore.gameID, (newId, oldId) => {
      formatAppLog("log", "at U10_service/S_3/S_3_M_1_control.ts:23", `[GPS Service] GameID changed from '${oldId}' to '${newId}'`);
      if (newId && newId !== 0 && newId !== oldId) {
        formatAppLog("log", "at U10_service/S_3/S_3_M_1_control.ts:26", "[GPS Service] New valid GameID detected. Attempting to get and report GPS location.");
        uni.getLocation({
          type: "wgs84",
          success: async (res) => {
            formatAppLog("log", "at U10_service/S_3/S_3_M_1_control.ts:31", `[GPS Service] Successfully retrieved location: Lat ${res.latitude}, Lng ${res.longitude}`);
            try {
              await updateGpsLocation({ lat: res.latitude, lng: res.longitude });
              formatAppLog("log", "at U10_service/S_3/S_3_M_1_control.ts:34", "[GPS Service] GPS location reported successfully.");
            } catch (error) {
              formatAppLog("error", "at U10_service/S_3/S_3_M_1_control.ts:36", "[GPS Service] Failed to report GPS location to API.", error);
              await reportError({
                module: "GPS_Service_ApiCall",
                errorMessage: error.message,
                stackTrace: error.stack
              });
            }
          },
          fail: async (err) => {
            formatAppLog("error", "at U10_service/S_3/S_3_M_1_control.ts:45", "[GPS Service] Failed to get GPS location from device.", err);
            await reportError({
              module: "GPS_Service_GetLocation",
              errorMessage: err.errMsg || "Failed to get location"
            });
          }
        });
      }
    }, { immediate: false });
  }
  function bootGpsService() {
    formatAppLog("log", "at U10_service/S_3/S_3_M_0_boot.ts:15", "[S3_Boot] Starting GPS Service boot sequence...");
    watchGameIdAndReportLocation();
    formatAppLog("log", "at U10_service/S_3/S_3_M_0_boot.ts:17", "[S3_Boot] GPS Service is now watching for GameID changes.");
  }
  const userForgetInProgress = /* @__PURE__ */ new Set();
  const userManualDisconnectInProgress = /* @__PURE__ */ new Set();
  const MANUAL_SCAN_TIMEOUT_MS = 5e3;
  const AUTOFILL_SCAN_TIMEOUT_MS = 4e3;
  const AUTOFILL_DELAY_MS = 200;
  let _scanTimer = null;
  let _forgetSuppressUntil = 0;
  let _manualDisconnectSuppress = false;
  function hasEmptySlot() {
    var _a2, _b;
    const store = useBluetoothStore();
    return !((_a2 = store.leftDevice) == null ? void 0 : _a2.deviceId) || !((_b = store.rightDevice) == null ? void 0 : _b.deviceId);
  }
  const bleMachine = createMachine({
    id: "bluetooth",
    types: {},
    initial: "idle",
    context: {
      error: null,
      discoveredDevices: {},
      lastScannedDevice: null,
      selectedDeviceId: null
    },
    // 顶层事件（全局可用）
    on: {
      // ★ 忘记/手动断开抑制窗口内，吞掉任何扫描（包括手动）
      MANUAL_SCAN: [
        { guard: "isScanSuppressed", actions: "logScanSuppressed" },
        { target: ".scanning" }
      ],
      DEVICE_CONNECTED: ".connected",
      // ★ 全局可用：任意时刻都能 Forget（即使不在 connected）
      FORGET: {
        actions: "requestForgetAction"
      },
      // ★ 全局可用：任意时刻都能 Disconnect（即使不在 connected）
      DISCONNECT: {
        actions: "requestDisconnectAction"
      },
      // ★ 全局接收后端 Forget 结果：不依赖当前状态
      FORGET_DONE: {
        actions: "logForgetDoneStayIdle"
      },
      FORGET_FAILED: {
        target: ".error",
        actions: "assignForgetError"
      },
      // ★ 断开分流：
      //   - 忘记触发的断开：保持 idle，不自动扫描
      //   - 手动断开触发的断开：保持 idle，不自动扫描
      //   - 其它情况：回 scanning 自动回连补槽
      DEVICE_DISCONNECTED: [
        {
          target: ".idle",
          guard: "disconnectedByUserForget",
          actions: ["clearUserForgetFlagFromEvent", "logDisconnectedStayIdle"]
        },
        {
          target: ".idle",
          guard: "disconnectedByUserManual",
          actions: ["clearUserManualFlagFromEvent", "logManualDisconnectedStayIdle"]
        },
        // 非手动断开：允许进入 scanning（此处不再额外判断抑制，因为抑制仅由“忘记/手动断开”产生，上面两条已拦截）
        { target: ".scanning" }
      ]
    },
    states: {
      idle: {
        entry: "stopScanAction",
        on: { START_AUTO_CONNECT: "initializing" }
      },
      initializing: {
        entry: "requestInitAction",
        // 5s 超时后，若仍在抑制期则留在 idle，否则进入扫描
        after: {
          5e3: [
            { guard: "isScanSuppressed", actions: "logScanSuppressed", target: "idle" },
            { target: "scanning" }
          ]
        },
        on: {
          // 初始化正常返回：同样遵守抑制
          ROC_INIT_DONE: [
            { guard: "isScanSuppressed", actions: "logScanSuppressed", target: "idle" },
            { target: "scanning" }
          ],
          ROC_INIT_FAILED: { target: "scanning", actions: "assignInitError" }
        }
      },
      // --- 嵌套扫描状态（active/checking），带 SCAN_TIMEOUT ---
      scanning: {
        initial: "active",
        states: {
          active: {
            entry: "startScanAction",
            exit: "stopScanAction",
            on: {
              DEVICE_DISCOVERED: { actions: "addDiscoveredDeviceAction", target: "checking" },
              CONNECT: {
                target: "checking",
                guard: "canConnect",
                actions: assign({
                  selectedDeviceId: ({ event, context }) => {
                    var _a2, _b;
                    return ((_a2 = event == null ? void 0 : event.data) == null ? void 0 : _a2.deviceId) ?? ((_b = context.lastScannedDevice) == null ? void 0 : _b.deviceId) ?? null;
                  },
                  // 同时更新 lastScannedDevice，因为 checking 状态依赖它
                  lastScannedDevice: ({ event, context }) => {
                    var _a2;
                    const deviceId = (_a2 = event == null ? void 0 : event.data) == null ? void 0 : _a2.deviceId;
                    return context.discoveredDevices[deviceId] || context.lastScannedDevice;
                  }
                })
              },
              SCAN_TIMEOUT: "#bluetooth.idle"
            }
          },
          checking: {
            entry: "requestDeviceCheckAction",
            on: {
              DEVICE_DISCOVERED: { actions: "addDiscoveredDeviceAction" },
              DEVICE_CHECK_SUCCESS: {
                target: "#bluetooth.connecting",
                guard: "canConnect",
                actions: assign({
                  selectedDeviceId: ({ context }) => {
                    var _a2;
                    return ((_a2 = context.lastScannedDevice) == null ? void 0 : _a2.deviceId) ?? null;
                  }
                })
              },
              DEVICE_CHECK_FAILED: { target: "active", actions: "assignCheckError" },
              SCAN_TIMEOUT: "#bluetooth.idle"
            }
          }
        }
      },
      connecting: {
        invoke: {
          src: "connectActor",
          input: ({ context }) => ({ deviceId: context.selectedDeviceId }),
          onDone: "connected",
          onError: {
            target: "scanning",
            actions: [
              "assignInvokeError",
              (ctx, evt) => formatAppLog(
                "error",
                "at U14_FSM/bleMachine.ts:185",
                "[BLE FSM] connect failed:",
                ctx.selectedDeviceId,
                (evt == null ? void 0 : evt.error) ?? evt
              )
            ]
          }
        }
      },
      connected: {
        entry: ["stopScanAction", "maybeScanForMore"],
        // 保留原有：若在 connected 下点自己的 DISCONNECT / FORGET，仍走老流程
        on: { DISCONNECT: "disconnecting", FORGET: "forgetting" }
      },
      disconnecting: {
        invoke: {
          src: (_ctx, evt) => {
            var _a2;
            const deviceId = (_a2 = evt == null ? void 0 : evt.data) == null ? void 0 : _a2.deviceId;
            if (!deviceId)
              return Promise.reject(new Error("[disconnectActor] input.deviceId is missing"));
            return bleControl.disconnect(deviceId);
          },
          onDone: "idle",
          onError: { target: "error", actions: "assignInvokeError" }
        }
      },
      forgetting: {
        entry: "requestForgetAction",
        on: {
          // 保持 idle，不清旗标；等待后续 DEVICE_DISCONNECTED 再清
          FORGET_DONE: { target: "idle", actions: "logForgetDoneStayIdle" },
          FORGET_FAILED: { target: "error", actions: "assignForgetError" }
        }
      },
      error: {
        on: { START_AUTO_CONNECT: "initializing" }
      }
    }
  });
  const machineWithImplementations = bleMachine.provide({
    actors: {
      connectActor: fromPromise(async ({ input }) => {
        var _a2;
        const deviceId = (_a2 = input == null ? void 0 : input.deviceId) == null ? void 0 : _a2.trim();
        if (!deviceId)
          throw new Error("[connectActor] deviceId missing (selectedDeviceId is null)");
        bleControl.stopScan();
        formatAppLog("log", "at U14_FSM/bleMachine.ts:234", "[BLE FSM] connecting -> createBLEConnection", deviceId);
        await bleControl.connect(deviceId);
        return { deviceId };
      })
    },
    guards: {
      // ★ 统一扫描抑制：忘记窗口内或手动断开抑制开启，则禁止任何扫描（包括手动）
      isScanSuppressed: () => {
        return Date.now() < _forgetSuppressUntil || _manualDisconnectSuppress === true;
      },
      // 忘记引发的断开
      disconnectedByUserForget: (_ctx, evt) => {
        var _a2;
        const id = ((_a2 = evt == null ? void 0 : evt.data) == null ? void 0 : _a2.deviceId) ?? (evt == null ? void 0 : evt.deviceId) ?? (evt == null ? void 0 : evt.data) ?? null;
        return !!(id && userForgetInProgress.has(String(id)));
      },
      // 手动断开发起的断开
      disconnectedByUserManual: (_ctx, evt) => {
        var _a2;
        const id = ((_a2 = evt == null ? void 0 : evt.data) == null ? void 0 : _a2.deviceId) ?? (evt == null ? void 0 : evt.deviceId) ?? (evt == null ? void 0 : evt.data) ?? null;
        return !!(id && userManualDisconnectInProgress.has(String(id)));
      },
      // 仅保证存在 deviceId（是否满槽由 Bridge 决定）
      canConnect: ({ context }) => {
        var _a2;
        return !!(((_a2 = context.lastScannedDevice) == null ? void 0 : _a2.deviceId) || context.selectedDeviceId);
      }
    },
    actions: {
      // --- 扫描控制 + Store 同步（带模式与定时器） ---
      startScanAction: (_ctx, evt) => {
        var _a2;
        const store = useBluetoothStore();
        store.setScanningState(true);
        const mode = ((_a2 = evt == null ? void 0 : evt.data) == null ? void 0 : _a2.mode) === "auto" ? "auto" : "manual";
        const timeout = mode === "manual" ? MANUAL_SCAN_TIMEOUT_MS : AUTOFILL_SCAN_TIMEOUT_MS;
        if (_scanTimer) {
          clearTimeout(_scanTimer);
          _scanTimer = null;
        }
        if (Date.now() < _forgetSuppressUntil || _manualDisconnectSuppress) {
          formatAppLog("log", "at U14_FSM/bleMachine.ts:285", `[BLE FSM] Auto-scan suppressed by forget/manual window. (${mode}) Stay idle.`);
          store.setScanningState(false);
          _actor == null ? void 0 : _actor.send({ type: "SCAN_TIMEOUT" });
          return;
        }
        formatAppLog("log", "at U14_FSM/bleMachine.ts:291", "[BLE Control] Starting device scan...");
        bleControl.startScan();
        _scanTimer = setTimeout(() => {
          _scanTimer = null;
          _actor == null ? void 0 : _actor.send({ type: "SCAN_TIMEOUT" });
        }, timeout);
        formatAppLog("log", "at U14_FSM/bleMachine.ts:299", `[BLE FSM] Scan started in ${mode} mode. Auto-timeout in ${timeout}ms`);
      },
      stopScanAction: () => {
        const store = useBluetoothStore();
        store.setScanningState(false);
        formatAppLog("log", "at U14_FSM/bleMachine.ts:305", "[BLE Control] Stopping device scan...");
        bleControl.stopScan();
        if (_scanTimer) {
          clearTimeout(_scanTimer);
          _scanTimer = null;
        }
      },
      // --- 后端初始化 ---
      requestInitAction: () => {
        formatAppLog("log", "at U14_FSM/bleMachine.ts:312", "[BLE FSM] request init -> CMD:ROC_INIT");
        eventBus.emit("CMD:ROC_INIT");
      },
      // --- 设备可连检查（交由桥处理） ---
      requestDeviceCheckAction: ({ context }) => {
        const device = context.lastScannedDevice;
        if (!(device == null ? void 0 : device.deviceId)) {
          formatAppLog("warn", "at U14_FSM/bleMachine.ts:320", "[BLE FSM] requestDeviceCheckAction: missing lastScannedDevice, back to active");
          _actor == null ? void 0 : _actor.send({ type: "SCAN_TIMEOUT" });
          return;
        }
        formatAppLog("log", "at U14_FSM/bleMachine.ts:324", "[BLE FSM] request check -> CMD:CHECK_DEVICE", device.deviceId);
        eventBus.emit("CMD:CHECK_DEVICE", { device });
      },
      // --- 忘记设备（交由桥处理 + 忘记抑制窗口） ---
      requestForgetAction: ({ event }) => {
        var _a2, _b;
        const deviceId = (_a2 = event == null ? void 0 : event.data) == null ? void 0 : _a2.deviceId;
        const position = (_b = event == null ? void 0 : event.data) == null ? void 0 : _b.position;
        if (!deviceId || typeof position !== "number") {
          formatAppLog("warn", "at U14_FSM/bleMachine.ts:333", "[BLE FSM] requestForgetAction: missing deviceId/position");
          return;
        }
        formatAppLog("log", "at U14_FSM/bleMachine.ts:336", "[BLE FSM] request forget -> CMD:FORGET_ROC", deviceId, position);
        userForgetInProgress.add(String(deviceId));
        _forgetSuppressUntil = Date.now() + 2e3;
        eventBus.emit("CMD:FORGET_ROC", { deviceId, position });
      },
      // --- 直接断开（全局可用，不依赖当前状态） ---
      requestDisconnectAction: (_ctx, evt) => {
        var _a2;
        const deviceId = (_a2 = evt == null ? void 0 : evt.data) == null ? void 0 : _a2.deviceId;
        if (!deviceId) {
          formatAppLog("warn", "at U14_FSM/bleMachine.ts:349", "[BLE FSM] requestDisconnectAction: missing deviceId");
          return;
        }
        formatAppLog("log", "at U14_FSM/bleMachine.ts:352", "[BLE FSM] direct disconnect -> bleControl.disconnect", deviceId);
        userManualDisconnectInProgress.add(String(deviceId));
        _manualDisconnectSuppress = true;
        bleControl.disconnect(deviceId).catch((e) => {
          formatAppLog("error", "at U14_FSM/bleMachine.ts:358", "[BLE FSM] direct disconnect failed:", (e == null ? void 0 : e.message) || e);
        });
      },
      // ★ 连接后如果有空槽，短暂延时后触发一次自动补槽扫描
      maybeScanForMore: () => {
        setTimeout(() => {
          if (Date.now() < _forgetSuppressUntil || _manualDisconnectSuppress) {
            formatAppLog("log", "at U14_FSM/bleMachine.ts:367", "[BLE FSM] Auto-scan suppressed (forget window or manual disconnect). Stay idle.");
            return;
          }
          if (hasEmptySlot()) {
            formatAppLog("log", "at U14_FSM/bleMachine.ts:371", "[BLE FSM] One slot empty. Auto scanning for another device...");
            eventBus.emit("CMD:MANUAL_SCAN", { mode: "auto" });
          }
        }, AUTOFILL_DELAY_MS);
      },
      // ★ 收到“断开”后（且由忘记触发）才清旗标
      clearUserForgetFlagFromEvent: (_ctx, evt) => {
        var _a2;
        const id = ((_a2 = evt == null ? void 0 : evt.data) == null ? void 0 : _a2.deviceId) ?? (evt == null ? void 0 : evt.deviceId) ?? (evt == null ? void 0 : evt.data) ?? null;
        if (id && userForgetInProgress.has(String(id))) {
          userForgetInProgress.delete(String(id));
        }
      },
      // ★ 收到“断开”后（且由手动断开发起）才清该设备的手动标记
      clearUserManualFlagFromEvent: (_ctx, evt) => {
        var _a2;
        const id = ((_a2 = evt == null ? void 0 : evt.data) == null ? void 0 : _a2.deviceId) ?? (evt == null ? void 0 : evt.deviceId) ?? (evt == null ? void 0 : evt.data) ?? null;
        if (id && userManualDisconnectInProgress.has(String(id))) {
          userManualDisconnectInProgress.delete(String(id));
        }
      },
      // --- 仅日志 ---
      logDisconnectedStayIdle: (_ctx, evt) => {
        var _a2;
        const id = ((_a2 = evt == null ? void 0 : evt.data) == null ? void 0 : _a2.deviceId) ?? (evt == null ? void 0 : evt.deviceId) ?? (evt == null ? void 0 : evt.data) ?? null;
        formatAppLog("log", "at U14_FSM/bleMachine.ts:408", "[BLE FSM] Device disconnected after user Forget. Stay idle, skip auto-scan.", id ?? "");
      },
      logManualDisconnectedStayIdle: (_ctx, evt) => {
        var _a2;
        const id = ((_a2 = evt == null ? void 0 : evt.data) == null ? void 0 : _a2.deviceId) ?? (evt == null ? void 0 : evt.deviceId) ?? (evt == null ? void 0 : evt.data) ?? null;
        formatAppLog("log", "at U14_FSM/bleMachine.ts:416", "[BLE FSM] Device disconnected by user manual action. Stay idle, skip auto-scan.", id ?? "");
      },
      logForgetDoneStayIdle: (_ctx, evt) => {
        var _a2;
        const id = ((_a2 = evt == null ? void 0 : evt.data) == null ? void 0 : _a2.deviceId) ?? (evt == null ? void 0 : evt.deviceId) ?? (evt == null ? void 0 : evt.data) ?? null;
        formatAppLog("log", "at U14_FSM/bleMachine.ts:424", "[BLE FSM] Forget done (user initiated). Stay idle (await DISCONNECTED).", id ?? "");
      },
      logScanSuppressed: (_ctx, evt) => {
        var _a2;
        const mode = ((_a2 = evt == null ? void 0 : evt.data) == null ? void 0 : _a2.mode) === "auto" ? "auto" : "manual";
        formatAppLog("log", "at U14_FSM/bleMachine.ts:428", `[BLE FSM] Auto-scan suppressed by forget/manual window. (${mode}) Stay idle.`);
      },
      // --- 统一错误赋值 ---
      assignInitError: assign({
        error: ({ event }) => {
          var _a2, _b, _c;
          return ((_a2 = event == null ? void 0 : event.data) == null ? void 0 : _a2.error) ?? ((_b = event == null ? void 0 : event.error) == null ? void 0 : _b.message) ?? ((_c = event == null ? void 0 : event.error) == null ? void 0 : _c.errMsg) ?? JSON.stringify(event);
        }
      }),
      assignCheckError: assign({
        error: ({ event }) => {
          var _a2, _b, _c;
          return ((_a2 = event == null ? void 0 : event.data) == null ? void 0 : _a2.error) ?? ((_b = event == null ? void 0 : event.error) == null ? void 0 : _b.message) ?? ((_c = event == null ? void 0 : event.error) == null ? void 0 : _c.errMsg) ?? JSON.stringify(event);
        }
      }),
      assignForgetError: assign({
        error: ({ event }) => {
          var _a2, _b, _c;
          return ((_a2 = event == null ? void 0 : event.data) == null ? void 0 : _a2.error) ?? ((_b = event == null ? void 0 : event.error) == null ? void 0 : _b.message) ?? ((_c = event == null ? void 0 : event.error) == null ? void 0 : _c.errMsg) ?? JSON.stringify(event);
        }
      }),
      assignInvokeError: assign({
        error: ({ event }) => {
          const e = event == null ? void 0 : event.error;
          return (e == null ? void 0 : e.message) || (e == null ? void 0 : e.errMsg) || JSON.stringify(e) || "Unknown error";
        }
      }),
      // --- 发现设备记录 ---
      addDiscoveredDeviceAction: assign({
        discoveredDevices: ({ context, event }) => {
          var _a2;
          const device = (_a2 = event == null ? void 0 : event.data) == null ? void 0 : _a2.device;
          if (!(device == null ? void 0 : device.deviceId)) {
            formatAppLog("warn", "at U14_FSM/bleMachine.ts:465", "[BLE FSM] DEVICE_DISCOVERED payload missing deviceId, dropped:", event == null ? void 0 : event.data);
            return context.discoveredDevices;
          }
          return { ...context.discoveredDevices, [device.deviceId]: device };
        },
        lastScannedDevice: ({ event }) => {
          var _a2;
          const device = ((_a2 = event == null ? void 0 : event.data) == null ? void 0 : _a2.device) ?? null;
          return (device == null ? void 0 : device.deviceId) ? device : null;
        }
      })
    }
  });
  let _actor = null;
  let _bridgeBound = false;
  let _stateSub = null;
  function startBleMachineBridge() {
    if (!_actor) {
      _actor = createActor(machineWithImplementations);
      _actor.start();
      formatAppLog("log", "at U14_FSM/bleMachine.ts:489", "[bleMachineBridge] BLE machine started with state:", _actor.getSnapshot().value);
      if (!_stateSub)
        _stateSub = _actor.subscribe((s) => formatAppLog("log", "at U14_FSM/bleMachine.ts:490", "[BLE FSM] state ->", s.value));
    }
    if (!_bridgeBound) {
      _bridgeBound = true;
      eventBus.on("CMD:START_AUTO_CONNECT", () => {
        formatAppLog("log", "at U14_FSM/bleMachine.ts:497", "[bleBridge] CMD:START_AUTO_CONNECT");
        _actor.send({ type: "START_AUTO_CONNECT" });
      });
      eventBus.on("CMD:MANUAL_SCAN", (payload) => {
        formatAppLog("log", "at U14_FSM/bleMachine.ts:501", "[bleBridge] CMD:MANUAL_SCAN");
        _actor.send({ type: "MANUAL_SCAN", data: payload ?? {} });
      });
      eventBus.on("CMD:CONNECT_DEVICE", ({ deviceId }) => {
        formatAppLog("log", "at U14_FSM/bleMachine.ts:505", "[bleBridge] CMD:CONNECT_DEVICE", deviceId);
        if (deviceId)
          _actor.send({ type: "CONNECT", data: { deviceId } });
      });
      eventBus.on("CMD:DISCONNECT_DEVICE", ({ deviceId }) => {
        formatAppLog("log", "at U14_FSM/bleMachine.ts:509", "[bleBridge] CMD:DISCONNECT_DEVICE", deviceId);
        if (deviceId)
          _actor.send({ type: "DISCONNECT", data: { deviceId } });
      });
      eventBus.on("CMD:FORGET_DEVICE", ({ deviceId, position }) => {
        formatAppLog("log", "at U14_FSM/bleMachine.ts:513", "[bleBridge] CMD:FORGET_DEVICE", deviceId, position);
        if (deviceId != null && typeof position === "number") {
          _actor.send({ type: "FORGET", data: { deviceId, position } });
        }
      });
      eventBus.on("EVT:DEVICE_DISCOVERED", (payload) => {
        const device = (payload == null ? void 0 : payload.device) ?? payload;
        if (device == null ? void 0 : device.deviceId)
          _actor.send({ type: "DEVICE_DISCOVERED", data: { device } });
      });
      eventBus.on("EVT:DEVICE_CONNECTED", ({ deviceId }) => {
        _actor.send({ type: "DEVICE_CONNECTED", data: { deviceId } });
      });
      eventBus.on("EVT:DEVICE_DISCONNECTED", ({ deviceId }) => {
        _actor.send({ type: "DEVICE_DISCONNECTED", data: { deviceId } });
      });
      eventBus.on("EVT:ROC_INIT_DONE", () => _actor.send({ type: "ROC_INIT_DONE" }));
      eventBus.on(
        "EVT:ROC_INIT_FAILED",
        ({ error }) => _actor.send({ type: "ROC_INIT_FAILED", data: { error } })
      );
      eventBus.on(
        "EVT:DEVICE_CHECK_SUCCESS",
        (dto) => _actor.send({ type: "DEVICE_CHECK_SUCCESS", data: dto })
      );
      eventBus.on(
        "EVT:DEVICE_CHECK_FAILED",
        ({ error }) => _actor.send({ type: "DEVICE_CHECK_FAILED", data: { error } })
      );
      eventBus.on("EVT:FORGET_DONE", ({ deviceId, position }) => {
        _actor.send({ type: "FORGET_DONE", data: { deviceId, position } });
      });
      eventBus.on("EVT:FORGET_FAILED", ({ deviceId, position, error }) => {
        _actor.send({ type: "FORGET_FAILED", data: { deviceId, position, error } });
      });
    }
    return _actor;
  }
  const _sfc_main = /* @__PURE__ */ vue.defineComponent({
    __name: "App",
    setup(__props, { expose: __expose }) {
      __expose();
      onLaunch(async () => {
        CICDReporter.setBase("http://127.0.0.1:8901");
        formatAppLog("log", "at App.vue:16", "App 已启动 (在 setup 中)");
        const bluetoothStore = useBluetoothStore();
        bluetoothStore.selfCorrectState();
        const bleActor = startBleMachineBridge();
        formatAppLog("log", "at App.vue:24", "BLE machine warm state:", bleActor.getSnapshot().value);
        await initializeApp();
        formatAppLog("log", "at App.vue:30", "[App] About to call bootBluetoothService()");
        bootBluetoothService();
        bootAudioService();
        bootGpsService();
      });
      onShow(() => {
        formatAppLog("log", "at App.vue:38", "App 已显示 (在 setup 中)");
      });
      onHide(() => {
        formatAppLog("log", "at App.vue:42", "App 已隐藏 (在 setup 中)");
      });
      const __returned__ = {};
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.createCommentVNode(" <BluetoothService /> ");
  }
  const App = /* @__PURE__ */ _export_sfc(_sfc_main, [["render", _sfc_render], ["__file", "C:/Users/Administrator/Desktop/0703/Pickleballtest0620/App.vue"]]);
  function createApp() {
    const app = vue.createVueApp(App);
    const pinia = createPinia();
    app.use(pinia);
    return { app };
  }
  const { app: __app__, Vuex: __Vuex__, Pinia: __Pinia__ } = createApp();
  uni.Vuex = __Vuex__;
  uni.Pinia = __Pinia__;
  __app__.provide("__globalStyles", __uniConfig.styles);
  __app__._component.mpType = "app";
  __app__._component.render = () => {
  };
  __app__.mount("#app");
})(Vue);
