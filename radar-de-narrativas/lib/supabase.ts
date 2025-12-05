import { createClient } from '@supabase/supabase-js'

// Fallback for development if env vars are missing, to prevent crash on render
const env = (import.meta as any).env || {}
const supabaseUrl = env.VITE_SUPABASE_URL || 'https://placeholder.supabase.co'
const supabaseAnonKey = env.VITE_SUPABASE_ANON_KEY || 'placeholder'

export const isSupabaseConfigured = supabaseUrl !== 'https://placeholder.supabase.co' && supabaseAnonKey !== 'placeholder'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Types
export interface Narrativa {
  id: string
  created_at: string
  user_id: string
  tipo_arquivo: 'audio' | 'image' | 'text'
  arquivo_url?: string
  conteudo_texto?: string
  cidade: string
  observacoes?: string
  transcricao_ia?: string
  sentimento?: 'ataque' | 'apoio' | 'neutro' | 'alerta'
  tema?: string
  resumo_ia?: string
  status: 'pendente' | 'processando' | 'concluido' | 'erro'
  erro_mensagem?: string
}

export interface ResumoDiario {
  id: string
  data: string
  user_id: string
  resumo_estrategico_ia: string
  cidades_risco_ia?: any
  temas_prioritarios_ia?: any
  total_narrativas: number
  total_ataques: number
  total_apoio: number
  total_neutro: number
  created_at: string
}