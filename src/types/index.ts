// 用户相关类型
export interface User {
  id: string
  username: string
  email: string
  phone?: string
  avatar?: string
  role: UserRole
  status: UserStatus
  createdAt: string
  updatedAt: string
  lastLoginAt?: string
}

export type UserRole = 'admin' | 'editor' | 'viewer'
export type UserStatus = 'active' | 'inactive' | 'banned'

// 认证相关类型
export interface LoginForm {
  username: string
  password: string
  remember?: boolean
}

export interface AuthResponse {
  token: string
  user: User
  expiresIn: number
}

// 数据管理相关类型
export interface DataTable {
  id: string
  name: string
  description?: string
  fields: DataField[]
  recordCount: number
  createdAt: string
  updatedAt: string
}

export interface DataField {
  id: string
  name: string
  type: FieldType
  required: boolean
  unique: boolean
  defaultValue?: any
  options?: string[]
}

export type FieldType = 'text' | 'number' | 'email' | 'phone' | 'date' | 'select' | 'textarea' | 'boolean'

export interface DataRecord {
  id: string
  tableId: string
  data: Record<string, any>
  createdAt: string
  updatedAt: string
}

// 表单收集相关类型
export interface FormTemplate {
  id: string
  name: string
  description?: string
  fields: FormField[]
  settings: FormSettings
  status: FormStatus
  submissions: number
  createdAt: string
  updatedAt: string
}

export interface FormField {
  id: string
  name: string
  label: string
  type: FieldType
  required: boolean
  placeholder?: string
  options?: string[]
  validation?: FieldValidation
}

export interface FieldValidation {
  min?: number
  max?: number
  pattern?: string
  message?: string
}

export interface FormSettings {
  allowMultiple: boolean
  requireLogin: boolean
  showProgress: boolean
  theme: FormTheme
}

export type FormTheme = 'default' | 'modern' | 'minimal'
export type FormStatus = 'draft' | 'published' | 'closed'

export interface FormSubmission {
  id: string
  formId: string
  data: Record<string, any>
  ip: string
  userAgent: string
  submittedAt: string
}

// 系统监控相关类型
export interface SystemMetrics {
  cpu: {
    usage: number
    cores: number
  }
  memory: {
    used: number
    total: number
    usage: number
  }
  disk: {
    used: number
    total: number
    usage: number
  }
  network: {
    bytesIn: number
    bytesOut: number
  }
  uptime: number
}

export interface ApiMetrics {
  totalRequests: number
  successRequests: number
  errorRequests: number
  averageResponseTime: number
  requestsPerMinute: number
}

export interface LogEntry {
  id: string
  level: LogLevel
  message: string
  timestamp: string
  source: string
  metadata?: Record<string, any>
}

export type LogLevel = 'debug' | 'info' | 'warn' | 'error'

// 通用类型
export interface ApiResponse<T = any> {
  code: number
  message: string
  data: T
  success: boolean
}

export interface PaginationParams {
  page: number
  pageSize: number
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
}

export interface PaginatedResponse<T> {
  items: T[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}

export interface TableColumn {
  key: string
  title: string
  dataIndex: string
  width?: number
  align?: 'left' | 'center' | 'right'
  render?: (value: any, record: any, index: number) => React.ReactNode
}

// 菜单相关类型
export interface MenuItem {
  key: string
  title: string
  icon?: string
  path?: string
  children?: MenuItem[]
  permission?: string
}
