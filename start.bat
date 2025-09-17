@echo off
chcp 65001 >nul

echo 🚀 启动易术科技管理后台...

REM 检查 Node.js 是否安装
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js 未安装，请先安装 Node.js ^>= 16.0.0
    pause
    exit /b 1
)

REM 检查端口可用性
echo 🔍 检查端口可用性...
node check-ports.js
echo.

REM 安装前端依赖
echo 📦 安装前端依赖...
if not exist "node_modules" (
    npm install
)

REM 安装后端依赖
echo 📦 安装后端依赖...
if not exist "backend\node_modules" (
    cd backend
    npm install
    cd ..
)

REM 检查环境变量文件
if not exist "backend\.env" (
    echo 📝 创建后端环境变量文件...
    copy backend\env.example backend\.env
    echo ⚠️  请编辑 backend\.env 文件配置数据库连接等信息
)

REM 初始化管理员账户
echo 👤 初始化管理员账户...
cd backend
npm run init-admin
cd ..

REM 启动后端服务
echo 🔧 启动后端服务...
start "后端服务" cmd /k "cd backend && npm run dev"

REM 等待后端服务启动
echo ⏳ 等待后端服务启动...
timeout /t 5 /nobreak >nul

REM 启动前端服务
echo 🎨 启动前端服务...
start "前端服务" cmd /k "npm run dev"

echo ✅ 服务启动完成！
echo 📱 前端地址: http://localhost:5001
echo 🔧 后端地址: http://localhost:5002
echo 👤 默认管理员账户: admin / admin123456
echo.
echo 按任意键退出...
pause >nul
