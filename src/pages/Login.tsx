import React, { useState } from 'react'
import { Form, Input, Button, Card, Message, Checkbox, Space } from '@arco-design/web-react'
import { IconUser, IconLock } from '@arco-design/web-react/icon'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '../stores/authStore'
import { LoginForm } from '../types'

const FormItem = Form.Item

const Login: React.FC = () => {
  const [form] = Form.useForm()
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const { login } = useAuthStore()

  const handleSubmit = async (values: LoginForm) => {
    setLoading(true)
    try {
      await login(values)
      Message.success('登录成功')
      navigate('/dashboard')
    } catch (error: any) {
      Message.error(error.message || '登录失败')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{
      height: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
    }}>
      <Card
        style={{
          width: '100%',
          maxWidth: 400,
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
          borderRadius: '12px',
        }}
        title={
          <div style={{ textAlign: 'center', fontSize: '24px', fontWeight: 'bold', color: '#1d2129' }}>
            易术科技管理后台
          </div>
        }
      >
        <Form
          form={form}
          layout="vertical"
          onSubmit={handleSubmit}
          autoComplete="off"
        >
          <FormItem
            label="用户名"
            field="username"
            rules={[
              { required: true, message: '请输入用户名' },
              { minLength: 3, message: '用户名至少3个字符' },
            ]}
          >
            <Input
              prefix={<IconUser />}
              placeholder="请输入用户名"
              size="large"
            />
          </FormItem>

          <FormItem
            label="密码"
            field="password"
            rules={[
              { required: true, message: '请输入密码' },
              { minLength: 6, message: '密码至少6个字符' },
            ]}
          >
            <Input.Password
              prefix={<IconLock />}
              placeholder="请输入密码"
              size="large"
            />
          </FormItem>

          <FormItem field="remember" style={{ marginBottom: 24 }}>
            <Checkbox>记住我</Checkbox>
          </FormItem>

          <FormItem>
            <Button
              type="primary"
              htmlType="submit"
              long
              size="large"
              loading={loading}
            >
              登录
            </Button>
          </FormItem>
        </Form>

        <div style={{ textAlign: 'center', marginTop: 24, color: '#86909c' }}>
          <Space>
            <a href="#" style={{ color: '#165dff' }}>忘记密码？</a>
            <span>|</span>
            <a href="#" style={{ color: '#165dff' }}>联系管理员</a>
          </Space>
        </div>
      </Card>
    </div>
  )
}

export default Login
