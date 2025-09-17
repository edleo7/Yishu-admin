const express = require('express');
const { body, query, validationResult } = require('express-validator');
const User = require('../models/User');
const auth = require('../middleware/auth');
const authorize = require('../middleware/authorize');
const logger = require('../utils/logger');

const router = express.Router();

// 获取用户列表
router.get('/', [
  auth,
  authorize(['admin', 'editor']),
  query('page').optional().isInt({ min: 1 }).withMessage('页码必须是正整数'),
  query('pageSize').optional().isInt({ min: 1, max: 100 }).withMessage('每页数量必须在1-100之间')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: '参数验证失败',
        errors: errors.array()
      });
    }

    const page = parseInt(req.query.page) || 1;
    const pageSize = parseInt(req.query.pageSize) || 10;
    const search = req.query.search || '';
    const role = req.query.role || '';
    const status = req.query.status || '';

    // 构建查询条件
    const filter = {};
    if (search) {
      filter.$or = [
        { username: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ];
    }
    if (role) filter.role = role;
    if (status) filter.status = status;

    const total = await User.countDocuments(filter);
    const users = await User.find(filter)
      .select('-password -loginAttempts -lockUntil')
      .sort({ createdAt: -1 })
      .skip((page - 1) * pageSize)
      .limit(pageSize);

    res.json({
      success: true,
      data: {
        items: users,
        total,
        page,
        pageSize,
        totalPages: Math.ceil(total / pageSize)
      }
    });
  } catch (error) {
    logger.error('获取用户列表失败:', error);
    res.status(500).json({
      success: false,
      message: '获取用户列表失败'
    });
  }
});

// 获取用户详情
router.get('/:id', [auth, authorize(['admin', 'editor'])], async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password -loginAttempts -lockUntil');
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: '用户不存在'
      });
    }

    res.json({
      success: true,
      data: user
    });
  } catch (error) {
    logger.error('获取用户详情失败:', error);
    res.status(500).json({
      success: false,
      message: '获取用户详情失败'
    });
  }
});

// 创建用户
router.post('/', [
  auth,
  authorize(['admin']),
  body('username').isLength({ min: 3, max: 30 }).withMessage('用户名长度必须在3-30个字符之间'),
  body('email').isEmail().withMessage('邮箱格式不正确'),
  body('password').isLength({ min: 6 }).withMessage('密码至少6位'),
  body('role').isIn(['admin', 'editor', 'viewer']).withMessage('角色无效'),
  body('phone').optional().matches(/^1[3-9]\d{9}$/).withMessage('手机号格式不正确')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: '输入验证失败',
        errors: errors.array()
      });
    }

    const { username, email, password, phone, role, status } = req.body;

    // 检查用户名和邮箱是否已存在
    const existingUser = await User.findOne({
      $or: [{ username }, { email }]
    });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: existingUser.username === username ? '用户名已存在' : '邮箱已存在'
      });
    }

    const user = new User({
      username,
      email,
      password,
      phone,
      role: role || 'viewer',
      status: status || 'active'
    });

    await user.save();

    logger.info(`创建用户: ${username} (${email})`);

    res.status(201).json({
      success: true,
      message: '用户创建成功',
      data: {
        id: user._id,
        username: user.username,
        email: user.email,
        phone: user.phone,
        role: user.role,
        status: user.status,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt
      }
    });
  } catch (error) {
    logger.error('创建用户失败:', error);
    res.status(500).json({
      success: false,
      message: '创建用户失败'
    });
  }
});

