const express = require('express');
const auth = require('../middleware/auth');
const authorize = require('../middleware/authorize');

const router = express.Router();

// 表单模板管理相关路由
router.get('/templates', [auth, authorize(['admin', 'editor'])], (req, res) => {
  res.json({
    success: true,
    message: '表单模板管理功能开发中...',
    data: []
  });
});

// 表单提交管理相关路由
router.get('/submissions', [auth, authorize(['admin', 'editor'])], (req, res) => {
  res.json({
    success: true,
    message: '表单提交管理功能开发中...',
    data: []
  });
});

module.exports = router;
