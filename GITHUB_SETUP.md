# GitHub 仓库设置指南

## 创建 GitHub 仓库

### 1. 在 GitHub 上创建新仓库

1. 访问 [GitHub](https://github.com)
2. 点击右上角的 "+" 按钮，选择 "New repository"
3. 填写仓库信息：
   - **Repository name**: `yishu-admin` 或 `yishu-management-system`
   - **Description**: `易术科技管理后台系统 - 基于 React + Node.js 的现代化管理平台`
   - **Visibility**: 选择 Public 或 Private
   - **Initialize this repository with**: 不要勾选任何选项（我们已经有了本地仓库）

### 2. 连接本地仓库到 GitHub

```bash
# 添加远程仓库（替换 YOUR_USERNAME 为您的 GitHub 用户名）
git remote add origin https://github.com/YOUR_USERNAME/yishu-admin.git

# 推送代码到 GitHub
git push -u origin main
```

### 3. 设置仓库信息

在 GitHub 仓库页面进行以下设置：

#### 仓库描述
```
🏢 易术科技管理后台系统

基于 React + TypeScript + Node.js + MongoDB 构建的现代化管理后台平台，支持用户管理、数据管理、表单收集、系统监控等功能。

✨ 特性
- 🔐 JWT 身份认证
- 👥 用户权限管理
- 📊 数据可视化
- 📱 响应式设计
- 🎨 现代化 UI
- 🔧 完整开发工具链

🚀 技术栈
- 前端: React 18 + TypeScript + Vite + Arco Design
- 后端: Node.js + Express.js + MongoDB
- 状态管理: Zustand + React Query
- 端口: 5001-5005
```

#### 添加主题标签
```
admin-dashboard
react
typescript
nodejs
mongodb
management-system
yishu-tech
```

#### 设置仓库网站
如果部署了在线版本，可以在 Settings > Pages 中设置：
- 网站地址：`https://your-username.github.io/yishu-admin`

### 4. 创建 Issues 模板

创建 `.github/ISSUE_TEMPLATE/` 目录并添加模板：

#### Bug 报告模板
```markdown
---
name: Bug 报告
about: 创建一个 bug 报告来帮助我们改进
title: '[BUG] '
labels: bug
assignees: ''
---

**描述 Bug**
简洁明了地描述这个 bug。

**复现步骤**
复现这个行为的步骤：
1. 进入 '...'
2. 点击 '....'
3. 滚动到 '....'
4. 看到错误

**预期行为**
简洁明了地描述您期望发生什么。

**截图**
如果适用，添加截图来帮助解释您的问题。

**环境信息:**
 - 操作系统: [e.g. Windows, macOS, Linux]
 - 浏览器: [e.g. Chrome, Safari, Firefox]
 - 版本: [e.g. 22]

**额外信息**
添加任何其他关于问题的上下文信息。
```

#### 功能请求模板
```markdown
---
name: 功能请求
about: 为这个项目建议一个想法
title: '[FEATURE] '
labels: enhancement
assignees: ''
---

**您的功能请求是否与某个问题相关？请描述。**
简洁明了地描述问题是什么。例如：我总是很沮丧当 [...]

**描述您想要的解决方案**
简洁明了地描述您想要发生什么。

**描述您考虑过的替代方案**
简洁明了地描述您考虑过的任何替代解决方案或功能。

**额外信息**
添加任何其他关于功能请求的上下文或截图。
```

### 5. 创建 Pull Request 模板

创建 `.github/pull_request_template.md`：

```markdown
## 描述
简洁明了地描述这个 PR 的内容。

## 类型
- [ ] Bug 修复
- [ ] 新功能
- [ ] 文档更新
- [ ] 代码重构
- [ ] 性能优化
- [ ] 其他

## 测试
- [ ] 我已经测试了这个更改
- [ ] 我已经添加了测试来证明我的修复是有效的
- [ ] 新的和现有的单元测试都通过了我的更改

## 检查清单
- [ ] 我的代码遵循了项目的代码风格
- [ ] 我已经进行了自我代码审查
- [ ] 我已经注释了我的代码，特别是在难以理解的区域
- [ ] 我已经对相应的文档进行了更改
- [ ] 我的更改不会产生新的警告
- [ ] 我已经添加了证明我的修复有效或功能正常工作的测试
- [ ] 新的和现有的单元测试都通过了我的更改
```

### 6. 设置分支保护规则

在 Settings > Branches 中设置：

1. **Branch protection rule**
   - Branch name pattern: `main`
   - 启用 "Require a pull request before merging"
   - 启用 "Require status checks to pass before merging"
   - 启用 "Require branches to be up to date before merging"

2. **Status checks**
   - 添加 CI 检查（如果配置了 GitHub Actions）

### 7. 配置 GitHub Actions（可选）

创建 `.github/workflows/ci.yml`：

```yaml
name: CI

on:
  push:
    branches: [ main, develop ]
  pull_request:
    branches: [ main ]

jobs:
  test:
    runs-on: ubuntu-latest
    
    strategy:
      matrix:
        node-version: [16.x, 18.x]
    
    steps:
    - uses: actions/checkout@v3
    
    - name: Use Node.js ${{ matrix.node-version }}
      uses: actions/setup-node@v3
      with:
        node-version: ${{ matrix.node-version }}
        cache: 'npm'
    
    - name: Install dependencies
      run: |
        npm ci
        cd backend && npm ci
    
    - name: Run linter
      run: npm run lint
    
    - name: Run type check
      run: npm run type-check
    
    - name: Run tests
      run: npm test
```

### 8. 创建 Release

1. 在仓库页面点击 "Releases"
2. 点击 "Create a new release"
3. 填写版本信息：
   - **Tag version**: `v1.0.0`
   - **Release title**: `v1.0.0 - 初始版本发布`
   - **Description**: 从 CHANGELOG.md 复制内容

### 9. 设置仓库徽章

在 README.md 顶部添加徽章：

```markdown
![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Node Version](https://img.shields.io/badge/node-%3E%3D16.0.0-brightgreen.svg)
![React Version](https://img.shields.io/badge/react-18.2.0-blue.svg)
![TypeScript](https://img.shields.io/badge/typescript-4.9.3-blue.svg)
![Build Status](https://img.shields.io/badge/build-passing-brightgreen.svg)
```

### 10. 协作设置

1. **添加协作者**
   - Settings > Manage access > Invite a collaborator

2. **设置团队**
   - 创建团队并分配权限

3. **配置通知**
   - Settings > Notifications

## 常用 Git 命令

```bash
# 查看远程仓库
git remote -v

# 推送代码
git push origin main

# 拉取最新代码
git pull origin main

# 创建新分支
git checkout -b feature/new-feature

# 合并分支
git checkout main
git merge feature/new-feature

# 删除分支
git branch -d feature/new-feature
git push origin --delete feature/new-feature
```

## 注意事项

1. **敏感信息**: 确保不要提交 `.env` 文件和其他敏感信息
2. **大文件**: 使用 Git LFS 处理大文件
3. **提交信息**: 使用规范的提交信息格式
4. **代码审查**: 所有代码都应该经过审查
5. **测试**: 确保所有测试通过后再合并

## 获取帮助

如果遇到问题，可以：
1. 查看 GitHub 文档
2. 在仓库的 Issues 中提问
3. 联系项目维护者
