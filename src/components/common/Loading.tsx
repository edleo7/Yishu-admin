import React from 'react'
import { Spin, Space } from '@arco-design/web-react'

interface LoadingProps {
  loading?: boolean
  children?: React.ReactNode
  tip?: string
  size?: 'small' | 'medium' | 'large'
  style?: React.CSSProperties
}

const Loading: React.FC<LoadingProps> = ({
  loading = true,
  children,
  tip = '加载中...',
  size = 'medium',
  style,
}) => {
  if (children) {
    return (
      <Spin loading={loading} tip={tip} size={size} style={style}>
        {children}
      </Spin>
    )
  }

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '200px',
      ...style,
    }}>
      <Space direction="vertical" align="center">
        <Spin size={size} />
        <div style={{ color: '#86909c', fontSize: 14 }}>{tip}</div>
      </Space>
    </div>
  )
}

export default Loading
