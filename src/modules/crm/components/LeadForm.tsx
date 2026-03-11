'use client'

import { useState } from 'react'
import type { CreateLeadDTO } from '@/modules/crm/types/lead.types'

interface LeadFormProps {
  onSubmit: (dto: CreateLeadDTO) => Promise<void>
  onCancel: () => void
  loading?: boolean
}

export function LeadForm({ onSubmit, onCancel, loading }: LeadFormProps) {
  const [formData, setFormData] = useState<CreateLeadDTO>({
    nome: '',
    email: '',
    empresa: '',
    telefone: '',
    canal_origem: 'outro',
    notas: '',
  })
  
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validate = () => {
    const newErrors: Record<string, string> = {}
    if (!formData.nome.trim()) {
      newErrors.nome = 'Nome é obrigatório'
    }
    if (!formData.email.trim()) {
      newErrors.email = 'E-mail é obrigatório'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'E-mail inválido'
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    await onSubmit(formData)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
    if (errors[e.target.name]) {
      setErrors(prev => ({ ...prev, [e.target.name]: '' }))
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-foreground">
      <div>
        <label htmlFor="nome" className="block text-sm font-medium mb-1 dark:text-gray-200">
          Nome *
        </label>
        <input
          id="nome"
          name="nome"
          type="text"
          value={formData.nome}
          onChange={handleChange}
          className={`w-full p-2 border rounded bg-transparent dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            errors.nome ? 'border-red-500' : ''
          }`}
          disabled={loading}
        />
        {errors.nome && <p className="text-red-500 text-xs mt-1">{errors.nome}</p>}
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium mb-1 dark:text-gray-200">
          E-mail *
        </label>
        <input
          id="email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          className={`w-full p-2 border rounded bg-transparent dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            errors.email ? 'border-red-500' : ''
          }`}
          disabled={loading}
        />
        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
      </div>

      <div>
        <label htmlFor="empresa" className="block text-sm font-medium mb-1 dark:text-gray-200">
          Empresa
        </label>
        <input
          id="empresa"
          name="empresa"
          type="text"
          value={formData.empresa || ''}
          onChange={handleChange}
          className="w-full p-2 border rounded bg-transparent dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          disabled={loading}
        />
      </div>

      <div>
        <label htmlFor="telefone" className="block text-sm font-medium mb-1 dark:text-gray-200">
          Telefone
        </label>
        <input
          id="telefone"
          name="telefone"
          type="text"
          value={formData.telefone || ''}
          onChange={handleChange}
          className="w-full p-2 border rounded bg-transparent dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          disabled={loading}
        />
      </div>

      <div>
        <label htmlFor="canal_origem" className="block text-sm font-medium mb-1 dark:text-gray-200">
          Canal de Origem
        </label>
        <select
          id="canal_origem"
          name="canal_origem"
          value={formData.canal_origem || ''}
          onChange={handleChange}
          className="w-full p-2 border rounded bg-transparent dark:border-gray-700 dark:bg-[#121212] focus:outline-none focus:ring-2 focus:ring-blue-500"
          disabled={loading}
        >
          <option value="indicacao">Indicação</option>
          <option value="formulario">Formulário</option>
          <option value="linkedin">LinkedIn</option>
          <option value="instagram">Instagram</option>
          <option value="direto">Direto</option>
          <option value="outro">Outro</option>
        </select>
      </div>

      <div>
        <label htmlFor="notas" className="block text-sm font-medium mb-1 dark:text-gray-200">
          Notas
        </label>
        <textarea
          id="notas"
          name="notas"
          value={formData.notas || ''}
          onChange={handleChange}
          className="w-full p-2 border rounded bg-transparent dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[100px]"
          disabled={loading}
        />
      </div>

      <div className="flex justify-end gap-3 mt-4">
        <button
          type="button"
          onClick={onCancel}
          disabled={loading}
          className="px-4 py-2 rounded border dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors disabled:opacity-50"
        >
          Cancelar
        </button>
        <button
          type="submit"
          disabled={loading}
          className="px-4 py-2 rounded bg-blue-600 hover:bg-blue-700 text-white transition-colors disabled:opacity-50 flex items-center justify-center min-w-[100px]"
        >
          {loading ? (
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
          ) : (
            'Salvar'
          )}
        </button>
      </div>
    </form>
  )
}
