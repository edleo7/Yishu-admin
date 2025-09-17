#!/bin/bash

# 易术科技管理后台启动脚本

echo "🚀 启动易术科技管理后台..."

# 检查 Node.js 是否安装
if ! command -v node &> /dev/null; then
    echo "❌ Node.js 未安装，请先安装 Node.js >= 16.0.0"
    exit 1
fi

# 检查端口可用性
echo "🔍 检查端口可用性..."
node check-ports.js
echo ""

# 检查 MongoDB 是否运行
if ! pgrep -x "mongod" > /dev/null; then
    echo "⚠️  MongoDB 未运行，请先启动 MongoDB 服务"
    echo "   在 macOS 上: brew services start mongodb-community"
    echo "   在 Ubuntu 上: sudo systemctl start mongod"
    echo "   在 Windows 上: net start MongoDB"
fi

# 安装前端依赖
echo "📦 安装前端依赖..."
if [ ! -d "node_modules" ]; then
    npm install
fi

# 安装后端依赖
echo "📦 安装后端依赖..."
if [ ! -d "backend/node_modules" ]; then
    cd backend
    npm install
    cd ..
fi

# 检查环境变量文件
if [ ! -f "backend/.env" ]; then
    echo "📝 创建后端环境变量文件..."
    cp backend/env.example backend/.env
    echo "⚠️  请编辑 backend/.env 文件配置数据库连接等信息"
fi

# 初始化管理员账户
echo "👤 初始化管理员账户..."
cd backend
npm run init-admin
cd ..

# 启动后端服务
echo "🔧 启动后端服务..."
cd backend
npm run dev &
BACKEND_PID=$!
cd ..

# 等待后端服务启动
echo "⏳ 等待后端服务启动..."
sleep 5

# 启动前端服务
echo "🎨 启动前端服务..."
npm run dev &
FRONTEND_PID=$!

echo "✅ 服务启动完成！"
echo "📱 前端地址: http://localhost:5001"
echo "🔧 后端地址: http://localhost:5002"
echo "👤 默认管理员账户: admin / admin123456"
echo ""
echo "按 Ctrl+C 停止所有服务"

# 等待用户中断
trap "echo '🛑 正在停止服务...'; kill $BACKEND_PID $FRONTEND_PID; exit" INT
wait
