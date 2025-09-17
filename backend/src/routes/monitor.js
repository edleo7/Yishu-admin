const express = require('express');
const auth = require('../middleware/auth');
const authorize = require('../middleware/authorize');

const router = express.Router();

// 系统监控相关路由
router.get('/overview', [auth, authorize(['admin', 'editor'])], (req, res) => {
  res.json({
    success: true,
    message: '系统监控功能开发中...',
    data: {}
  });
});

// 性能指标相关路由
router.get('/metrics', [auth, authorize(['admin', 'editor'])], (req, res) => {
  res.json({
    success: true,
    message: '性能指标功能开发中...',
    data: {}
  });
});

module.exports = router;
