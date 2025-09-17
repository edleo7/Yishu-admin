import React from 'react'
import { Row, Col, Card, Statistic, Table, Progress, Tag } from '@arco-design/web-react'
import { IconUser, IconFile, IconForm, IconMonitor } from '@arco-design/web-react/icon'
import { LineChart, BarChart, PieChart } from 'echarts-for-react'
import * as echarts from 'echarts'

const Dashboard: React.FC = () => {
  // 模拟数据
  const statistics = [
    {
      title: '总用户数',
      value: 1234,
      icon: <IconUser style={{ fontSize: 24, color: '#165dff' }} />,
      color: '#165dff',
    },
    {
      title: '数据表数量',
      value: 56,
      icon: <IconFile style={{ fontSize: 24, color: '#00b42a' }} />,
      color: '#00b42a',
    },
    {
      title: '表单提交',
      value: 892,
      icon: <IconForm style={{ fontSize: 24, color: '#ff7d00' }} />,
      color: '#ff7d00',
    },
    {
      title: '系统状态',
      value: '正常',
      icon: <IconMonitor style={{ fontSize: 24, color: '#00b42a' }} />,
      color: '#00b42a',
    },
  ]

  const recentUsers = [
    { id: 1, username: 'admin', email: 'admin@yishu.com', role: '管理员', status: 'active', lastLogin: '2024-01-15 10:30' },
    { id: 2, username: 'editor1', email: 'editor1@yishu.com', role: '编辑', status: 'active', lastLogin: '2024-01-15 09:15' },
    { id: 3, username: 'viewer1', email: 'viewer1@yishu.com', role: '查看者', status: 'inactive', lastLogin: '2024-01-14 16:45' },
  ]

  const systemMetrics = [
    { name: 'CPU使用率', value: 45, color: '#165dff' },
    { name: '内存使用率', value: 68, color: '#00b42a' },
    { name: '磁盘使用率', value: 32, color: '#ff7d00' },
    { name: '网络使用率', value: 23, color: '#f53f3f' },
  ]

  const lineChartOption = {
    title: {
      text: '用户增长趋势',
      left: 'center',
    },
    tooltip: {
      trigger: 'axis',
    },
    xAxis: {
      type: 'category',
      data: ['1月', '2月', '3月', '4月', '5月', '6月', '7月'],
    },
    yAxis: {
      type: 'value',
    },
    series: [
      {
        name: '新增用户',
        type: 'line',
        data: [120, 200, 150, 80, 70, 110, 130],
        smooth: true,
      },
    ],
  }

  const barChartOption = {
    title: {
      text: '数据表使用情况',
      left: 'center',
    },
    tooltip: {
      trigger: 'axis',
    },
    xAxis: {
      type: 'category',
      data: ['用户表', '订单表', '产品表', '日志表', '配置表'],
    },
    yAxis: {
      type: 'value',
    },
    series: [
      {
        name: '记录数',
        type: 'bar',
        data: [1200, 800, 600, 400, 200],
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: '#83bff6' },
            { offset: 0.5, color: '#188df0' },
            { offset: 1, color: '#188df0' },
          ]),
        },
      },
    ],
  }

  const pieChartOption = {
    title: {
      text: '用户角色分布',
      left: 'center',
    },
    tooltip: {
      trigger: 'item',
    },
    series: [
      {
        name: '用户角色',
        type: 'pie',
        radius: '50%',
        data: [
          { value: 1048, name: '管理员' },
          { value: 735, name: '编辑' },
          { value: 580, name: '查看者' },
        ],
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: 'rgba(0, 0, 0, 0.5)',
          },
        },
      },
    ],
  }

  const columns = [
    {
      title: '用户名',
      dataIndex: 'username',
      key: 'username',
    },
    {
      title: '邮箱',
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: '角色',
      dataIndex: 'role',
      key: 'role',
      render: (role: string) => {
        const colorMap = {
          '管理员': 'red',
          '编辑': 'blue',
          '查看者': 'green',
        }
        return <Tag color={colorMap[role as keyof typeof colorMap]}>{role}</Tag>
      },
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => {
        const colorMap = {
          'active': 'green',
          'inactive': 'gray',
        }
        return <Tag color={colorMap[status as keyof typeof colorMap]}>{status === 'active' ? '活跃' : '非活跃'}</Tag>
      },
    },
    {
      title: '最后登录',
      dataIndex: 'lastLogin',
      key: 'lastLogin',
    },
  ]

  return (
    <div>
      <h1 style={{ marginBottom: 24, fontSize: 24, fontWeight: 'bold' }}>仪表盘</h1>
      
      {/* 统计卡片 */}
      <Row gutter={16} style={{ marginBottom: 24 }}>
        {statistics.map((stat, index) => (
          <Col span={6} key={index}>
            <Card>
              <Statistic
                title={stat.title}
                value={stat.value}
                prefix={stat.icon}
                valueStyle={{ color: stat.color, fontSize: 24, fontWeight: 'bold' }}
              />
            </Card>
          </Col>
        ))}
      </Row>

      {/* 图表区域 */}
      <Row gutter={16} style={{ marginBottom: 24 }}>
        <Col span={12}>
          <Card title="用户增长趋势" style={{ height: 400 }}>
            <LineChart option={lineChartOption} style={{ height: 300 }} />
          </Card>
        </Col>
        <Col span={12}>
          <Card title="数据表使用情况" style={{ height: 400 }}>
            <BarChart option={barChartOption} style={{ height: 300 }} />
          </Card>
        </Col>
      </Row>

      <Row gutter={16} style={{ marginBottom: 24 }}>
        <Col span={8}>
          <Card title="用户角色分布" style={{ height: 400 }}>
            <PieChart option={pieChartOption} style={{ height: 300 }} />
          </Card>
        </Col>
        <Col span={16}>
          <Card title="系统性能指标" style={{ height: 400 }}>
            <div style={{ padding: '20px 0' }}>
              {systemMetrics.map((metric, index) => (
                <div key={index} style={{ marginBottom: 20 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                    <span>{metric.name}</span>
                    <span style={{ color: metric.color, fontWeight: 'bold' }}>{metric.value}%</span>
                  </div>
                  <Progress
                    percent={metric.value}
                    strokeColor={metric.color}
                    showText={false}
                  />
                </div>
              ))}
            </div>
          </Card>
        </Col>
      </Row>

      {/* 最近用户 */}
      <Card title="最近用户">
        <Table
          columns={columns}
          data={recentUsers}
          pagination={false}
          size="small"
        />
      </Card>
    </div>
  )
}

export default Dashboard
