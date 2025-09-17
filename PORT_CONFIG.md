# 端口配置说明

## 端口分配

本项目使用 5001-5005 端口范围，具体分配如下：

| 端口 | 服务 | 说明 |
|------|------|------|
| 5001 | 前端开发服务器 | Vite 开发服务器，提供前端应用 |
| 5002 | 后端 API 服务器 | Express.js 后端服务，提供 API 接口 |
| 5003 | 数据库管理界面 | MongoDB 管理界面（可选） |
| 5004 | Redis 管理界面 | Redis 管理界面（可选） |
| 5005 | 文档服务器 | API 文档服务器（可选） |

## 配置详情

### 前端端口 (5001)
- **配置文件**: `vite.config.ts`
- **环境变量**: 无
- **访问地址**: http://localhost:5001
- **说明**: Vite 开发服务器，支持热重载

### 后端端口 (5002)
- **配置文件**: `backend/.env`
- **环境变量**: `PORT=5002`
- **访问地址**: http://localhost:5002
- **说明**: Express.js API 服务器

### 数据库端口
- **MongoDB**: 27017 (默认)
- **Redis**: 6379 (默认)

## 修改端口

### 修改前端端口
编辑 `vite.config.ts` 文件：
```typescript
export default defineConfig({
  server: {
    port: 5001, // 修改为其他端口
    // ...
  },
})
```

### 修改后端端口
编辑 `backend/.env` 文件：
```env
PORT=5002  # 修改为其他端口
```

## 端口冲突解决

如果遇到端口被占用的情况：

1. **检查端口占用**：
   ```bash
   # Linux/Mac
   lsof -i :5001
   lsof -i :5002
   
   # Windows
   netstat -ano | findstr :5001
   netstat -ano | findstr :5002
   ```

2. **杀死占用进程**：
   ```bash
   # Linux/Mac
   kill -9 <PID>
   
   # Windows
   taskkill /PID <PID> /F
   ```

3. **修改端口配置**：
   按照上述说明修改相应的配置文件

## 生产环境部署

在生产环境中，建议使用反向代理（如 Nginx）来管理端口：

```nginx
server {
    listen 80;
    server_name your-domain.com;
    
    # 前端静态文件
    location / {
        proxy_pass http://localhost:5001;
    }
    
    # API 接口
    location /api {
        proxy_pass http://localhost:5002;
    }
}
```

## 防火墙配置

如果需要在服务器上开放这些端口：

```bash
# Ubuntu/Debian
sudo ufw allow 5001
sudo ufw allow 5002

# CentOS/RHEL
sudo firewall-cmd --permanent --add-port=5001/tcp
sudo firewall-cmd --permanent --add-port=5002/tcp
sudo firewall-cmd --reload
```

## 注意事项

1. **端口范围**: 确保选择的端口在 5001-5005 范围内
2. **权限问题**: 某些端口可能需要管理员权限
3. **防火墙**: 确保防火墙允许这些端口的访问
4. **代理配置**: 如果使用代理，需要相应更新代理配置
