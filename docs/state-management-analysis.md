# TechFlow 落地页 — 状态管理完整梳理

## 一、项目概览

本项目是一个 Vue 3 单页落地页（Landing Page），采用 `<script setup>` + Composition API 风格。所有 section 组件在 `App.vue` 中平铺渲染，没有使用 Pinia/Vuex 等状态管理库。状态管理呈现 **"局部 ref 自管 + 模块级 ref 全局共享"** 的混合模式。

### 文件结构

```
src/
├── App.vue                        # 根组件，组合所有 section + Toast
├── main.js                        # 入口，仅 createApp + mount
├── composables/
│   └── useToast.js                # 全局 Toast 状态（模块级 ref 单例）
├── components/
│   ├── Navbar.vue                 # 导航栏（滚动状态 + 移动端菜单）
│   ├── HeroSection.vue            # 首屏（无本地状态）
│   ├── FeaturesSection.vue        # 功能特性（无本地状态）
│   ├── ServicesSection.vue        # 解决方案（无本地状态）
│   ├── TestimonialsSection.vue    # 客户评价（轮播状态）
│   ├── CtaSection.vue             # 行动号召（表单状态）
│   ├── FooterSection.vue          # 页脚（无本地状态）
│   └── Toast.vue                  # Toast 展示组件
└── styles/
    ├── main.scss
    └── variables.scss
```

---

## 二、全局状态：Toast 通知系统

### 2.1 实现方式

`useToast.js` 采用 **模块级 ref 单例** 模式：

```js
// composables/useToast.js
import { ref } from "vue";

const toastState = ref({          // ← 模块顶层声明，所有 import 者共享同一引用
  show: false,
  message: "",
  type: "info",
});

export function useToast() {
  const showToast = (message, type = "info") => {
    toastState.value = { show: true, message, type };
  };
  const hideToast = () => {
    toastState.value.show = false;
  };
  // ...快捷方法
  return { toastState, showToast, hideToast, success, error, info };
}
```

**关键机制**：`toastState` 在模块顶层声明，ES Module 的静态特性保证无论多少个组件 `import` 该模块，`toastState` 只初始化一次，所有消费者共享同一个响应式引用。

### 2.2 数据流路径

```
任意组件调用 success()/error()/info()
       ↓
useToast.showToast() → 修改 toastState（模块级 ref）
       ↓
App.vue 读取 { toastState, hideToast } → 通过 props 传递给 Toast.vue
       ↓
Toast.vue 接收 props (show, message, type) → 渲染 → 自动关闭时 emit('close')
       ↓
App.vue 监听 @close → 调用 hideToast() → toastState.show = false
```

### 2.3 消费者清单

| 组件 | 调用的方法 | 用途 |
|------|-----------|------|
| `App.vue` | `toastState`, `hideToast` | 读取状态 + 传递给 Toast 组件 |
| `Navbar.vue` | `success`, `info` | 登录/试用/价格按钮反馈 |
| `HeroSection.vue` | `success`, `info` | 开始使用/演示按钮反馈 |
| `FeaturesSection.vue` | `info` | "了解更多"链接反馈 |
| `ServicesSection.vue` | `info` | "了解详情"按钮反馈 |
| `CtaSection.vue` | `success`, `error` | 表单提交成功/验证失败 |
| `FooterSection.vue` | `info` | 各链接点击反馈 |

### 2.4 Toast.vue 内部状态

`Toast.vue` 自身维护一个 `visible` ref，与 `show` prop 形成 **双层可见性控制**：

```js
// Toast.vue
const visible = ref(false)

watch(() => props.show, (val) => {
  if (val) {
    visible.value = true
    setTimeout(() => {
      visible.value = false
      emit('close')
    }, props.duration)
  }
}, { immediate: true })
```

- `show` prop（外部控制）：由 `toastState.show` 驱动
- `visible` ref（内部控制）：用于动画过渡，`show → true` 时设为 `true`，定时器到期后设为 `false` 并通知父组件

---

## 三、各组件局部状态详析

### 3.1 Navbar — 滚动 + 移动端菜单

