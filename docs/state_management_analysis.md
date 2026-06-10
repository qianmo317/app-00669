# TechFlow 落地页状态管理分析

> 分析对象：`frontend-user/src` 下的 Vue 3 `<script setup>` 落地页项目
> 分析时间：2026-06-10

## 1. 总览

整个项目是一个单页落地页，入口 [App.vue](file:///Users/lilixian/工作相关/AI/ai-apps-workspace/02.work%20session/session-gsb0608/gitlab%20source/app-00669/app-00669-summer/frontend-user/src/App.vue) 只负责拼装子组件，没有引入任何状态管理库（Pinia / Vuex 均未使用）。状态管理整体呈现「**双层结构**」：

- **组件局部状态**：每个 section 自己用 `ref` 维护私有 UI 状态（滚动、轮播、表单等），不对外暴露。
- **跨组件共享状态**：仅有一个 —— Toast 全局提示，通过 `composables/useToast.js` 中的**模块级单例 `ref`** 实现共享。

也就是说，这是一个「**多个孤岛 + 一个共享单例**」的状态拓扑，没有 props 链式透传，也没有 provide/inject。

```
┌─────────────────────────────────────────────────┐
│                    App.vue                      │
│  (无业务状态，只 useToast 拿 toastState/hideToast)│
└─────────────────────────────────────────────────┘
        │
        ├─ Navbar           [局部] isScrolled, isMenuOpen
        ├─ HeroSection      [局部] 无
        ├─ FeaturesSection  [局部] features 静态数据
        ├─ ServicesSection  [局部] services 静态数据
        ├─ TestimonialsSection [局部] currentSlide
        ├─ CtaSection       [局部] email, isLoading
        └─ FooterSection    [局部] 无
                │
                └──> useToast() ──> 模块级 toastState ref（全局单例）
                                          ↑
                                  Toast.vue 通过 props 接收
```

---

## 2. 组件级局部状态盘点

### 2.1 [Navbar.vue](file:///Users/lilixian/工作相关/AI/ai-apps-workspace/02.work%20session/session-gsb0608/gitlab%20source/app-00669/app-00669-summer/frontend-user/src/components/Navbar.vue)

| 状态 | 类型 | 来源 | 用途 |
| --- | --- | --- | --- |
| `isScrolled` | `ref(false)` | [Navbar.vue#L65](file:///Users/lilixian/工作相关/AI/ai-apps-workspace/02.work%20session/session-gsb0608/gitlab%20source/app-00669/app-00669-summer/frontend-user/src/components/Navbar.vue#L65) | 控制滚动后的样式切换（`.navbar--scrolled`） |
| `isMenuOpen` | `ref(false)` | [Navbar.vue#L66](file:///Users/lilixian/工作相关/AI/ai-apps-workspace/02.work%20session/session-gsb0608/gitlab%20source/app-00669/app-00669-summer/frontend-user/src/components/Navbar.vue#L66) | 控制移动端汉堡菜单的开关 |

**副作用**：
- 在 `onMounted` 中绑定 `window` 的 `scroll` 监听器，写入 `isScrolled`；`onUnmounted` 中解绑。
- `toggleMenu/closeMenu` 直接操作 `document.body.style.overflow`，**这是一处隐式的 DOM 状态修改**，它脱离 Vue 响应式系统，如果未来再有其他组件需要锁滚动（比如全屏模态框），会出现"谁后写谁覆盖"的竞争问题。

### 2.2 [HeroSection.vue](file:///Users/lilixian/工作相关/AI/ai-apps-workspace/02.work%20session/session-gsb0608/gitlab%20source/app-00669/app-00669-summer/frontend-user/src/components/HeroSection.vue)

无组件状态。完全是静态模板 + 两个调用 Toast 的事件处理器。

### 2.3 [FeaturesSection.vue](file:///Users/lilixian/工作相关/AI/ai-apps-workspace/02.work%20session/session-gsb0608/gitlab%20source/app-00669/app-00669-summer/frontend-user/src/components/FeaturesSection.vue)

| 数据 | 类型 | 备注 |
| --- | --- | --- |
| `features` | 普通常量数组 | 不是 `ref`，是写死的静态数据（4 个功能卡） |

无响应式 UI 状态。

### 2.4 [ServicesSection.vue](file:///Users/lilixian/工作相关/AI/ai-apps-workspace/02.work%20session/session-gsb0608/gitlab%20source/app-00669/app-00669-summer/frontend-user/src/components/ServicesSection.vue)

同 Features，仅有一个静态常量 `services`，无响应式状态。

### 2.5 [TestimonialsSection.vue](file:///Users/lilixian/工作相关/AI/ai-apps-workspace/02.work%20session/session-gsb0608/gitlab%20source/app-00669/app-00669-summer/frontend-user/src/components/TestimonialsSection.vue)

| 状态 | 类型 | 来源 | 用途 |
| --- | --- | --- | --- |
| `currentSlide` | `ref(0)` | [TestimonialsSection.vue#L84](file:///Users/lilixian/工作相关/AI/ai-apps-workspace/02.work%20session/session-gsb0608/gitlab%20source/app-00669/app-00669-summer/frontend-user/src/components/TestimonialsSection.vue#L84) | 轮播当前索引，驱动 `translateX` 与圆点高亮 |

操作方法：`prevSlide / nextSlide / goToSlide`，纯本地状态，自洽闭环，没有边界（如循环、自动播放）。

### 2.6 [CtaSection.vue](file:///Users/lilixian/工作相关/AI/ai-apps-workspace/02.work%20session/session-gsb0608/gitlab%20source/app-00669/app-00669-summer/frontend-user/src/components/CtaSection.vue)

| 状态 | 类型 | 来源 | 用途 |
| --- | --- | --- | --- |
| `email` | `ref('')` | [CtaSection.vue#L69](file:///Users/lilixian/工作相关/AI/ai-apps-workspace/02.work%20session/session-gsb0608/gitlab%20source/app-00669/app-00669-summer/frontend-user/src/components/CtaSection.vue#L69) | 表单 v-model 绑定 |
| `isLoading` | `ref(false)` | [CtaSection.vue#L70](file:///Users/lilixian/工作相关/AI/ai-apps-workspace/02.work%20session/session-gsb0608/gitlab%20source/app-00669/app-00669-summer/frontend-user/src/components/CtaSection.vue#L70) | 提交按钮的 loading/禁用态 |

`handleSubmit` 中通过 `await new Promise(setTimeout)` 模拟 1.5s 异步提交，用 `success/error` 上报结果。**没有错误状态字段**（如 `errorMessage`），错误反馈完全外包给 Toast。

### 2.7 [FooterSection.vue](file:///Users/lilixian/工作相关/AI/ai-apps-workspace/02.work%20session/session-gsb0608/gitlab%20source/app-00669/app-00669-summer/frontend-user/src/components/FooterSection.vue)

无状态，只有事件处理器调用 Toast。

### 2.8 [Toast.vue](file:///Users/lilixian/工作相关/AI/ai-apps-workspace/02.work%20session/session-gsb0608/gitlab%20source/app-00669/app-00669-summer/frontend-user/src/components/Toast.vue)

| 状态 | 类型 | 备注 |
| --- | --- | --- |
| `visible` | `ref(false)` | 组件**自己**的可见状态，与 `props.show` 不是一个东西 |

通过 `watch(props.show)` 把外部的 show 镜像进 `visible`，并启动 `setTimeout` 在 `duration` 后自动隐藏并 `emit('close')`。
这里有一个**双重真值源（double source of truth）问题**，下文会详细分析。

---

## 3. 全局共享状态：useToast

### 3.1 实现方式

[useToast.js](file:///Users/lilixian/工作相关/AI/ai-apps-workspace/02.work%20session/session-gsb0608/gitlab%20source/app-00669/app-00669-summer/frontend-user/src/composables/useToast.js) 用了**模块级 ref 单例模式**：

```js
// 模块作用域，import 时只执行一次
const toastState = ref({ show: false, message: '', type: 'info' })

export function useToast() {
  // 每次调用返回同一个 toastState 引用
  return { toastState, showToast, hideToast, success, error, info }
}
```

由于 `toastState` 定义在 `useToast` 函数之外、模块顶层，ES Module 的单例语义保证了所有 `import { useToast }` 的组件拿到的都是**同一个响应式对象**。这就形成了一个事实上的"全局 store"。

### 3.2 谁在写、谁在读

- **写方**（共 7 个调用点，全部通过 `success/error/info`）：
  - `Navbar`：`handleLogin` / `handleTrial` / `handlePricing`
  - `HeroSection`：`handleStart` / `handleDemo`
  - `FeaturesSection`：`handleLearnMore`
  - `ServicesSection`：`handleDetail`
  - `CtaSection`：`handleSubmit`（成功/失败）
  - `FooterSection`：`handleLink` / `handleSocial`
- **读方**：只有 [App.vue](file:///Users/lilixian/工作相关/AI/ai-apps-workspace/02.work%20session/session-gsb0608/gitlab%20source/app-00669/app-00669-summer/frontend-user/src/App.vue#L32) 一处，把 `toastState` 拆成 props 传给 `<Toast>`，把 `hideToast` 接到 `@close`。

### 3.3 隐藏的"双真值源"问题

链路是：

```
useToast.toastState.show  ──props──>  Toast.props.show  ──watch──>  Toast.visible
                ▲                                                        │
                │                                                        │
                └────── App.vue: hideToast() ◀──── emit('close') ◀──────┘
```

- `toastState.show` 是"业务侧应不应该显示"。
- `Toast.visible` 是"组件实际是否显示"。
- 二者通过 watch + emit 同步，但**只有上行方向（show: false→true）会真正同步**：watch 里只在 `val === true` 时设置 `visible.value = true`、起定时器；
- `setTimeout` 到点后组件自己把 `visible` 改成 `false`、emit('close')、外部 `hideToast` 把 `toastState.show` 改回 `false`。

潜在问题：
1. **3 秒内连续触发多次 toast**，第二次触发时 `toastState.show` 已经是 `true`，watch 不触发（值没变），新的 `message/type` 写入了但用户感知不到信息更新，且第一个 `setTimeout` 仍在跑，到点会把整个 toast 关掉，**第二条消息只显示了 1 次定时残余时间**。
2. **多个定时器堆叠**：每次 `showToast` 都会更新 `toastState`，watch 在 `props.show` 由 false 变 true 时新建 `setTimeout`；但只要 show 已经是 true 就不会清理旧 timer。如果先 hideToast 再立即 showToast，旧 timer 仍在内存里，可能提前关闭新 toast。
3. **没有队列**：同时只能展示一条；多条提示会互相覆盖。

### 3.4 优点

- 极轻量，没有引入 Pinia 的成本。
- API 设计直觉好（`success/error/info` 语义化），调用方零样板。
- 是整个项目唯一的"全局协议"，边界清晰。

---

## 4. 没有用到的东西

| 机制 | 是否使用 | 备注 |
| --- | --- | --- |
| `props` 跨组件传值 | ✗（业务侧）| 只有 App→Toast 这一处技术性 props |
| `emits` 子→父 | ✗（业务侧）| 只有 Toast→App 这一处技术性 emit |
| `provide / inject` | ✗ | 无依赖注入 |
| Pinia / Vuex | ✗ | `package.json` 未引入 |
| `localStorage / sessionStorage` | ✗ | 无任何持久化 |
| Vue Router | ✗ | 单页落地页，不需要 |
| URL query / hash | ✗ | 锚点跳转用原生 `<a href="#xxx">` |

---

## 5. 状态分类小结

按"作用域 × 是否响应式"四象限给项目状态分类：

|                  | 响应式 (`ref`) | 非响应式（普通常量） |
| ---------------- | -------------- | -------------------- |
| **组件局部**     | `isScrolled`、`isMenuOpen`、`currentSlide`、`email`、`isLoading`、`Toast.visible` | `features` 数组、`services` 数组、`testimonials` 数组、`logos` 数组 |
| **跨组件共享**   | `toastState`（模块级 ref 单例） | 无 |
| **DOM 隐式**     | —— | `document.body.style.overflow`（被 Navbar 直写） |

---

## 6. 评估与建议

### 6.1 评估

对一个静态落地页来说，当前架构 **基本是合理且足够轻的**：

- 静态展示数据写死成数组，没必要做成 store；
- 各 section 的 UI 状态彼此独立，不存在跨组件协调需求，不需要提升状态；
- 唯一真正"全局"的 Toast 用模块级 ref 是 Vue 3 中很常见的最简方案，省下了 Pinia 的引入成本。

### 6.2 可改进点（按性价比排序）

1. **Toast 队列化 / 去重**（高性价比）
   把 `toastState` 改成 `toasts: ref([])`，每次 push 一个带 id 的对象，组件渲染列表，每条独立计时。这样能解决「连续触发互相覆盖」「定时器残留」的问题，也只多 ~20 行代码。

2. **`document.body.style.overflow` 抽到 composable**（小成本）
   抽一个 `useBodyScrollLock()`，内部用引用计数避免多个组件同时锁滚动时互相覆盖。当前只有 Navbar 一处用，但只要再加一个全屏遮罩/弹窗就会出问题。

3. **Toast 组件的双真值源**（轻度异味）
   理论上 `Toast.vue` 的 `visible` 完全可以等同于 `props.show`，把定时器逻辑上移到 `useToast` 里，组件就变成纯 dumb component。当前实现可工作，但状态拆两层增加了心智负担。

4. **静态数据外置**（可选）
   `features/services/testimonials/logos` 都是常量数组，可以抽到 `src/data/*.js`，让组件文件更聚焦于视图。仅当后续要做多语言或后端取数时才有必要做。

5. **若未来要长大，再考虑 Pinia**
   触发条件（任一即可）：
   - 出现需要 2+ 组件读、2+ 组件写的非 Toast 业务状态；
   - 需要持久化用户偏好（深色模式、语言）；
   - 需要在路由切换间保留状态。
   现阶段引入 Pinia 是过度设计。

### 6.3 关于"用户描述与实际不符"的澄清

用户描述「所有组件都直接堆在 App.vue 里渲染」并不准确：实际上 [App.vue](file:///Users/lilixian/工作相关/AI/ai-apps-workspace/02.work%20session/session-gsb0608/gitlab%20source/app-00669/app-00669-summer/frontend-user/src/App.vue) 只是组合容器，每个 section 都是独立的 `.vue` 文件，自带模板/逻辑/样式。状态分布的描述（Navbar 滚动、轮播 currentSlide、CTA 表单、模块级 Toast）是准确的。

---

## 7. 一句话总结

> **本项目只有一个真正的"全局状态"——Toast 通知；其它一切 UI 状态都安静地待在自己组件里。** 这种"局部状态 + 单例 composable"组合是 Vue 3 落地页类项目的常见且合适的轻量解，主要风险点集中在 Toast 单例的并发竞态上。
