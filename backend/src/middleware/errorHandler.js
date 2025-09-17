const logger = require('../utils/logger');

const errorHandler = (err, req, res, next) => {
  let error = { ...err };
  error.message = err.message;

  // 记录错误
  logger.error(err);

  // Mongoose 验证错误
  if (err.name === 'ValidationError') {
    const message = Object.values(err.errors).map(val => val.message).join(', ');
    error = {
      message: `输入验证失败: ${message}`,
      statusCode: 400
    };
  }

  // Mongoose 重复键错误
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    error = {
      message: `${field} 已存在`,
      statusCode: 400
    };
  }

  // Mongoose ObjectId 错误
  if (err.name === 'CastError') {
    error = {
      message: '资源不存在',
      statusCode: 404
    };
  }

  // JWT 错误
  if (err.name === 'JsonWebTokenError') {
    error = {
      message: '无效的令牌',
      statusCode: 401
    };
  }

  // JWT 过期错误
  if (err.name === 'TokenExpiredError') {
    error = {
      message: '令牌已过期',
      statusCode: 401
    };
  }

  res.status(error.statusCode || 500).json({
    success: false,
    message: error.message || '服务器内部错误',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
};

module.exports = errorHandler;
