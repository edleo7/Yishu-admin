# 易术科技管理后台 - 后端服务

基于 Node.js + Express + MongoDB 构建的后端 API 服务。

## 功能特性

- 🔐 JWT 身份认证
- 👥 用户管理（增删改查）
- 🛡️ 基于角色的权限控制
- 📊 数据管理 API
- 📝 表单收集 API
- 📈 系统监控 API
- 🔧 系统维护 API
- 📝 完整的日志记录
- 🚦 请求限流
- 🔒 安全中间件

## 技术栈

- **运行时**: Node.js
- **框架**: Express.js
- **数据库**: MongoDB + Mongoose
- **认证**: JWT (jsonwebtoken)
- **安全**: Helmet, CORS, bcryptjs
- **日志**: Winston
- **验证**: express-validator, Joi
- **限流**: express-rate-limit

## 快速开始

### 环境要求

- Node.js >= 16.0.0
- MongoDB >= 4.4.0
- Redis >= 6.0.0 (可选)

### 安装依赖

```bash
cd backend
npm install
```

### 环境配置

1. 复制环境变量文件：
```bash
cp env.example .env
```

2. 编辑 `.env` 文件，配置必要的环境变量：
```env
# 服务器配置
PORT=5002
NODE_ENV=development

# 数据库配置
MONGODB_URI=mongodb://localhost:27017/yishu_admin

# JWT 配置
JWT_SECRET=your-super-secret-jwt-key-here
JWT_EXPIRES_IN=7d
```

### 启动服务

```bash
# 开发模式
npm run dev

# 生产模式
npm start
```

### 初始化管理员账户

```bash
npm run init-admin
```

默认管理员账户：
- 用户名: admin
- 密码: admin123456

**⚠️ 请在生产环境中及时修改默认密码！**

## API 文档

### 认证相关

#### 用户登录
```
POST /api/auth/login
Content-Type: application/json

{
  "username": "admin",
  "password": "admin123456",
  "remember": false
}
```

#### 获取当前用户信息
```
GET /api/auth/me
Authorization: Bearer <token>
```

#### 刷新 Token
```
POST /api/auth/refresh
Authorization: Bearer <token>
```

#### 用户登出
```
POST /api/auth/logout
Authorization: Bearer <token>
```

#### 修改密码
```
POST /api/auth/change-password
Authorization: Bearer <token>
Content-Type: application/json

{
  "oldPassword": "oldpassword",
  "newPassword": "newpassword"
}
```

### 用户管理

#### 获取用户列表
```
GET /api/users?page=1&pageSize=10&search=admin&role=admin&status=active
Authorization: Bearer <token>
```

#### 获取用户详情
```
GET /api/users/:id
Authorization: Bearer <token>
```

#### 创建用户
```
POST /api/users
Authorization: Bearer <token>
Content-Type: application/json

{
  "username": "newuser",
  "email": "user@example.com",
  "password": "password123",
  "role": "editor",
  "phone": "13800138000"
}
```

#### 更新用户
```
PUT /api/users/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "email": "newemail@example.com",
  "role": "viewer",
  "status": "active"
}
```

#### 删除用户
```
DELETE /api/users/:id
Authorization: Bearer <token>
```

#### 批量删除用户
```
POST /api/users/batch-delete
Authorization: Bearer <token>
Content-Type: application/json

{
  "ids": ["id1", "id2", "id3"]
}
```

## 数据库模型

### User 模型

```javascript
{
  username: String,      // 用户名（唯一）
  email: String,         // 邮箱（唯一）
  password: String,      // 密码（加密）
  phone: String,         // 手机号
  avatar: String,        // 头像URL
  role: String,          // 角色：admin, editor, viewer
  status: String,        // 状态：active, inactive, banned
  lastLoginAt: Date,     // 最后登录时间
  loginAttempts: Number, // 登录尝试次数
  lockUntil: Date,       // 账户锁定时间
  createdAt: Date,       // 创建时间
  updatedAt: Date        // 更新时间
}
```

## 权限控制

### 角色权限

- **admin**: 所有权限
- **editor**: 数据管理、表单管理、监控查看
- **viewer**: 仅查看权限

### 中间件

- `auth`: 身份认证中间件
- `authorize(roles)`: 权限控制中间件

## 安全特性

- JWT Token 认证
- 密码加密存储（bcrypt）
- 登录失败锁定机制
- 请求频率限制
- CORS 跨域保护
- Helmet 安全头
- 输入验证和清理

## 日志记录

使用 Winston 进行日志记录：

- 错误日志：`logs/error.log`
- 综合日志：`logs/combined.log`
- 控制台输出（开发环境）

## 部署说明

### 生产环境配置

1. 设置环境变量：
```env
NODE_ENV=production
MONGODB_URI=mongodb://username:password@host:port/database
JWT_SECRET=your-production-secret-key
```

2. 使用 PM2 进程管理：
```bash
npm install -g pm2
pm2 start src/server.js --name "yishu-admin-api"
pm2 save
pm2 startup
```

3. 配置 Nginx 反向代理：
```nginx
server {
    listen 80;
    server_name api.yishu.com;
    
    location / {
        proxy_pass http://localhost:8080;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## 开发指南

### 代码结构

```
src/
├── config/         # 配置文件
├── controllers/    # 控制器
├── middleware/     # 中间件
├── models/         # 数据模型
├── routes/         # 路由
├── scripts/        # 脚本
└── utils/          # 工具函数
```

### 添加新功能

1. 在 `models/` 中定义数据模型
2. 在 `routes/` 中创建路由
3. 在 `controllers/` 中实现业务逻辑
4. 在 `middleware/` 中添加必要的中间件

### 测试

```bash
# 运行测试
npm test

# 运行测试并生成覆盖率报告
npm run test:coverage
```

## 许可证

MIT License
