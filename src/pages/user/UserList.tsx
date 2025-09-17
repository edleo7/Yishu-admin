import React, { useState, useEffect } from 'react'
import {
  Table,
  Button,
  Space,
  Input,
  Select,
  Modal,
  Form,
  Message,
  Popconfirm,
  Tag,
  Avatar,
  Card,
  Grid,
} from '@arco-design/web-react'
import { IconPlus, IconSearch, IconEdit, IconDelete, IconRefresh } from '@arco-design/web-react/icon'
import { useQuery, useMutation, useQueryClient } from 'react-query'
import { userService } from '../../services/userService'
import { User, UserRole, UserStatus } from '../../types'

const { Row, Col } = Grid
const FormItem = Form.Item

const UserList: React.FC = () => {
  const [searchForm] = Form.useForm()
  const [editForm] = Form.useForm()
  const [visible, setVisible] = useState(false)
  const [editingUser, setEditingUser] = useState<User | null>(null)
  const [selectedKeys, setSelectedKeys] = useState<string[]>([])
  
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 10,
  })
  
  const [filters, setFilters] = useState({
    search: '',
    role: '',
    status: '',
  })

  const queryClient = useQueryClient()

  // 获取用户列表
  const { data: userData, isLoading, refetch } = useQuery(
    ['users', pagination, filters],
    () => userService.getUsers({
      page: pagination.current,
      pageSize: pagination.pageSize,
      ...filters,
    }),
    {
      keepPreviousData: true,
    }
  )

  // 创建用户
  const createMutation = useMutation(userService.createUser, {
    onSuccess: () => {
      Message.success('用户创建成功')
      setVisible(false)
      editForm.resetFields()
      queryClient.invalidateQueries('users')
    },
    onError: (error: any) => {
      Message.error(error.message || '创建用户失败')
    },
  })

  // 更新用户
  const updateMutation = useMutation(
    ({ id, data }: { id: string; data: Partial<User> }) => userService.updateUser(id, data),
    {
      onSuccess: () => {
        Message.success('用户更新成功')
        setVisible(false)
        setEditingUser(null)
        editForm.resetFields()
        queryClient.invalidateQueries('users')
      },
      onError: (error: any) => {
        Message.error(error.message || '更新用户失败')
      },
    }
  )

  // 删除用户
  const deleteMutation = useMutation(userService.deleteUser, {
    onSuccess: () => {
      Message.success('用户删除成功')
      queryClient.invalidateQueries('users')
    },
    onError: (error: any) => {
      Message.error(error.message || '删除用户失败')
    },
  })

  // 批量删除用户
  const batchDeleteMutation = useMutation(userService.deleteUsers, {
    onSuccess: () => {
      Message.success('批量删除成功')
      setSelectedKeys([])
      queryClient.invalidateQueries('users')
    },
    onError: (error: any) => {
      Message.error(error.message || '批量删除失败')
    },
  })

  const handleSearch = (values: any) => {
    setFilters(values)
    setPagination({ ...pagination, current: 1 })
  }

  const handleAdd = () => {
    setEditingUser(null)
    setVisible(true)
    editForm.resetFields()
  }

  const handleEdit = (record: User) => {
    setEditingUser(record)
    setVisible(true)
    editForm.setFieldsValue(record)
  }

  const handleDelete = (id: string) => {
    deleteMutation.mutate(id)
  }

  const handleBatchDelete = () => {
    if (selectedKeys.length === 0) {
      Message.warning('请选择要删除的用户')
      return
    }
    Modal.confirm({
      title: '确认删除',
      content: `确定要删除选中的 ${selectedKeys.length} 个用户吗？`,
      onOk: () => batchDeleteMutation.mutate(selectedKeys),
    })
  }

  const handleSubmit = (values: any) => {
    if (editingUser) {
      updateMutation.mutate({ id: editingUser.id, data: values })
    } else {
      createMutation.mutate(values)
    }
  }

  const columns = [
    {
      title: '头像',
      dataIndex: 'avatar',
      key: 'avatar',
      width: 80,
      render: (avatar: string, record: User) => (
        <Avatar size={40}>
          {avatar ? (
            <img src={avatar} alt={record.username} />
          ) : (
            record.username?.[0]?.toUpperCase()
          )}
        </Avatar>
      ),
    },
    {
      title: '用户名',
      dataIndex: 'username',
      key: 'username',
      sorter: true,
    },
    {
      title: '邮箱',
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: '手机号',
      dataIndex: 'phone',
      key: 'phone',
    },
    {
      title: '角色',
      dataIndex: 'role',
      key: 'role',
      render: (role: UserRole) => {
        const roleMap = {
          admin: { color: 'red', text: '管理员' },
          editor: { color: 'blue', text: '编辑' },
          viewer: { color: 'green', text: '查看者' },
        }
        const roleInfo = roleMap[role]
        return <Tag color={roleInfo.color}>{roleInfo.text}</Tag>
      },
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: UserStatus) => {
        const statusMap = {
          active: { color: 'green', text: '活跃' },
          inactive: { color: 'gray', text: '非活跃' },
          banned: { color: 'red', text: '已禁用' },
        }
        const statusInfo = statusMap[status]
        return <Tag color={statusInfo.color}>{statusInfo.text}</Tag>
      },
    },
    {
      title: '创建时间',
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (date: string) => new Date(date).toLocaleString(),
    },
    {
      title: '操作',
      key: 'action',
      width: 150,
      render: (_, record: User) => (
        <Space>
          <Button
            type="text"
            size="small"
            icon={<IconEdit />}
            onClick={() => handleEdit(record)}
          >
            编辑
          </Button>
          <Popconfirm
            title="确认删除"
            content="确定要删除这个用户吗？"
            onOk={() => handleDelete(record.id)}
          >
            <Button
              type="text"
              size="small"
              status="danger"
              icon={<IconDelete />}
            >
              删除
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ]

  return (
    <div>
      <Card>
        <div style={{ marginBottom: 16 }}>
          <h2 style={{ margin: 0, fontSize: 18, fontWeight: 'bold' }}>用户管理</h2>
        </div>

        {/* 搜索表单 */}
        <Form
          form={searchForm}
          layout="inline"
          onSubmit={handleSearch}
          style={{ marginBottom: 16 }}
        >
          <FormItem field="search">
            <Input
              placeholder="搜索用户名或邮箱"
              prefix={<IconSearch />}
              style={{ width: 200 }}
            />
          </FormItem>
          <FormItem field="role">
            <Select placeholder="选择角色" style={{ width: 120 }} allowClear>
              <Select.Option value="admin">管理员</Select.Option>
              <Select.Option value="editor">编辑</Select.Option>
              <Select.Option value="viewer">查看者</Select.Option>
            </Select>
          </FormItem>
          <FormItem field="status">
            <Select placeholder="选择状态" style={{ width: 120 }} allowClear>
              <Select.Option value="active">活跃</Select.Option>
              <Select.Option value="inactive">非活跃</Select.Option>
              <Select.Option value="banned">已禁用</Select.Option>
            </Select>
          </FormItem>
          <FormItem>
            <Space>
              <Button type="primary" htmlType="submit" icon={<IconSearch />}>
                搜索
              </Button>
              <Button onClick={() => searchForm.resetFields()}>
                重置
              </Button>
            </Space>
          </FormItem>
        </Form>

        {/* 操作按钮 */}
        <div style={{ marginBottom: 16 }}>
          <Space>
            <Button
              type="primary"
              icon={<IconPlus />}
              onClick={handleAdd}
            >
              新增用户
            </Button>
            <Button
              status="danger"
              icon={<IconDelete />}
              onClick={handleBatchDelete}
              disabled={selectedKeys.length === 0}
            >
              批量删除
            </Button>
            <Button
              icon={<IconRefresh />}
              onClick={() => refetch()}
            >
              刷新
            </Button>
          </Space>
        </div>

        {/* 用户表格 */}
        <Table
          columns={columns}
          data={userData?.items || []}
          loading={isLoading}
          rowKey="id"
          rowSelection={{
            selectedRowKeys: selectedKeys,
            onChange: setSelectedKeys,
          }}
          pagination={{
            current: pagination.current,
            pageSize: pagination.pageSize,
            total: userData?.total || 0,
            showTotal: (total) => `共 ${total} 条记录`,
            onChange: (current, pageSize) => {
              setPagination({ current, pageSize: pageSize || 10 })
            },
          }}
        />
      </Card>

      {/* 编辑用户弹窗 */}
      <Modal
        title={editingUser ? '编辑用户' : '新增用户'}
        visible={visible}
        onCancel={() => {
          setVisible(false)
          setEditingUser(null)
          editForm.resetFields()
        }}
        onOk={() => editForm.submit()}
        confirmLoading={createMutation.isLoading || updateMutation.isLoading}
      >
        <Form
          form={editForm}
          layout="vertical"
          onSubmit={handleSubmit}
        >
          <Row gutter={16}>
            <Col span={12}>
              <FormItem
                label="用户名"
                field="username"
                rules={[
                  { required: true, message: '请输入用户名' },
                  { minLength: 3, message: '用户名至少3个字符' },
                ]}
              >
                <Input placeholder="请输入用户名" />
              </FormItem>
            </Col>
            <Col span={12}>
              <FormItem
                label="邮箱"
                field="email"
                rules={[
                  { required: true, message: '请输入邮箱' },
                  { type: 'email', message: '请输入正确的邮箱格式' },
                ]}
              >
                <Input placeholder="请输入邮箱" />
              </FormItem>
            </Col>
          </Row>
          
          <Row gutter={16}>
            <Col span={12}>
              <FormItem
                label="手机号"
                field="phone"
                rules={[
                  { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号' },
                ]}
              >
                <Input placeholder="请输入手机号" />
              </FormItem>
            </Col>
            <Col span={12}>
              <FormItem
                label="角色"
                field="role"
                rules={[{ required: true, message: '请选择角色' }]}
              >
                <Select placeholder="请选择角色">
                  <Select.Option value="admin">管理员</Select.Option>
                  <Select.Option value="editor">编辑</Select.Option>
                  <Select.Option value="viewer">查看者</Select.Option>
                </Select>
              </FormItem>
            </Col>
          </Row>

          <FormItem
            label="状态"
            field="status"
            rules={[{ required: true, message: '请选择状态' }]}
          >
            <Select placeholder="请选择状态">
              <Select.Option value="active">活跃</Select.Option>
              <Select.Option value="inactive">非活跃</Select.Option>
              <Select.Option value="banned">已禁用</Select.Option>
            </Select>
          </FormItem>

          {!editingUser && (
            <FormItem
              label="密码"
              field="password"
              rules={[
                { required: true, message: '请输入密码' },
                { minLength: 6, message: '密码至少6个字符' },
              ]}
            >
              <Input.Password placeholder="请输入密码" />
            </FormItem>
          )}
        </Form>
      </Modal>
    </div>
  )
}

export default UserList
