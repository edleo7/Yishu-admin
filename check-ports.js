#!/usr/bin/env node

const net = require('net');

// 要检查的端口列表
const ports = [
  { port: 5001, service: '前端开发服务器' },
  { port: 5002, service: '后端 API 服务器' },
  { port: 5003, service: '预留端口' },
  { port: 5004, service: '预留端口' },
  { port: 5005, service: '预留端口' }
];

// 检查端口是否可用
function checkPort(port) {
  return new Promise((resolve) => {
    const server = net.createServer();
    
    server.listen(port, () => {
      server.once('close', () => {
        resolve(true); // 端口可用
      });
      server.close();
    });
    
    server.on('error', () => {
      resolve(false); // 端口被占用
    });
  });
}

// 主函数
async function main() {
  console.log('🔍 检查端口可用性...\n');
  
  const results = [];
  
  for (const { port, service } of ports) {
    const isAvailable = await checkPort(port);
    results.push({ port, service, available: isAvailable });
    
    const status = isAvailable ? '✅ 可用' : '❌ 被占用';
    console.log(`端口 ${port} (${service}): ${status}`);
  }
  
  console.log('\n📊 检查结果:');
  const availablePorts = results.filter(r => r.available);
  const occupiedPorts = results.filter(r => !r.available);
  
  console.log(`✅ 可用端口: ${availablePorts.length}/${results.length}`);
  console.log(`❌ 被占用端口: ${occupiedPorts.length}/${results.length}`);
  
  if (occupiedPorts.length > 0) {
    console.log('\n⚠️  被占用的端口:');
    occupiedPorts.forEach(({ port, service }) => {
      console.log(`   - 端口 ${port} (${service})`);
    });
    
    console.log('\n💡 解决方案:');
    console.log('1. 停止占用端口的进程');
    console.log('2. 修改项目配置文件中的端口设置');
    console.log('3. 查看 PORT_CONFIG.md 了解详细配置方法');
  }
  
  if (availablePorts.length === results.length) {
    console.log('\n🎉 所有端口都可用，可以正常启动项目！');
  }
}

main().catch(console.error);
