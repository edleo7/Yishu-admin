import { request } from './api'
import { DataTable, DataRecord, DataField, PaginationParams, PaginatedResponse } from '../types'

export const dataService = {
  // 数据表管理
  getTables: async (params: PaginationParams & {
    search?: string
  }): Promise<PaginatedResponse<DataTable>> => {
    return request.get<PaginatedResponse<DataTable>>('/data/tables', { params })
  },

  getTable: async (id: string): Promise<DataTable> => {
    return request.get<DataTable>(`/data/tables/${id}`)
  },

  createTable: async (data: Omit<DataTable, 'id' | 'createdAt' | 'updatedAt' | 'recordCount'>): Promise<DataTable> => {
    return request.post<DataTable>('/data/tables', data)
  },

  updateTable: async (id: string, data: Partial<DataTable>): Promise<DataTable> => {
    return request.put<DataTable>(`/data/tables/${id}`, data)
  },

  deleteTable: async (id: string): Promise<void> => {
    return request.delete<void>(`/data/tables/${id}`)
  },

  // 数据记录管理
  getRecords: async (tableId: string, params: PaginationParams & {
    search?: string
    filters?: Record<string, any>
  }): Promise<PaginatedResponse<DataRecord>> => {
    return request.get<PaginatedResponse<DataRecord>>(`/data/tables/${tableId}/records`, { params })
  },

  getRecord: async (tableId: string, recordId: string): Promise<DataRecord> => {
    return request.get<DataRecord>(`/data/tables/${tableId}/records/${recordId}`)
  },

  createRecord: async (tableId: string, data: Record<string, any>): Promise<DataRecord> => {
    return request.post<DataRecord>(`/data/tables/${tableId}/records`, data)
  },

  updateRecord: async (tableId: string, recordId: string, data: Record<string, any>): Promise<DataRecord> => {
    return request.put<DataRecord>(`/data/tables/${tableId}/records/${recordId}`, data)
  },

  deleteRecord: async (tableId: string, recordId: string): Promise<void> => {
    return request.delete<void>(`/data/tables/${tableId}/records/${recordId}`)
  },

  batchDeleteRecords: async (tableId: string, recordIds: string[]): Promise<void> => {
    return request.post<void>(`/data/tables/${tableId}/records/batch-delete`, { recordIds })
  },

  // 数据字段管理
  getFields: async (tableId: string): Promise<DataField[]> => {
    return request.get<DataField[]>(`/data/tables/${tableId}/fields`)
  },

  createField: async (tableId: string, data: Omit<DataField, 'id'>): Promise<DataField> => {
    return request.post<DataField>(`/data/tables/${tableId}/fields`, data)
  },

  updateField: async (tableId: string, fieldId: string, data: Partial<DataField>): Promise<DataField> => {
    return request.put<DataField>(`/data/tables/${tableId}/fields/${fieldId}`, data)
  },

  deleteField: async (tableId: string, fieldId: string): Promise<void> => {
    return request.delete<void>(`/data/tables/${tableId}/fields/${fieldId}`)
  },

  // 数据导入导出
  exportData: async (tableId: string, format: 'csv' | 'excel' = 'excel'): Promise<Blob> => {
    const response = await request.get(`/data/tables/${tableId}/export`, {
      params: { format },
      responseType: 'blob',
    })
    return response
  },

  importData: async (tableId: string, file: File): Promise<{ success: number; failed: number; errors: string[] }> => {
    const formData = new FormData()
    formData.append('file', file)
    return request.post<{ success: number; failed: number; errors: string[] }>(`/data/tables/${tableId}/import`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
  },
}
