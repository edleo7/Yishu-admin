const express = require('express');
const auth = require('../middleware/auth');
const authorize = require('../middleware/authorize');

const router = express.Router();

// 数据表管理相关路由
router.get('/tables', [auth, authorize(['admin', 'editor'])], (req, res) => {
  res.json({
    success: true,
    message: '数据表管理功能开发中...',
    data: []
  });
});

// 数据记录管理相关路由
router.get('/tables/:tableId/records', [auth, authorize(['admin', 'editor'])], (req, res) => {
  res.json({
    success: true,
    message: '数据记录管理功能开发中...',
    data: []
  });
});

module.exports = router;
