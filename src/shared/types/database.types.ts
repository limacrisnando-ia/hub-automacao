export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      leads: {
        Row: {
          id: string
          nome: string
          empresa: string | null
          email: string
          telefone: string | null
          canal_origem: 'indicacao' | 'formulario' | 'linkedin' | 'instagram' | 'direto' | 'outro' | null
          status: 'novo' | 'diagnostico' | 'proposta' | 'negociacao' | 'venda' | 'perdido'
          notas: string | null
          criado_em: string
          atualizado_em: string
          deletado_em: string | null
        }
        Insert: {
          id?: string
          nome: string
          empresa?: string | null
          email: string
          telefone?: string | null
          canal_origem?: 'indicacao' | 'formulario' | 'linkedin' | 'instagram' | 'direto' | 'outro' | null
          status?: 'novo' | 'diagnostico' | 'proposta' | 'negociacao' | 'venda' | 'perdido'
          notas?: string | null
          criado_em?: string
          atualizado_em?: string
          deletado_em?: string | null
        }	
        Update: {
          id?: string
          nome?: string
          empresa?: string | null
          email?: string
          telefone?: string | null
          canal_origem?: 'indicacao' | 'formulario' | 'linkedin' | 'instagram' | 'direto' | 'outro' | null
          status?: 'novo' | 'diagnostico' | 'proposta' | 'negociacao' | 'venda' | 'perdido'
          notas?: string | null
          criado_em?: string
          atualizado_em?: string
          deletado_em?: string | null
        }
          Relationships: []
      }
      diagnosticos: {
        Row: {
          id: string
          lead_id: string
          tipo_negocio: string | null
          canais_aquisicao: string[] | null
          ferramentas: string[] | null
          processos: string | null
          gargalos: string | null
          texto_livre: string | null
          ia_analise: Json | null
          ia_status: 'pendente' | 'processando' | 'concluido' | 'erro'
          criado_em: string
          atualizado_em: string
        }
        Insert: {
          id?: string
          lead_id: string
          tipo_negocio?: string | null
          canais_aquisicao?: string[] | null
          ferramentas?: string[] | null
          processos?: string | null
          gargalos?: string | null
          texto_livre?: string | null
          ia_analise?: Json | null
          ia_status?: 'pendente' | 'processando' | 'concluido' | 'erro'
          criado_em?: string
          atualizado_em?: string
        }	
        Update: {
          id?: string
          lead_id?: string
          tipo_negocio?: string | null
          canais_aquisicao?: string[] | null
          ferramentas?: string[] | null
          processos?: string | null
          gargalos?: string | null
          texto_livre?: string | null
          ia_analise?: Json | null
          ia_status?: 'pendente' | 'processando' | 'concluido' | 'erro'
          criado_em?: string
          atualizado_em?: string
        }
          Relationships: []
      }
      escopos: {
        Row: {
          id: string
          lead_id: string
          diagnostico_id: string | null
          descricao_solucao: string | null
          sugestoes_ia: Json | null
          entregaveis: string[] | null
          prazo_estimado: string | null
          status: 'rascunho' | 'revisao' | 'aprovado'
          criado_em: string
          atualizado_em: string
        }
        Insert: {
          id?: string
          lead_id: string
          diagnostico_id?: string | null
          descricao_solucao?: string | null
          sugestoes_ia?: Json | null
          entregaveis?: string[] | null
          prazo_estimado?: string | null
          status?: 'rascunho' | 'revisao' | 'aprovado'
          criado_em?: string
          atualizado_em?: string
        }	
        Update: {
          id?: string
          lead_id?: string
          diagnostico_id?: string | null
          descricao_solucao?: string | null
          sugestoes_ia?: Json | null
          entregaveis?: string[] | null
          prazo_estimado?: string | null
          status?: 'rascunho' | 'revisao' | 'aprovado'
          criado_em?: string
          atualizado_em?: string
        }
          Relationships: []
      }
      propostas: {
        Row: {
          id: string
          lead_id: string
          escopo_id: string | null
          descricao: string | null
          entregaveis: string[] | null
          prazo: string | null
          investimento: number | null
          moeda: string
          status: 'rascunho' | 'enviada' | 'aprovada' | 'recusada' | 'expirada'
          pdf_url: string | null
          enviada_em: string | null
          criado_em: string
          atualizado_em: string
        }
        Insert: {
          id?: string
          lead_id: string
          escopo_id?: string | null
          descricao?: string | null
          entregaveis?: string[] | null
          prazo?: string | null
          investimento?: number | null
          moeda?: string
          status?: 'rascunho' | 'enviada' | 'aprovada' | 'recusada' | 'expirada'
          pdf_url?: string | null
          enviada_em?: string | null
          criado_em?: string
          atualizado_em?: string
        }	
        Update: {
          id?: string
          lead_id?: string
          escopo_id?: string | null
          descricao?: string | null
          entregaveis?: string[] | null
          prazo?: string | null
          investimento?: number | null
          moeda?: string
          status?: 'rascunho' | 'enviada' | 'aprovada' | 'recusada' | 'expirada'
          pdf_url?: string | null
          enviada_em?: string | null
          criado_em?: string
          atualizado_em?: string
        }
          Relationships: []
      }
      contratos: {
        Row: {
          id: string
          lead_id: string
          proposta_id: string
          status: 'gerado' | 'enviado' | 'assinado' | 'cancelado'
          documento_url: string | null
          assinatura_url: string | null
          assinado_em: string | null
          provider_ref: string | null
          criado_em: string
          atualizado_em: string
        }
        Insert: {
          id?: string
          lead_id: string
          proposta_id: string
          status?: 'gerado' | 'enviado' | 'assinado' | 'cancelado'
          documento_url?: string | null
          assinatura_url?: string | null
          assinado_em?: string | null
          provider_ref?: string | null
          criado_em?: string
          atualizado_em?: string
        }	
        Update: {
          id?: string
          lead_id?: string
          proposta_id?: string
          status?: 'gerado' | 'enviado' | 'assinado' | 'cancelado'
          documento_url?: string | null
          assinatura_url?: string | null
          assinado_em?: string | null
          provider_ref?: string | null
          criado_em?: string
          atualizado_em?: string
        }
          Relationships: []
      }
      pagamentos: {
        Row: {
          id: string
          contrato_id: string
          valor: number
          moeda: string
          status: 'pendente' | 'confirmado' | 'falhou' | 'reembolsado'
          gateway: string | null
          gateway_ref: string | null
          confirmado_em: string | null
          criado_em: string
        }
        Insert: {
          id?: string
          contrato_id: string
          valor: number
          moeda?: string
          status?: 'pendente' | 'confirmado' | 'falhou' | 'reembolsado'
          gateway?: string | null
          gateway_ref?: string | null
          confirmado_em?: string | null
          criado_em?: string
        }	
        Update: {
          id?: string
          contrato_id?: string
          valor?: number
          moeda?: string
          status?: 'pendente' | 'confirmado' | 'falhou' | 'reembolsado'
          gateway?: string | null
          gateway_ref?: string | null
          confirmado_em?: string | null
          criado_em?: string
        }
          Relationships: []
      }
      projetos: {
        Row: {
          id: string
          lead_id: string
          contrato_id: string
          nome: string
          tipo_solucao: string | null
          status: 'onboarding' | 'ativo' | 'pausado' | 'concluido' | 'cancelado'
          iniciado_em: string | null
          criado_em: string
          atualizado_em: string
          deletado_em: string | null
        }
        Insert: {
          id?: string
          lead_id: string
          contrato_id: string
          nome: string
          tipo_solucao?: string | null
          status?: 'onboarding' | 'ativo' | 'pausado' | 'concluido' | 'cancelado'
          iniciado_em?: string | null
          criado_em?: string
          atualizado_em?: string
          deletado_em?: string | null
        }	
        Update: {
          id?: string
          lead_id?: string
          contrato_id?: string
          nome?: string
          tipo_solucao?: string | null
          status?: 'onboarding' | 'ativo' | 'pausado' | 'concluido' | 'cancelado'
          iniciado_em?: string | null
          criado_em?: string
          atualizado_em?: string
          deletado_em?: string | null
        }
          Relationships: []
      }
      onboardings: {
        Row: {
          id: string
          projeto_id: string
          formulario_json: Json | null
          respostas_json: Json | null
          status: 'pendente' | 'em_andamento' | 'concluido'
          concluido_em: string | null
          criado_em: string
          atualizado_em: string
        }
        Insert: {
          id?: string
          projeto_id: string
          formulario_json?: Json | null
          respostas_json?: Json | null
          status?: 'pendente' | 'em_andamento' | 'concluido'
          concluido_em?: string | null
          criado_em?: string
          atualizado_em?: string
        }	
        Update: {
          id?: string
          projeto_id?: string
          formulario_json?: Json | null
          respostas_json?: Json | null
          status?: 'pendente' | 'em_andamento' | 'concluido'
          concluido_em?: string | null
          criado_em?: string
          atualizado_em?: string
        }
          Relationships: []
      }
      templates: {
        Row: {
          id: string
          nome: string
          slug: string
          descricao: string | null
          categoria: string | null
          tipo_solucao: string[] | null
          fluxo_json: Json | null
          prompts_json: Json | null
          estrutura_dados: Json | null
          instrucoes: string | null
          ativo: boolean
          versao: string
          criado_em: string
          atualizado_em: string
        }
        Insert: {
          id?: string
          nome: string
          slug: string
          descricao?: string | null
          categoria?: string | null
          tipo_solucao?: string[] | null
          fluxo_json?: Json | null
          prompts_json?: Json | null
          estrutura_dados?: Json | null
          instrucoes?: string | null
          ativo?: boolean
          versao?: string
          criado_em?: string
          atualizado_em?: string
        }	
        Update: {
          id?: string
          nome?: string
          slug?: string
          descricao?: string | null
          categoria?: string | null
          tipo_solucao?: string[] | null
          fluxo_json?: Json | null
          prompts_json?: Json | null
          estrutura_dados?: Json | null
          instrucoes?: string | null
          ativo?: boolean
          versao?: string
          criado_em?: string
          atualizado_em?: string
        }
          Relationships: []
      }
      eventos: {
        Row: {
          id: string
          tipo: 'lead_criado' | 'diagnostico_finalizado' | 'proposta_aprovada' | 'contrato_assinado' | 'pagamento_confirmado' | 'onboarding_concluido' | 'template_instanciado'
          entidade: string
          entidade_id: string
          payload: Json | null
          status: 'pendente' | 'processando' | 'processado' | 'erro'
          erro_msg: string | null
          processado_em: string | null
          criado_em: string
        }
        Insert: {
          id?: string
          tipo: 'lead_criado' | 'diagnostico_finalizado' | 'proposta_aprovada' | 'contrato_assinado' | 'pagamento_confirmado' | 'onboarding_concluido' | 'template_instanciado'
          entidade: string
          entidade_id: string
          payload?: Json | null
          status?: 'pendente' | 'processando' | 'processado' | 'erro'
          erro_msg?: string | null
          processado_em?: string | null
          criado_em?: string
        }	
        Update: {
          id?: string
          tipo?: 'lead_criado' | 'diagnostico_finalizado' | 'proposta_aprovada' | 'contrato_assinado' | 'pagamento_confirmado' | 'onboarding_concluido' | 'template_instanciado'
          entidade?: string
          entidade_id?: string
          payload?: Json | null
          status?: 'pendente' | 'processando' | 'processado' | 'erro'
          erro_msg?: string | null
          processado_em?: string | null
          criado_em?: string
        }
          Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}

