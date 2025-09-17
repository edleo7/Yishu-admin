import { MenuItem } from '../../types'

export const menuItems: MenuItem[] = [
  {
    key: '/dashboard',
    title: '仪表盘',
    icon: 'icon-dashboard',
    path: '/dashboard',
  },
  {
    key: 'user',
    title: '用户管理',
    icon: 'icon-user',
    children: [
      {
        key: '/user/list',
        title: '用户列表',
        path: '/user/list',
      },
      {
        key: '/user/roles',
        title: '角色管理',
        path: '/user/roles',
      },
      {
        key: '/user/permissions',
        title: '权限管理',
        path: '/user/permissions',
      },
    ],
  },
  {
    key: 'data',
    title: '数据管理',
    icon: 'icon-database',
    children: [
      {
        key: '/data/tables',
        title: '数据表管理',
        path: '/data/tables',
      },
      {
        key: '/data/records',
        title: '数据记录',
        path: '/data/records',
      },
      {
        key: '/data/import',
        title: '数据导入',
        path: '/data/import',
      },
      {
        key: '/data/export',
        title: '数据导出',
        path: '/data/export',
      },
    ],
  },
  {
    key: 'form',
    title: '表单收集',
    icon: 'icon-form',
    children: [
      {
        key: '/form/templates',
        title: '表单模板',
        path: '/form/templates',
      },
      {
        key: '/form/submissions',
        title: '表单提交',
        path: '/form/submissions',
      },
      {
        key: '/form/analytics',
        title: '表单分析',
        path: '/form/analytics',
      },
    ],
  },
  {
    key: 'monitor',
    title: '系统监控',
    icon: 'icon-monitor',
    children: [
      {
        key: '/monitor/overview',
        title: '监控概览',
        path: '/monitor/overview',
      },
      {
        key: '/monitor/metrics',
        title: '性能指标',
        path: '/monitor/metrics',
      },
      {
        key: '/monitor/logs',
        title: '系统日志',
        path: '/monitor/logs',
      },
      {
        key: '/monitor/alerts',
        title: '告警管理',
        path: '/monitor/alerts',
      },
    ],
  },
  {
    key: 'maintenance',
    title: '功能维护',
    icon: 'icon-tool',
    children: [
      {
        key: '/maintenance/backup',
        title: '数据备份',
        path: '/maintenance/backup',
      },
      {
        key: '/maintenance/cache',
        title: '缓存管理',
        path: '/maintenance/cache',
      },
      {
        key: '/maintenance/cleanup',
        title: '数据清理',
        path: '/maintenance/cleanup',
      },
      {
        key: '/maintenance/settings',
        title: '系统设置',
        path: '/maintenance/settings',
      },
    ],
  },
]
