const express = require('express');
const auth = require('../middleware/auth');
const authorize = require('../middleware/authorize');

const router = express.Router();

// 系统维护相关路由
router.get('/backup', [auth, authorize(['admin'])], (req, res) => {
  res.json({
    success: true,
    message: '数据备份功能开发中...',
    data: {}
  });
});

// 缓存管理相关路由
router.get('/cache', [auth, authorize(['admin'])], (req, res) => {
  res.json({
    success: true,
    message: '缓存管理功能开发中...',
    data: {}
  });
});

module.exports = router;
