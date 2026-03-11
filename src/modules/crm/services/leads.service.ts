import { supabase } from '@/shared/lib/supabase'
import type { Lead, CreateLeadDTO, LeadFilters, LeadUpdate } from '../types/lead.types'

export const leadsService = {

  async list(filters?: LeadFilters): Promise<Lead[]> {
    let query = supabase
      .from('leads')
      .select('*')
      .is('deletado_em', null)
      .order('criado_em', { ascending: false })

    if (filters?.status) {
      query = query.eq('status', filters.status)
    }
    if (filters?.canal_origem) {
      query = query.eq('canal_origem', filters.canal_origem)
    }
    if (filters?.search) {
      query = query.or(
        `nome.ilike.%${filters.search}%,email.ilike.%${filters.search}%,empresa.ilike.%${filters.search}%`
      )
    }

    const { data, error } = await query
    if (error) throw error
    return data
  },

  async getById(id: string): Promise<Lead> {
    const { data, error } = await supabase
      .from('leads')
      .select('*')
      .eq('id', id)
      .is('deletado_em', null)
      .single()
    if (error) throw error
    return data
  },

  async create(dto: CreateLeadDTO): Promise<Lead> {
    const { data, error } = await supabase
      .from('leads')
      .insert(dto)
      .select()
      .single()
    if (error) throw error
    return data
  },

  async update(id: string, updates: LeadUpdate): Promise<Lead> {
    const { data, error } = await supabase
      .from('leads')
      .update(updates)
      .eq('id', id)
      .select()
      .single()
    if (error) throw error
    return data
  },

  async updateStatus(id: string, status: string): Promise<Lead> {
    return leadsService.update(id, { status: status as Lead['status'] })
  },

  async delete(id: string): Promise<void> {
    const { error } = await supabase
      .from('leads')
      .update({ deletado_em: new Date().toISOString() })
      .eq('id', id)
    if (error) throw error
  },

}
