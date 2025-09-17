const app = require('./app');
const connectDB = require('./config/database');
const logger = require('./utils/logger');

// 连接数据库
connectDB();

// 优雅关闭
process.on('unhandledRejection', (err) => {
  logger.error('未处理的 Promise 拒绝:', err);
  process.exit(1);
});

process.on('SIGTERM', () => {
  logger.info('收到 SIGTERM 信号，正在关闭服务器...');
  process.exit(0);
});

process.on('SIGINT', () => {
  logger.info('收到 SIGINT 信号，正在关闭服务器...');
  process.exit(0);
});
