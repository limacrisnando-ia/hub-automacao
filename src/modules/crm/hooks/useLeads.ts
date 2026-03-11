'use client'

import { useState, useEffect, useCallback } from 'react'
import { leadsService } from '../services/leads.service'
import type { Lead, LeadFilters, CreateLeadDTO } from '../types/lead.types'

export function useLeads(filters?: LeadFilters) {
  const [leads, setLeads] = useState<Lead[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchLeads = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await leadsService.list(filters)
      setLeads(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao carregar leads')
    } finally {
      setLoading(false)
    }
  }, [filters])

  useEffect(() => {
    fetchLeads()
  }, [fetchLeads])

  const createLead = async (dto: CreateLeadDTO): Promise<Lead> => {
    const lead = await leadsService.create(dto)
    setLeads(prev => [lead, ...prev])
    return lead
  }

  const updateStatus = async (id: string, status: string): Promise<void> => {
    const updated = await leadsService.updateStatus(id, status)
    setLeads(prev => prev.map(l => l.id === id ? updated : l))
  }

  const deleteLead = async (id: string): Promise<void> => {
    await leadsService.delete(id)
    setLeads(prev => prev.filter(l => l.id !== id))
  }

  return {
    leads,
    loading,
    error,
    createLead,
    updateStatus,
    deleteLead,
    refetch: fetchLeads,
  }
}
