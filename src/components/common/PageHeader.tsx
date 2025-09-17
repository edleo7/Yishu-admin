import React from 'react'
import { PageHeader as ArcoPageHeader, Button, Space } from '@arco-design/web-react'
import { IconLeft } from '@arco-design/web-react/icon'

interface PageHeaderProps {
  title: string
  subtitle?: string
  showBack?: boolean
  onBack?: () => void
  extra?: React.ReactNode
  children?: React.ReactNode
}

const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  subtitle,
  showBack = false,
  onBack,
  extra,
  children,
}) => {
  return (
    <ArcoPageHeader
      title={
        <div style={{ display: 'flex', alignItems: 'center' }}>
          {showBack && (
            <Button
              type="text"
              icon={<IconLeft />}
              onClick={onBack}
              style={{ marginRight: 8 }}
            />
          )}
          <div>
            <div style={{ fontSize: 18, fontWeight: 'bold' }}>{title}</div>
            {subtitle && (
              <div style={{ fontSize: 14, color: '#86909c', marginTop: 4 }}>
                {subtitle}
              </div>
            )}
          </div>
        </div>
      }
      extra={extra}
    >
      {children}
    </ArcoPageHeader>
  )
}

export default PageHeader