| 状态 | 类型 | 初始值 | 用途 |
|------|------|--------|------|
| `isScrolled` | `ref<boolean>` | `false` | 页面滚动 > 20px 时切换导航栏背景样式 |
| `isMenuOpen` | `ref<boolean>` | `false` | 移动端汉堡菜单的展开/收起 |

**副作用**：

- `window.addEventListener('scroll', handleScroll)` — 在 `onMounted` 注册，`onUnmounted` 清除 ✅
- `document.body.style.overflow` — 菜单打开时设为 `'hidden'`，关闭时恢复为 `''` ⚠️（见问题分析）

**状态变更触发点**：

| 触发 | 状态变更 | 影响 |
|------|---------|------|
| 页面滚动 | `isScrolled` | CSS class `navbar--scrolled` 切换 |
| 点击汉堡按钮 | `isMenuOpen` 切换 | 菜单展开/收起 + body overflow |
| 点击菜单内链接/按钮 | `isMenuOpen = false` | 关闭菜单 + 恢复 body overflow |

### 3.2 HeroSection — 无本地状态

纯展示组件，无 `ref`/`reactive`。按钮点击直接调用 `useToast` 的方法。

### 3.3 FeaturesSection — 无本地状态

纯展示 + 静态数据。`features` 数组为模块级 `const`（非响应式），`handleLearnMore` 调用 `useToast.info()`。

### 3.4 ServicesSection — 无本地状态

同 FeaturesSection，`services` 为静态 `const`，`handleDetail` 调用 `useToast.info()`。

### 3.5 TestimonialsSection — 轮播状态

| 状态 | 类型 | 初始值 | 用途 |
|------|------|--------|------|
| `currentSlide` | `ref<number>` | `0` | 当前显示的轮播索引 |

**静态数据**：`testimonials`（3条评价）、`logos`（6个品牌）— 均为非响应式 `const`。

**状态变更触发点**：

| 触发 | 状态变更 | 影响 |
|------|---------|------|
| 点击左箭头 | `currentSlide--`（≥0） | 轮播左移 |
| 点击右箭头 | `currentSlide++`（< length） | 轮播右移 |
| 点击圆点 | `currentSlide = index` | 跳转指定页 |

**注意**：此组件是唯一一个 **不使用 Toast** 的交互组件。

### 3.6 CtaSection — 表单状态

| 状态 | 类型 | 初始值 | 用途 |
|------|------|--------|------|
| `email` | `ref<string>` | `''` | 邮箱输入框双向绑定 |
| `isLoading` | `ref<boolean>` | `false` | 提交按钮加载态 |

**状态变更流程**：

```
用户输入 → v-model 更新 email
点击提交 → handleSubmit()
  ├─ email 为空 → error('请输入邮箱') → return
  ├─ email 格式无效 → error('请输入有效邮箱') → return
  ├─ isLoading = true → 模拟 1.5s 请求 → isLoading = false → success('注册成功') → email = ''
```

**验证逻辑**：使用正则 `/^[^\s@]+@[^\s@]+\.[^\s@]+$/` 做基础邮箱格式校验。

### 3.7 FooterSection — 无本地状态

纯展示 + 链接点击反馈，所有交互均调用 `useToast.info()`。

---

## 四、状态分类总览

### 按作用域分类

| 类别 | 状态 | 所在位置 | 共享范围 |
|------|------|---------|---------|
| **全局共享** | `toastState`（show/message/type） | `useToast.js` 模块级 | 7 个组件 |
| **组件局部** | `isScrolled` | `Navbar.vue` | 仅 Navbar |
| **组件局部** | `isMenuOpen` | `Navbar.vue` | 仅 Navbar |
| **组件局部** | `currentSlide` | `TestimonialsSection.vue` | 仅 Testimonials |
| **组件局部** | `email` | `CtaSection.vue` | 仅 CTA |
| **组件局部** | `isLoading` | `CtaSection.vue` | 仅 CTA |
| **组件局部** | `visible` | `Toast.vue` | 仅 Toast |

### 按状态性质分类

| 性质 | 状态 | 说明 |
|------|------|------|
| **UI 交互状态** | `isScrolled`, `isMenuOpen`, `currentSlide`, `visible` | 纯前端 UI 控制，无业务含义 |
| **表单状态** | `email`, `isLoading` | 用户输入 + 提交状态 |
| **全局通知状态** | `toastState` | 跨组件消息传递 |

