// Tipos de status
export type LeadStatus     = 'novo' | 'diagnostico' | 'proposta' | 'negociacao' | 'venda' | 'perdido'
export type PropostaStatus = 'rascunho' | 'enviada' | 'aprovada' | 'recusada' | 'expirada'
export type ContratoStatus = 'gerado' | 'enviado' | 'assinado' | 'cancelado'
export type PagamentoStatus = 'pendente' | 'confirmado' | 'falhou' | 'reembolsado'
export type ProjetoStatus  = 'onboarding' | 'ativo' | 'pausado' | 'concluido' | 'cancelado'
export type EventoStatus   = 'pendente' | 'processando' | 'processado' | 'erro'
export type IAStatus       = 'pendente' | 'processando' | 'concluido' | 'erro'

// Entidades principais
export interface Lead {
  id: string
  nome: string
  empresa: string | null
  email: string
  telefone: string | null
  canal_origem: string | null
  status: LeadStatus
  notas: string | null
  criado_em: string
  atualizado_em: string
  deletado_em: string | null
}

export interface Diagnostico {
  id: string
  lead_id: string
  tipo_negocio: string | null
  canais_aquisicao: string[] | null
  ferramentas: string[] | null
  processos: string | null
  gargalos: string | null
  texto_livre: string | null
  ia_analise: IAAnalise | null
  ia_status: IAStatus
  criado_em: string
  atualizado_em: string
}

export interface IAAnalise {
  resumo: string
  padroes: string[]
  sugestoes: Array<{
    titulo: string
    descricao: string
    prioridade: 'alta' | 'media' | 'baixa'
  }>
}

export interface Escopo {
  id: string
  lead_id: string
  diagnostico_id: string | null
  descricao_solucao: string | null
  sugestoes_ia: object | null
  entregaveis: string[] | null
  prazo_estimado: string | null
  status: 'rascunho' | 'revisao' | 'aprovado'
  criado_em: string
  atualizado_em: string
}

export interface Proposta {
  id: string
  lead_id: string
  escopo_id: string | null
  descricao: string | null
  entregaveis: string[] | null
  prazo: string | null
  investimento: number | null
  moeda: string
  status: PropostaStatus
  pdf_url: string | null
  enviada_em: string | null
  criado_em: string
  atualizado_em: string
}

export interface Contrato {
  id: string
  lead_id: string
  proposta_id: string
  status: ContratoStatus
  documento_url: string | null
  assinatura_url: string | null
  assinado_em: string | null
  provider_ref: string | null
  criado_em: string
  atualizado_em: string
}

export interface Pagamento {
  id: string
  contrato_id: string
  valor: number
  moeda: string
  status: PagamentoStatus
  gateway: string | null
  gateway_ref: string | null
  confirmado_em: string | null
  criado_em: string
}

export interface Projeto {
  id: string
  lead_id: string
  contrato_id: string
  nome: string
  tipo_solucao: string | null
  status: ProjetoStatus
  iniciado_em: string | null
  criado_em: string
  atualizado_em: string
  deletado_em: string | null
}

export interface Onboarding {
  id: string
  projeto_id: string
  formulario_json: FormField[] | null
  respostas_json: Record<string, unknown> | null
  status: 'pendente' | 'em_andamento' | 'concluido'
  concluido_em: string | null
  criado_em: string
  atualizado_em: string
}

export interface FormField {
  campo: string
  tipo: 'text' | 'textarea' | 'select' | 'multiselect' | 'url' | 'number'
  label: string
  obrigatorio: boolean
  opcoes?: string[]
  placeholder?: string
}

export interface Template {
  id: string
  nome: string
  slug: string
  descricao: string | null
  categoria: string | null
  tipo_solucao: string[] | null
  fluxo_json: object | null
  prompts_json: object | null
  estrutura_dados: object | null
  instrucoes: string | null
  ativo: boolean
  versao: string
  criado_em: string
  atualizado_em: string
}

export interface Evento {
  id: string
  tipo: string
  entidade: string
  entidade_id: string
  payload: object | null
  status: EventoStatus
  erro_msg: string | null
  processado_em: string | null
  criado_em: string
}

// Utilitários
export interface ApiResponse<T> {
  data: T | null
  error: string | null
}

export interface PaginatedResult<T> {
  data: T[]
  total: number
  page: number
  per_page: number
}