// 更新用户
router.put('/:id', [
  auth,
  authorize(['admin']),
  body('email').optional().isEmail().withMessage('邮箱格式不正确'),
  body('phone').optional().matches(/^1[3-9]\d{9}$/).withMessage('手机号格式不正确'),
  body('role').optional().isIn(['admin', 'editor', 'viewer']).withMessage('角色无效'),
  body('status').optional().isIn(['active', 'inactive', 'banned']).withMessage('状态无效')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: '输入验证失败',
        errors: errors.array()
      });
    }

    const { email, phone, role, status, avatar } = req.body;
    const userId = req.params.id;

    // 检查用户是否存在
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: '用户不存在'
      });
    }

    // 检查邮箱是否已被其他用户使用
    if (email && email !== user.email) {
      const existingUser = await User.findOne({ email, _id: { $ne: userId } });
      if (existingUser) {
        return res.status(400).json({
          success: false,
          message: '邮箱已被其他用户使用'
        });
      }
    }

    const updateData = {};
    if (email) updateData.email = email;
    if (phone) updateData.phone = phone;
    if (role) updateData.role = role;
    if (status) updateData.status = status;
    if (avatar !== undefined) updateData.avatar = avatar;

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      updateData,
      { new: true, select: '-password -loginAttempts -lockUntil' }
    );

    logger.info(`更新用户: ${user.username}`);

    res.json({
      success: true,
      message: '用户更新成功',
      data: updatedUser
    });
  } catch (error) {
    logger.error('更新用户失败:', error);
    res.status(500).json({
      success: false,
      message: '更新用户失败'
    });
  }
});

// 删除用户
router.delete('/:id', [auth, authorize(['admin'])], async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: '用户不存在'
      });
    }

    // 不能删除自己
    if (user._id.toString() === req.user.userId) {
      return res.status(400).json({
        success: false,
        message: '不能删除自己的账户'
      });
    }

    await User.findByIdAndDelete(req.params.id);

    logger.info(`删除用户: ${user.username}`);

    res.json({
      success: true,
      message: '用户删除成功'
    });
  } catch (error) {
    logger.error('删除用户失败:', error);
    res.status(500).json({
      success: false,
      message: '删除用户失败'
    });
  }
});

// 批量删除用户
router.post('/batch-delete', [
  auth,
  authorize(['admin']),
  body('ids').isArray({ min: 1 }).withMessage('请选择要删除的用户')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: '输入验证失败',
        errors: errors.array()
      });
    }

    const { ids } = req.body;

    // 不能删除自己
    const filteredIds = ids.filter(id => id !== req.user.userId);
    
    if (filteredIds.length !== ids.length) {
      return res.status(400).json({
        success: false,
        message: '不能删除自己的账户'
      });
    }

    const result = await User.deleteMany({ _id: { $in: filteredIds } });

    logger.info(`批量删除用户: ${result.deletedCount} 个`);

    res.json({
      success: true,
      message: `成功删除 ${result.deletedCount} 个用户`
    });
  } catch (error) {
    logger.error('批量删除用户失败:', error);
    res.status(500).json({
      success: false,
      message: '批量删除用户失败'
    });
  }
});

// 重置用户密码
router.post('/:id/reset-password', [
  auth,
  authorize(['admin']),
  body('newPassword').isLength({ min: 6 }).withMessage('新密码至少6位')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: '输入验证失败',
        errors: errors.array()
      });
    }

    const { newPassword } = req.body;
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: '用户不存在'
      });
    }

    user.password = newPassword;
    await user.save();

    logger.info(`重置用户密码: ${user.username}`);

    res.json({
      success: true,
      message: '密码重置成功'
    });
  } catch (error) {
    logger.error('重置用户密码失败:', error);
    res.status(500).json({
      success: false,
      message: '重置用户密码失败'
    });
  }
});

// 更新用户状态
router.patch('/:id/status', [
  auth,
  authorize(['admin']),
  body('status').isIn(['active', 'inactive', 'banned']).withMessage('状态无效')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: '输入验证失败',
        errors: errors.array()
      });
    }

    const { status } = req.body;
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: '用户不存在'
      });
    }

    user.status = status;
    await user.save();

    logger.info(`更新用户状态: ${user.username} -> ${status}`);

    res.json({
      success: true,
      message: '用户状态更新成功'
    });
  } catch (error) {
    logger.error('更新用户状态失败:', error);
    res.status(500).json({
      success: false,
      message: '更新用户状态失败'
    });
  }
});

module.exports = router;