### 按数据来源分类

| 来源 | 数据 | 说明 |
|------|------|------|
| **硬编码常量** | `features`, `services`, `testimonials`, `logos` | 非响应式，直接写在组件中 |
| **用户交互产生** | `isScrolled`, `isMenuOpen`, `currentSlide`, `email`, `isLoading` | 运行时由用户行为驱动 |
| **跨组件传递** | `toastState` | 由任意组件写入，App.vue 读取并下发 |

---

## 五、问题与风险分析

### 5.1 🔴 Toast 状态架构冗余

**现状**：Toast 状态经历了 "模块级 ref → App.vue 中转 → props 传递 → Toast.vue 接收" 四层传递。

**问题**：
- App.vue 作为中转层，仅做 `toastState → props` 的桥接，自身不消费 Toast 状态
- `hideToast` 通过 `@close` 事件回传，形成 App.vue ↔ Toast.vue 的双向绑定
- 如果未来有更多全局组件（如 Modal、Drawer），App.vue 会膨胀为纯 props 中转站

**根因**：模块级 ref 已经是全局共享的，但 Toast 组件仍通过 props 接收数据，两种模式混用导致冗余。

### 5.2 🔴 Toast 定时器竞态

**现状**：`Toast.vue` 在 `watch` 回调中直接 `setTimeout`，没有清除上一次定时器。

```js
watch(() => props.show, (val) => {
  if (val) {
    visible.value = true
    setTimeout(() => {        // ← 每次 show 变 true 都新建定时器
      visible.value = false
      emit('close')
    }, props.duration)
  }
})
```

**问题**：如果用户在 3 秒内连续触发两次 Toast（如快速点击两个按钮），第一个定时器仍会执行，可能导致第二个 Toast 被提前关闭。

### 5.3 🟡 hideToast 不完整重置

**现状**：
```js
const hideToast = () => {
  toastState.value.show = false;   // 仅重置 show
};
```

**问题**：`message` 和 `type` 残留在 `toastState` 中。虽然当前不影响渲染（Toast 已隐藏），但如果未来有逻辑读取 `toastState.message` 做判断，可能产生误读。

### 5.4 🟡 Navbar 的 body overflow 副作用

**现状**：
```js
const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
  document.body.style.overflow = isMenuOpen.value ? 'hidden' : ''
}
```

**问题**：
- 直接操作 `document.body.style` 属于命令式 DOM 操作，与 Vue 声明式理念不一致
- 如果组件在菜单打开状态下被卸载（虽然当前场景不太可能），`overflow: hidden` 不会被清除，页面将无法滚动
- 没有在 `onUnmounted` 中做防御性清理

### 5.5 🟡 静态数据散落在组件中

**现状**：`features`、`services`、`testimonials`、`logos` 等业务数据直接硬编码在各自组件的 `<script setup>` 中。

**问题**：
- 数据与视图耦合，无法复用或集中管理
- 未来如果需要从 API 获取数据，需要大幅重构
- 相同数据无法跨组件共享（如 `services` 数据可能在其他页面复用）

### 5.6 🟢 CtaSection 缺少错误处理路径

**现状**：模拟的 API 调用只有成功路径，没有 `catch` 分支。

```js
await new Promise(resolve => setTimeout(resolve, 1500))
// 没有 try/catch，真实场景中网络错误会导致 isLoading 永远为 true
```

### 5.7 🟢 无跨组件状态协调

**现状**：Navbar 的 "免费试用" 按钮和 CtaSection 的表单是同一业务目标（引导注册），但两者完全独立，没有状态协调。

**潜在问题**：如果未来需要 "点击 Navbar 试用按钮 → 滚动到 CTA 区域 → 自动聚焦邮箱输入框"，当前架构无法实现（没有共享的滚动/聚焦信号）。

---

## 六、状态管理模式总结

### 当前模式

