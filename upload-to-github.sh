#!/bin/bash

# 易术科技管理后台 - GitHub 上传脚本

echo "🚀 准备上传项目到 GitHub..."

# 检查是否已配置远程仓库
if ! git remote get-url origin >/dev/null 2>&1; then
    echo "❌ 未配置远程仓库，请先设置 GitHub 仓库："
    echo ""
    echo "1. 在 GitHub 上创建新仓库：Yishu-admin"
    echo "2. 运行以下命令连接远程仓库："
    echo "   git remote add origin https://github.com/edleo7/Yishu-admin.git"
    echo ""
    echo "或者运行："
    echo "   ./upload-to-github.sh setup YOUR_USERNAME"
    echo ""
    exit 1
fi

# 检查是否有未提交的更改
if ! git diff-index --quiet HEAD --; then
    echo "⚠️  检测到未提交的更改，请先提交："
    git status --short
    echo ""
    read -p "是否现在提交所有更改？(y/n): " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        git add .
        git commit -m "chore: 更新项目文件"
    else
        echo "❌ 请先提交更改后再上传"
        exit 1
    fi
fi

# 推送到 GitHub
echo "📤 推送代码到 GitHub..."
git push origin main

if [ $? -eq 0 ]; then
    echo "✅ 代码上传成功！"
    echo ""
    echo "🔗 仓库地址: $(git remote get-url origin)"
    echo "📱 前端地址: http://localhost:5001"
    echo "🔧 后端地址: http://localhost:5002"
    echo ""
    echo "📚 下一步："
    echo "1. 在 GitHub 仓库页面设置仓库描述和标签"
    echo "2. 配置分支保护规则"
    echo "3. 创建第一个 Release"
    echo "4. 查看 GITHUB_SETUP.md 了解详细设置"
else
    echo "❌ 上传失败，请检查网络连接和权限"
    exit 1
fi
