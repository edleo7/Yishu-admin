import React from 'react'
import { Empty, Button } from '@arco-design/web-react'

interface EmptyStateProps {
  title?: string
  description?: string
  icon?: React.ReactNode
  action?: React.ReactNode
  onAction?: () => void
}

const EmptyState: React.FC<EmptyStateProps> = ({
  title = '暂无数据',
  description = '当前没有数据，请稍后再试或联系管理员',
  icon,
  action,
  onAction,
}) => {
  return (
    <Empty
      icon={icon}
      title={title}
      description={description}
      action={
        action || (onAction ? (
          <Button type="primary" onClick={onAction}>
            刷新
          </Button>
        ) : null)
      }
    />
  )
}

export default EmptyState
