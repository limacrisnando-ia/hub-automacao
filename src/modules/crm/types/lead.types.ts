import type { Database } from '@/shared/types/database.types'

export type Lead = Database['public']['Tables']['leads']['Row']
export type LeadInsert = Database['public']['Tables']['leads']['Insert']
export type LeadUpdate = Database['public']['Tables']['leads']['Update']

export type LeadStatus =
  | 'novo'
  | 'diagnostico'
  | 'proposta'
  | 'negociacao'
  | 'venda'
  | 'perdido'

export type CanalOrigem =
  | 'indicacao'
  | 'formulario'
  | 'linkedin'
  | 'instagram'
  | 'direto'
  | 'outro'

export interface LeadFilters {
  status?: LeadStatus
  canal_origem?: CanalOrigem
  search?: string
}

export interface CreateLeadDTO {
  nome: string
  email: string
  empresa?: string
  telefone?: string
  canal_origem?: CanalOrigem
  notas?: string
}