```
┌─────────────────────────────────────────────────────┐
│                    App.vue                          │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐         │
│  │ Navbar   │  │ Hero     │  │ Features │  ...    │
│  │ (local)  │  │ (none)   │  │ (none)   │         │
│  └──────────┘  └──────────┘  └──────────┘         │
│       ↕ useToast    ↕ useToast   ↕ useToast        │
│                                                     │
│  ┌──────────────────────────────────┐               │
│  │  useToast.js (模块级 ref 单例)    │               │
│  │  toastState ←── 所有组件写入     │               │
│  │  toastState ──→ App.vue 读取     │               │
│  └──────────────────────────────────┘               │
│       │                                             │
│       ↓ props + @close                              │
│  ┌──────────┐                                       │
│  │ Toast    │                                       │
│  │ (visible)│                                       │
│  └──────────┘                                       │
└─────────────────────────────────────────────────────┘
```

### 模式特征

| 维度 | 现状 | 评价 |
|------|------|------|
| **全局状态方案** | 模块级 ref 单例 | ✅ 轻量，适合小项目；⚠️ 无 devtools 支持，无状态快照 |
| **局部状态方案** | 组件内 ref | ✅ 符合 Vue 3 推荐，简单直接 |
| **状态共享方式** | composable 返回同一引用 | ✅ 巧妙利用 ES Module 特性 |
| **组件通信** | props down / events up | ✅ 标准 Vue 模式，但 Toast 场景下过于冗余 |
| **状态持久化** | 无 | 当前落地页不需要 |
| **异步状态管理** | 手动 isLoading + await | ⚠️ 缺少错误处理和竞态保护 |

---

## 七、改进建议

### 7.1 Toast 架构简化（推荐优先级：高）

将 Toast 组件改为自包含模式，直接在 `useToast` 中管理渲染，去掉 App.vue 的中转层：

```js
// composables/useToast.js（改进版思路）
import { ref } from 'vue'

const toastState = ref({ show: false, message: '', type: 'info' })
let timer = null

export function useToast() {
  const showToast = (message, type = 'info', duration = 3000) => {
    clearTimeout(timer)           // ← 清除上一次定时器
    toastState.value = { show: true, message, type }
    timer = setTimeout(() => {
      toastState.value.show = false
    }, duration)
  }
  // ...
}
```

Toast 组件直接在 App.vue 中通过 `useToast().toastState` 渲染，无需 props 传递。

### 7.2 定时器竞态修复（推荐优先级：高）

在 `useToast` 或 `Toast.vue` 中维护定时器引用，每次 `show` 前先 `clearTimeout`。

### 7.3 body overflow 防御性清理（推荐优先级：中）

```js
onUnmounted(() => {
  document.body.style.overflow = ''   // 防御性清理
})
```

### 7.4 数据层抽离（推荐优先级：中）

将静态数据提取到独立的数据文件或 composable 中：

```
src/
├── data/
│   ├── features.js
│   ├── services.js
│   └── testimonials.js
```

为未来 API 化预留接口。

### 7.5 跨组件交互支持（推荐优先级：低）

如果需要 Navbar → CtaSection 的联动，可新增 composable：

```js
// composables/useScrollTo.js
export function useScrollTo() {
  const scrollToCta = () => {
    document.getElementById('cta')?.scrollIntoView({ behavior: 'smooth' })
  }
  return { scrollToCta }
}
```

---

## 八、状态清单速查表

| 组件 | 状态名 | 类型 | 作用域 | 初始值 | 触发方式 |
|------|--------|------|--------|--------|---------|
| useToast.js | `toastState` | `ref<{show,message,type}>` | 全局 | `{show:false,message:'',type:'info'}` | 函数调用 |
| Navbar | `isScrolled` | `ref<boolean>` | 局部 | `false` | scroll 事件 |
| Navbar | `isMenuOpen` | `ref<boolean>` | 局部 | `false` | 用户点击 |
| Testimonials | `currentSlide` | `ref<number>` | 局部 | `0` | 用户点击 |
| CtaSection | `email` | `ref<string>` | 局部 | `''` | v-model 输入 |
| CtaSection | `isLoading` | `ref<boolean>` | 局部 | `false` | 表单提交 |
| Toast | `visible` | `ref<boolean>` | 局部 | `false` | watch show prop |
