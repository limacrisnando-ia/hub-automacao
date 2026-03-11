'use client'

import { useState } from 'react'
import type { Lead, LeadStatus } from '@/modules/crm/types/lead.types'

interface LeadCardProps {
  lead: Lead
  onStatusChange: (id: string, status: string) => Promise<void>
  onEdit: (lead: Lead) => void
  onDelete: (id: string) => Promise<void>
}

const statusColors: Record<LeadStatus, string> = {
  novo: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300',
  diagnostico: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300',
  proposta: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300',
  negociacao: 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300',
  venda: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300',
  perdido: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300',
}

const statusLabels: Record<LeadStatus, string> = {
  novo: 'Novo',
  diagnostico: 'Diagnóstico',
  proposta: 'Proposta',
  negociacao: 'Negociação',
  venda: 'Venda',
  perdido: 'Perdido',
}

const canalLabels: Record<string, string> = {
  indicacao: 'Indicação',
  formulario: 'Formulário',
  linkedin: 'LinkedIn',
  instagram: 'Instagram',
  direto: 'Direto',
  outro: 'Outro',
}

export function LeadCard({ lead, onStatusChange, onEdit, onDelete }: LeadCardProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [statusMenuOpen, setStatusMenuOpen] = useState(false)
  
  const formatDate = (isoString: string) => {
    return new Date(isoString).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    })
  }

  const handleDelete = async () => {
    if (confirm(`Tem certeza que deseja excluir o lead ${lead.nome}?`)) {
      await onDelete(lead.id)
    }
  }

  return (
    <div className="relative bg-white dark:bg-[#1e1e1e] rounded-lg p-4 shadow-sm border border-gray-200 dark:border-gray-800 hover:border-blue-500/50 transition-colors">
      <div className="flex justify-between items-start mb-2">
        <div className="flex-1">
          <h4 className="font-semibold text-gray-900 dark:text-gray-100 truncate" title={lead.nome}>
            {lead.nome}
          </h4>
          {lead.empresa && (
            <p className="text-sm font-medium text-gray-600 dark:text-gray-400 truncate" title={lead.empresa}>
              {lead.empresa}
            </p>
          )}
        </div>
        
        {/* Dropdown Menu Container */}
        <div className="relative ml-2">
          <button
            onClick={() => {
              setMenuOpen(!menuOpen)
              setStatusMenuOpen(false)
            }}
            className="p-1 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
              <path d="M3 9.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z"/>
            </svg>
          </button>

          {menuOpen && (
            <div className="absolute right-0 mt-1 w-40 bg-white dark:bg-[#252525] border border-gray-200 dark:border-gray-700 rounded-md shadow-lg z-10 py-1">
              
              <div
                className="relative px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer flex justify-between"
                onClick={(e) => {
                  e.stopPropagation()
                  setStatusMenuOpen(!statusMenuOpen)
                }}
              >
                Alterar status
                <span>▸</span>
              </div>

              {statusMenuOpen && (
                <div className="absolute top-0 right-full mr-1 w-36 bg-white dark:bg-[#252525] border border-gray-200 dark:border-gray-700 rounded-md shadow-lg py-1">
                  {(Object.keys(statusLabels) as LeadStatus[]).map((st) => (
                    <div
                      key={st}
                      className={`px-4 py-2 text-sm cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800 ${lead.status === st ? 'opacity-50 cursor-not-allowed' : 'text-gray-700 dark:text-gray-300'}`}
                      onClick={async () => {
                        if (lead.status !== st) {
                          setMenuOpen(false)
                          setStatusMenuOpen(false)
                          await onStatusChange(lead.id, st)
                        }
                      }}
                    >
                      {statusLabels[st]}
                    </div>
                  ))}
                </div>
              )}

              <div
                className="px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer"
                onClick={() => {
                  setMenuOpen(false)
                  onEdit(lead)
                }}
              >
                Editar lead
              </div>
              <div
                className="px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 cursor-pointer"
                onClick={() => {
                  setMenuOpen(false)
                  handleDelete()
                }}
              >
                Excluir lead
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="text-xs text-gray-500 dark:text-gray-400 space-y-1 mb-3">
        <div className="flex items-center gap-1.5 truncate" title={lead.email}>
          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="currentColor" viewBox="0 0 16 16">
            <path d="M.05 3.555A2 2 0 0 1 2 2h12a2 2 0 0 1 1.95 1.555L8 8.414.05 3.555ZM0 4.697v7.104l5.803-3.558L0 4.697ZM6.761 8.83l-6.57 4.027A2 2 0 0 0 2 14h12a2 2 0 0 0 1.808-1.144l-6.57-4.027L8 9.586l-1.239-.757Zm3.436-.586L16 11.801V4.697l-5.803 3.546Z"/>
          </svg>
          {lead.email}
        </div>
        {lead.telefone && (
          <div className="flex items-center gap-1.5 truncate">
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="currentColor" viewBox="0 0 16 16">
              <path fillRule="evenodd" d="M1.885.511a1.745 1.745 0 0 1 2.61.163L6.29 2.98c.329.423.445.974.315 1.494l-.547 2.19a.678.678 0 0 0 .178.643l2.457 2.457a.678.678 0 0 0 .644.178l2.189-.547a1.745 1.745 0 0 1 1.494.315l2.306 1.794c.829.645.905 1.87.163 2.611l-1.034 1.034c-.74.74-1.846 1.065-2.877.702a18.634 18.634 0 0 1-7.01-4.42 18.634 18.634 0 0 1-4.42-7.009c-.362-1.03-.037-2.137.703-2.877L1.885.511z"/>
            </svg>
            {lead.telefone}
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2 mt-auto pt-2 border-t border-gray-100 dark:border-gray-800">
        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusColors[lead.status]}`}>
          {statusLabels[lead.status]}
        </span>
        {lead.canal_origem && (
          <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400">
            {canalLabels[lead.canal_origem] || lead.canal_origem}
          </span>
        )}
        <span className="ml-auto text-[10px] text-gray-400 dark:text-gray-500">
          {formatDate(lead.criado_em)}
        </span>
      </div>
      
      {/* Overlay to close menu when clicking outside */}
      {menuOpen && (
        <div 
          className="fixed inset-0 z-[1]" 
          onClick={() => {
            setMenuOpen(false)
            setStatusMenuOpen(false)
          }} 
        />
      )}
    </div>
  )
}
