# 项目设计文档 - 企业官网首页

## 1. 系统架构

```mermaid
flowchart TD
    A[用户访问] --> B[Nginx 反向代理]
    B --> C[Vue 3 前端应用]
    C --> D[静态资源 CDN]

    subgraph Frontend
        C --> E[首页 Hero Section]
        C --> F[功能特性区]
        C --> G[服务介绍区]
        C --> H[客户评价区]
        C --> I[页脚区域]
    end
```

## 2. 页面结构设计

### 2.1 首页模块划分

| 模块         | 描述                                  | 高度  |
| ------------ | ------------------------------------- | ----- |
| Navbar       | 固定导航栏，含 Logo + 菜单 + CTA 按钮 | 72px  |
| Hero         | 主视觉区，大标题 + 副标题 + 双按钮    | 100vh |
| Features     | 4 个功能卡片，图标 + 标题 + 描述      | auto  |
| Services     | 左右布局，图片 + 文字介绍             | auto  |
| Testimonials | 客户评价轮播卡片                      | auto  |
| CTA          | 行动召唤区，深色背景                  | auto  |
| Footer       | 多列链接 + 版权信息                   | auto  |

## 3. UI/UX 规范

### 3.1 色彩系统

| 用途          | 色值    | 说明           |
| ------------- | ------- | -------------- |
| Primary       | #2563EB | 主色调-科技蓝  |
| Primary Dark  | #1D4ED8 | 主色调深色     |
| Primary Light | #DBEAFE | 主色调浅色背景 |
| Secondary     | #10B981 | 辅助色-成功绿  |
| Dark          | #1F2937 | 深色文字       |
| Gray          | #6B7280 | 次要文字       |
| Light Gray    | #F3F4F6 | 浅色背景       |
| White         | #FFFFFF | 白色背景       |

### 3.2 字体规范

| 用途  | 字号            | 字重 |
| ----- | --------------- | ---- |
| H1    | 56px / 3.5rem   | 700  |
| H2    | 40px / 2.5rem   | 700  |
| H3    | 24px / 1.5rem   | 600  |
| Body  | 16px / 1rem     | 400  |
| Small | 14px / 0.875rem | 400  |

### 3.3 间距系统

- 基础单位: 8px
- 常用间距: 8px, 16px, 24px, 32px, 48px, 64px, 96px

### 3.4 圆角规范

| 元素   | 圆角 |
| ------ | ---- |
| 按钮   | 8px  |
| 卡片   | 16px |
| 输入框 | 8px  |
| 头像   | 50%  |

### 3.5 阴影规范

```css
--shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05);
--shadow-md: 0 4px 6px rgba(0, 0, 0, 0.1);
--shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.1);
--shadow-xl: 0 20px 25px rgba(0, 0, 0, 0.15);
```

## 4. 响应式断点

| 断点    | 宽度           | 说明     |
| ------- | -------------- | -------- |
| Mobile  | < 640px        | 单列布局 |
| Tablet  | 640px - 1024px | 双列布局 |
| Desktop | > 1024px       | 多列布局 |

## 5. 技术栈

- Vue 3 + Vite
- SCSS (CSS 预处理器)
- 纯 CSS 动画效果
- 响应式设计 (Mobile First)
