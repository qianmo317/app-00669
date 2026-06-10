# TechFlow Landing Page

现代化企业官网首页，采用 Vue 3 + Vite 构建，支持响应式设计。

## How to Run

### Docker 方式（推荐）

```bash
# 构建并启动
docker-compose up --build -d

# 查看日志
docker-compose logs -f

# 停止服务
docker-compose down
```

### 本地开发

```bash
cd frontend-user

# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build
```

## Services

| 服务          | 端口 | 描述         |
| ------------- | ---- | ------------ |
| frontend-user | 8081 | 企业官网首页 |

访问地址：http://localhost:8081

## 测试账号

本项目为纯静态首页，无需登录账号。

## 题目内容

**用户需求：** 生成一个企业官网首页 HTML 前端页面，实现响应式设计。

**实现内容：**

- 固定导航栏（Logo + 菜单 + CTA 按钮）
- Hero 主视觉区（大标题 + 副标题 + 双按钮 + 数据统计）
- 功能特性区（4 个功能卡片）
- 解决方案区（3 个服务介绍，左右交替布局）
- 客户评价区（轮播卡片 + 合作伙伴 Logo）
- CTA 行动召唤区（邮箱输入 + 注册按钮）
- 页脚区（多列链接 + 社交媒体 + 版权信息）

**技术特点：**

- Vue 3 Composition API
- SCSS 变量系统
- 响应式断点（Mobile / Tablet / Desktop）
- CSS 动画效果
- 语义化 HTML 结构
