'use client'

import { useState } from 'react'
import { useLeads } from '../hooks/useLeads'
import { LeadCard } from './LeadCard'
import { LeadForm } from './LeadForm'
import type { LeadStatus, CreateLeadDTO } from '../types/lead.types'

const STATUS_COLUMNS: { id: LeadStatus; label: string }[] = [
  { id: 'novo', label: 'Novo' },
  { id: 'diagnostico', label: 'Diagnóstico' },
  { id: 'proposta', label: 'Proposta' },
  { id: 'negociacao', label: 'Negociação' },
  { id: 'venda', label: 'Venda' },
  { id: 'perdido', label: 'Perdido' },
]

export function LeadPipeline() {
  const [search, setSearch] = useState('')
  const { leads, loading, error, createLead, updateStatus, deleteLead } = useLeads()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [toast, setToast] = useState<{ type: 'success' | 'error', message: string } | null>(null)

  const showToast = (type: 'success' | 'error', message: string) => {
    setToast({ type, message })
    setTimeout(() => setToast(null), 3000)
  }

  const handleCreateLead = async (dto: CreateLeadDTO) => {
    try {
      setIsSubmitting(true)
      await createLead(dto)
      showToast('success', 'Lead adicionado com sucesso!')
      setIsModalOpen(false)
    } catch {
      showToast('error', 'Falha ao criar lead. Tente novamente.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const filteredLeads = leads.filter(lead => {
    if (!search) return true
    const term = search.toLowerCase()
    return (
      lead.nome.toLowerCase().includes(term) ||
      lead.email.toLowerCase().includes(term) ||
      (lead.empresa?.toLowerCase().includes(term))
    )
  })

  return (
    <div className="flex flex-col h-full bg-gray-50 dark:bg-[#121212]">
      {/* Header */}
      <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-6 bg-white dark:bg-[#1e1e1e] border-b border-gray-200 dark:border-gray-800 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">CRM — Pipeline de Leads</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Gerencie os potenciais contatos e clientes</p>
        </div>
        
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
              <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z"/>
            </svg>
            <input
              type="text"
              placeholder="Buscar (nome, email, empresa)"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm border border-gray-300 dark:border-gray-700 rounded-md bg-white dark:bg-[#252525] focus:outline-none focus:ring-2 focus:ring-blue-500 text-foreground"
            />
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="whitespace-nowrap bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
          >
            Novo Lead
          </button>
        </div>
      </header>

      {/* Main Board */}
      <main className="flex-1 overflow-x-auto p-6">
        {error && (
          <div className="mb-6 p-4 bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300 rounded-md">
            {error}
          </div>
        )}

        <div className="flex gap-6 h-full items-start min-w-max pb-4">
          {STATUS_COLUMNS.map((col) => {
            const columnLeads = filteredLeads.filter(l => l.status === col.id)
            
            return (
              <div 
                key={col.id} 
                className="w-80 flex flex-col max-h-full bg-gray-100 dark:bg-[#1a1a1a] rounded-lg border border-gray-200 dark:border-gray-800/60"
              >
                {/* Column Header */}
                <div className="p-3 border-b border-gray-200 dark:border-gray-800/60 flex justify-between items-center bg-gray-100 dark:bg-[#1a1a1a] rounded-t-lg">
                  <h3 className="font-semibold text-gray-700 dark:text-gray-300">
                    {col.label}
                  </h3>
                  <span className="bg-gray-200 dark:bg-[#2a2a2a] text-gray-600 dark:text-gray-400 text-xs font-semibold px-2 py-1 rounded-full">
                    {columnLeads.length}
                  </span>
                </div>

                {/* Column Body */}
                <div className="flex-1 overflow-y-auto p-3 space-y-3 min-h-[150px]">
                  {loading ? (
                    // Skeleton loader
                    Array.from({ length: 2 }).map((_, i) => (
                      <div key={i} className="bg-white dark:bg-[#252525] rounded-lg p-4 shadow-sm animate-pulse border border-gray-200 dark:border-gray-800">
                        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4 mb-3"></div>
                        <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/2 mb-2"></div>
                        <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-5/6 mb-4"></div>
                        <div className="flex gap-2">
                          <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded-full w-16"></div>
                          <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded-full w-16"></div>
                        </div>
                      </div>
                    ))
                  ) : columnLeads.length > 0 ? (
                    columnLeads.map(lead => (
                      <LeadCard
                        key={lead.id}
                        lead={lead}
                        onStatusChange={updateStatus}
                        onEdit={(lead) => {
                          // Aqui poderia abrir o mesmo modal com os dados carregados ou redirecionar
                          // O usuário pediu apenas "editar", como um placeholder básico
                          alert(`Editar lead não implementado: ${lead.nome}`)
                        }}
                        onDelete={deleteLead}
                      />
                    ))
                  ) : (
                    <div className="h-full flex items-center justify-center border-2 border-dashed border-gray-200 dark:border-gray-800/60 rounded-lg opacity-50">
                      <p className="text-sm text-gray-500 dark:text-gray-400 py-6">
                        Nenhum lead
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </main>

      {/* Modal / Dialog Novo Lead */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-[#1e1e1e] rounded-xl shadow-xl w-full max-w-lg border border-gray-200 dark:border-gray-800 overflow-hidden flex flex-col max-h-[90vh]">
            <div className="p-4 border-b border-gray-200 dark:border-gray-800">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Adicionar Novo Lead</h2>
            </div>
            <div className="p-6 overflow-y-auto">
              <LeadForm 
                onSubmit={handleCreateLead}
                onCancel={() => setIsModalOpen(false)}
                loading={isSubmitting}
              />
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div className={`fixed bottom-6 right-6 px-4 py-3 rounded-md shadow-lg flex items-center gap-3 z-50 text-white animate-fade-in-up ${
          toast.type === 'success' ? 'bg-green-600' : 'bg-red-600'
        }`}>
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  )
}
