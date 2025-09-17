# 快速上传到 GitHub

## 方法一：使用上传脚本（推荐）

1. **在 GitHub 上创建仓库**
   - 访问 https://github.com/new
   - 仓库名：`yishu-admin`
   - 描述：`易术科技管理后台系统`
   - 选择 Public 或 Private
   - **不要**勾选任何初始化选项

2. **连接远程仓库**
   ```bash
   # 替换 YOUR_USERNAME 为您的 GitHub 用户名
   git remote add origin https://github.com/YOUR_USERNAME/yishu-admin.git
   ```

3. **上传代码**
   ```bash
   ./upload-to-github.sh
   ```

## 方法二：手动上传

1. **创建 GitHub 仓库**（同上）

2. **连接远程仓库**
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/yishu-admin.git
   ```

3. **推送代码**
   ```bash
   git push -u origin main
   ```

## 方法三：使用 GitHub CLI

1. **安装 GitHub CLI**
   ```bash
   # macOS
   brew install gh
   
   # Windows
   winget install GitHub.cli
   
   # Linux
   sudo apt install gh
   ```

2. **登录 GitHub**
   ```bash
   gh auth login
   ```

3. **创建并推送仓库**
   ```bash
   gh repo create yishu-admin --public --source=. --remote=origin --push
   ```

## 上传后设置

1. **设置仓库描述**
   ```
   🏢 易术科技管理后台系统
   
   基于 React + TypeScript + Node.js + MongoDB 构建的现代化管理后台平台
   ```

2. **添加标签**
   ```
   admin-dashboard, react, typescript, nodejs, mongodb, management-system
   ```

3. **设置仓库网站**（如果部署了）
   - Settings > Pages

## 常见问题

### Q: 提示 "remote origin already exists"
```bash
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/yishu-admin.git
```

### Q: 提示 "Permission denied"
```bash
# 检查 SSH 密钥
ssh -T git@github.com

# 或使用 HTTPS
git remote set-url origin https://github.com/YOUR_USERNAME/yishu-admin.git
```

### Q: 提示 "fatal: not a git repository"
```bash
git init
git add .
git commit -m "Initial commit"
```

## 验证上传

访问您的 GitHub 仓库地址：
```
https://github.com/YOUR_USERNAME/yishu-admin
```

应该能看到所有项目文件。

## 下一步

1. 查看 [GITHUB_SETUP.md](./GITHUB_SETUP.md) 了解详细设置
2. 配置分支保护规则
3. 创建 Issues 和 PR 模板
4. 设置 GitHub Actions CI/CD
5. 创建第一个 Release
