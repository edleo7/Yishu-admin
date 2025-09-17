# 易术科技管理后台

基于 React + TypeScript + Arco Design 构建的现代化管理后台系统，用于管理易术科技官网及其子产品。

## 功能特性

### 🎯 核心功能
- **数据管理** - 连接真实数据库，支持数据表的增删改查
- **表单信息收集** - 用户管理、认证管理
- **平台数据检测** - 便于运维监控
- **增删改查数据库功能** - 完整的数据操作能力
- **功能维护** - 系统维护和管理工具

### 🛠 技术栈
- **前端框架**: React 18 + TypeScript
- **UI 组件库**: Arco Design
- **状态管理**: Zustand
- **数据获取**: React Query
- **路由管理**: React Router v6
- **构建工具**: Vite
- **图表库**: ECharts + Recharts
- **表单处理**: React Hook Form + Zod

### 📁 项目结构

```
src/
├── components/          # 组件
│   ├── layout/         # 布局组件
│   └── common/         # 通用组件
├── pages/              # 页面
│   ├── dashboard/      # 仪表盘
│   ├── user/           # 用户管理
│   ├── data/           # 数据管理
│   ├── form/           # 表单收集
│   ├── monitor/        # 系统监控
│   └── maintenance/    # 功能维护
├── services/           # API 服务
├── stores/             # 状态管理
├── types/              # 类型定义
├── utils/              # 工具函数
└── hooks/              # 自定义钩子
```

## 快速开始

### 环境要求
- Node.js >= 16.0.0
- npm >= 8.0.0 或 yarn >= 1.22.0
- MongoDB >= 4.4.0
- Redis >= 6.0.0 (可选)

### 端口配置
项目使用 5001-5005 端口范围：
- **5001**: 前端开发服务器
- **5002**: 后端 API 服务器
- **5003-5005**: 预留端口（数据库管理、文档服务等）

详细端口配置请参考 [PORT_CONFIG.md](./PORT_CONFIG.md)

### 1. 安装依赖

```bash
# 安装前端依赖
npm install

# 安装后端依赖
cd backend
npm install
cd ..
```

### 2. 配置环境变量

```bash
# 复制后端环境变量文件
cp backend/env.example backend/.env

# 编辑后端环境变量
# 修改 backend/.env 文件中的数据库连接等信息
```

### 3. 启动后端服务

```bash
cd backend

# 初始化管理员账户
npm run init-admin

# 启动后端服务
npm run dev
```

后端服务将在 http://localhost:5002 启动

### 4. 启动前端服务

```bash
# 在项目根目录
npm run dev
```

前端应用将在 http://localhost:5001 启动

### 5. 访问应用

打开浏览器访问 http://localhost:5001

默认管理员账户：
- 用户名: admin
- 密码: admin123456

**⚠️ 请在生产环境中及时修改默认密码！**

### 构建生产版本

```bash
# 构建前端
npm run build

# 预览构建结果
npm run preview
```

## 功能模块

### 1. 仪表盘
- 系统概览统计
- 用户增长趋势图表
- 数据表使用情况
- 系统性能指标
- 最近用户列表

### 2. 用户管理
- 用户列表管理
- 用户角色管理
- 权限管理
- 用户状态控制

### 3. 数据管理
- 数据表管理
- 数据记录操作
- 数据导入导出
- 字段管理

### 4. 表单收集
- 表单模板管理
- 表单提交记录
- 表单数据分析
- 自定义表单字段

### 5. 系统监控
- 监控概览
- 性能指标
- 系统日志
- 告警管理

### 6. 功能维护
- 数据备份
- 缓存管理
- 数据清理
- 系统设置

## 开发指南

### 代码规范
- 使用 TypeScript 进行类型检查
- 遵循 ESLint 规则
- 使用 Prettier 格式化代码
- 组件使用函数式组件 + Hooks

### 状态管理
- 使用 Zustand 进行全局状态管理
- 使用 React Query 进行服务端状态管理
- 本地状态使用 useState 和 useReducer

### API 接口
- 统一的 API 服务层
- 请求/响应拦截器
- 错误处理机制
- 类型安全的接口定义

### 样式规范
- 使用 Arco Design 组件库
- 支持主题切换（明暗模式）
- 响应式设计
- 自定义 CSS 变量

## 部署说明

### 环境变量
创建 `.env` 文件：

```env
VITE_API_BASE_URL=http://localhost:8080/api
VITE_APP_TITLE=易术科技管理后台
```

### 构建部署
```bash
# 构建生产版本
npm run build

# 部署到服务器
# 将 dist 目录上传到 Web 服务器
```

## 贡献指南

1. Fork 本仓库
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 创建 Pull Request

## 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情

## 联系方式

- 项目维护者：易术科技开发团队
- 邮箱：dev@yishu.com
- 官网：https://www.yishu.com
