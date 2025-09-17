import React, { useEffect } from 'react'
import { Layout, Menu, Avatar, Dropdown, Breadcrumb, Button } from '@arco-design/web-react'
import { IconMenuFold, IconMenuUnfold, IconMoon, IconSun, IconUser, IconSetting, IconLogout } from '@arco-design/web-react/icon'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../../stores/authStore'
import { useAppStore } from '../../stores/appStore'
import { menuItems } from './menuConfig'

const { Header, Sider, Content } = Layout
const MenuItem = Menu.Item
const SubMenu = Menu.SubMenu

interface MainLayoutProps {
  children: React.ReactNode
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  const location = useLocation()
  const navigate = useNavigate()
  const { user, logout } = useAuthStore()
  const { sidebarCollapsed, theme, toggleSidebar, setTheme } = useAppStore()

  // 初始化主题
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' || 'light'
    setTheme(savedTheme)
  }, [setTheme])

  const handleMenuClick = (key: string) => {
    navigate(key)
  }

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const handleThemeToggle = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light'
    setTheme(newTheme)
    localStorage.setItem('theme', newTheme)
  }

  const userMenuItems = [
    {
      key: 'profile',
      title: '个人资料',
      icon: <IconUser />,
    },
    {
      key: 'settings',
      title: '系统设置',
      icon: <IconSetting />,
    },
    {
      key: 'divider',
      type: 'divider' as const,
    },
    {
      key: 'logout',
      title: '退出登录',
      icon: <IconLogout />,
      onClick: handleLogout,
    },
  ]

  const renderMenuItems = (items: typeof menuItems) => {
    return items.map((item) => {
      if (item.children) {
        return (
          <SubMenu key={item.key} title={item.title}>
            {renderMenuItems(item.children)}
          </SubMenu>
        )
      }
      return (
        <MenuItem key={item.key}>
          {item.title}
        </MenuItem>
      )
    })
  }

  const getBreadcrumbItems = () => {
    const pathSnippets = location.pathname.split('/').filter(i => i)
    const breadcrumbItems = [{ title: '首页', href: '/dashboard' }]
    
    let currentPath = ''
    pathSnippets.forEach((snippet, index) => {
      currentPath += `/${snippet}`
      const menuItem = findMenuItemByPath(menuItems, currentPath)
      if (menuItem) {
        breadcrumbItems.push({
          title: menuItem.title,
          href: currentPath,
        })
      }
    })
    
    return breadcrumbItems
  }

  const findMenuItemByPath = (items: typeof menuItems, path: string): any => {
    for (const item of items) {
      if (item.path === path) {
        return item
      }
      if (item.children) {
        const found = findMenuItemByPath(item.children, path)
        if (found) return found
      }
    }
    return null
  }

  return (
    <Layout className="main-layout" style={{ height: '100vh' }}>
      <Sider
        collapsed={sidebarCollapsed}
        onCollapse={toggleSidebar}
        collapsible
        trigger={null}
        width={240}
        style={{
          overflow: 'auto',
          height: '100vh',
          position: 'fixed',
          left: 0,
          top: 0,
          bottom: 0,
        }}
      >
        <div className="logo" style={{ 
          height: '64px', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          borderBottom: '1px solid var(--color-border-2)',
          fontSize: '18px',
          fontWeight: 'bold',
          color: 'var(--color-text-1)'
        }}>
          {sidebarCollapsed ? '易术' : '易术科技管理后台'}
        </div>
        <Menu
          selectedKeys={[location.pathname]}
          onClickMenuItem={handleMenuClick}
          style={{ width: '100%', border: 'none' }}
        >
          {renderMenuItems(menuItems)}
        </Menu>
      </Sider>
      
      <Layout style={{ marginLeft: sidebarCollapsed ? 80 : 240, transition: 'margin-left 0.2s' }}>
        <Header
          style={{
            padding: '0 24px',
            backgroundColor: 'var(--color-bg-2)',
            borderBottom: '1px solid var(--color-border-2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <Button
              type="text"
              icon={sidebarCollapsed ? <IconMenuUnfold /> : <IconMenuFold />}
              onClick={toggleSidebar}
              style={{ marginRight: 16 }}
            />
            <Breadcrumb>
              {getBreadcrumbItems().map((item, index) => (
                <Breadcrumb.Item key={index}>
                  {index === getBreadcrumbItems().length - 1 ? (
                    item.title
                  ) : (
                    <a href={item.href}>{item.title}</a>
                  )}
                </Breadcrumb.Item>
              ))}
            </Breadcrumb>
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <Button
              type="text"
              icon={theme === 'light' ? <IconMoon /> : <IconSun />}
              onClick={handleThemeToggle}
            />
            <Dropdown
              droplist={
                <Menu>
                  {userMenuItems.map((item) => (
                    item.type === 'divider' ? (
                      <Menu.Divider key={item.key} />
                    ) : (
                      <MenuItem key={item.key} onClick={item.onClick}>
                        {item.icon}
                        <span style={{ marginLeft: 8 }}>{item.title}</span>
                      </MenuItem>
                    )
                  ))}
                </Menu>
              }
            >
              <div style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                <Avatar size={32} style={{ marginRight: 8 }}>
                  {user?.username?.[0]?.toUpperCase() || 'U'}
                </Avatar>
                <span>{user?.username}</span>
              </div>
            </Dropdown>
          </div>
        </Header>
        
        <Content
          style={{
            padding: '24px',
            backgroundColor: 'var(--color-bg-1)',
            overflow: 'auto',
            height: 'calc(100vh - 64px)',
          }}
        >
          {children}
        </Content>
      </Layout>
    </Layout>
  )
}

export default MainLayout
