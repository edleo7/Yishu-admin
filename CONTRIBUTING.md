# 贡献指南

感谢您对易术科技管理后台项目的关注！我们欢迎任何形式的贡献。

## 如何贡献

### 报告问题

如果您发现了 bug 或有功能建议，请：

1. 检查 [Issues](../../issues) 中是否已有相关问题
2. 如果没有，请创建新的 Issue
3. 详细描述问题或建议，包括：
   - 问题描述
   - 复现步骤
   - 预期行为
   - 实际行为
   - 环境信息（操作系统、浏览器版本等）

### 提交代码

1. **Fork 本仓库**
2. **创建功能分支**
   ```bash
   git checkout -b feature/your-feature-name
   # 或
   git checkout -b fix/your-bug-fix
   ```

3. **提交更改**
   ```bash
   git add .
   git commit -m "feat: 添加新功能" # 或 "fix: 修复问题"
   ```

4. **推送分支**
   ```bash
   git push origin feature/your-feature-name
   ```

5. **创建 Pull Request**

## 开发规范

### 代码风格

- 使用 TypeScript 进行类型检查
- 遵循 ESLint 规则
- 使用 Prettier 格式化代码
- 组件使用函数式组件 + Hooks

### 提交信息规范

使用 [Conventional Commits](https://www.conventionalcommits.org/) 规范：

```
<type>(<scope>): <description>

[optional body]

[optional footer(s)]
```

类型说明：
- `feat`: 新功能
- `fix`: 修复问题
- `docs`: 文档更新
- `style`: 代码格式调整
- `refactor`: 代码重构
- `test`: 测试相关
- `chore`: 构建过程或辅助工具的变动

示例：
```
feat(auth): 添加用户登录功能
fix(api): 修复数据获取接口错误
docs(readme): 更新安装说明
```

### 分支命名规范

- `feature/功能名称`: 新功能开发
- `fix/问题描述`: 问题修复
- `hotfix/紧急修复`: 紧急修复
- `docs/文档更新`: 文档更新
- `refactor/重构内容`: 代码重构

### 代码审查

所有 Pull Request 都需要经过代码审查：

1. 确保代码符合项目规范
2. 确保所有测试通过
3. 确保文档已更新
4. 确保没有破坏性更改

## 开发环境设置

### 前置要求

- Node.js >= 16.0.0
- MongoDB >= 4.4.0
- Git

### 本地开发

1. **克隆仓库**
   ```bash
   git clone https://github.com/your-username/yishu-admin.git
   cd yishu-admin
   ```

2. **安装依赖**
   ```bash
   # 安装前端依赖
   npm install
   
   # 安装后端依赖
   cd backend
   npm install
   cd ..
   ```

3. **配置环境变量**
   ```bash
   cp backend/env.example backend/.env
   # 编辑 backend/.env 文件
   ```

4. **启动开发服务器**
   ```bash
   # 使用启动脚本
   ./start.sh  # Linux/Mac
   start.bat   # Windows
   
   # 或手动启动
   # 终端1: 启动后端
   cd backend && npm run dev
   
   # 终端2: 启动前端
   npm run dev
   ```

## 测试

### 运行测试

```bash
# 前端测试
npm test

# 后端测试
cd backend && npm test

# 类型检查
npm run type-check

# 代码检查
npm run lint
```

### 测试覆盖率

确保新代码有适当的测试覆盖率：

```bash
# 前端测试覆盖率
npm run test:coverage

# 后端测试覆盖率
cd backend && npm run test:coverage
```

## 文档

### 更新文档

- 代码更改时同步更新相关文档
- 使用 Markdown 格式
- 保持文档的准确性和时效性

### 文档结构

- `README.md`: 项目概述和快速开始
- `PORT_CONFIG.md`: 端口配置说明
- `backend/README.md`: 后端 API 文档
- `docs/`: 详细文档目录

## 发布流程

### 版本号规范

使用 [语义化版本](https://semver.org/lang/zh-CN/)：

- `MAJOR`: 不兼容的 API 修改
- `MINOR`: 向下兼容的功能性新增
- `PATCH`: 向下兼容的问题修正

### 发布步骤

1. 更新版本号
2. 更新 CHANGELOG.md
3. 创建 Release
4. 部署到生产环境

## 社区

### 获取帮助

- 查看 [Issues](../../issues) 中的常见问题
- 创建新的 Issue 提问
- 参与 [Discussions](../../discussions)

### 行为准则

请遵守我们的行为准则：

- 使用友好和包容的语言
- 尊重不同的观点和经验
- 优雅地接受建设性批评
- 关注对社区最有利的事情
- 对其他社区成员保持同理心

## 许可证

通过贡献代码，您同意您的贡献将在 MIT 许可证下发布。

## 联系方式

- 项目维护者：易术科技开发团队
- 邮箱：dev@yishu.com
- 官网：https://www.yishu.com

感谢您的贡献！🎉
