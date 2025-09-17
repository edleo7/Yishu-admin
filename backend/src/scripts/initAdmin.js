const mongoose = require('mongoose');
const User = require('../models/User');
const logger = require('../utils/logger');
require('dotenv').config();

const initAdmin = async () => {
  try {
    // 连接数据库
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    // 检查是否已存在管理员
    const existingAdmin = await User.findOne({ role: 'admin' });
    if (existingAdmin) {
      logger.info('管理员账户已存在');
      process.exit(0);
    }

    // 创建默认管理员账户
    const admin = new User({
      username: 'admin',
      email: 'admin@yishu.com',
      password: 'admin123456',
      role: 'admin',
      status: 'active'
    });

    await admin.save();

    logger.info('默认管理员账户创建成功:');
    logger.info('用户名: admin');
    logger.info('密码: admin123456');
    logger.info('请及时修改默认密码！');

    process.exit(0);
  } catch (error) {
    logger.error('初始化管理员账户失败:', error);
    process.exit(1);
  }
};

initAdmin();
