export type Plan = 'none' | 'starter' | 'pro'

export type AIProvider = 'openai' | 'anthropic' | 'google'

export type AIModel =
  | 'gpt-4o'
  | 'gpt-4o-mini'
  | 'gpt-4.1-mini'
  | 'claude-sonnet-4-5'
  | 'claude-haiku-4-5'
  | 'gemini-2.0-flash'
  | 'gemini-1.5-flash'

export interface Profile {
  id: string
  email: string
  full_name: string | null
  avatar_url: string | null
  plan: Plan
  stripe_customer_id: string | null
  stripe_subscription_id: string | null
  subscription_status: string | null
  created_at: string
  updated_at: string
}

export interface Agent {
  id: string
  user_id: string
  name: string
  description: string | null
  system_prompt: string
  model: AIModel
  provider: AIProvider
  is_active: boolean
  total_messages: number
  greeting_message: string | null
  created_at: string
  updated_at: string
}

export interface Conversation {
  id: string
  agent_id: string
  user_id: string
  title: string | null
  created_at: string
  updated_at: string
}

export interface Message {
  id: string
  conversation_id: string
  role: 'user' | 'assistant'
  content: string
  tokens_used: number
  created_at: string
}

export interface ApiKey {
  id: string
  user_id: string
  provider: AIProvider
  is_valid: boolean
  created_at: string
  updated_at: string
}

export const MODEL_INFO: Record<AIModel, { label: string; provider: AIProvider; description: string }> = {
  'gpt-4o': { label: 'GPT-4o', provider: 'openai', description: 'Plus puissant OpenAI' },
  'gpt-4o-mini': { label: 'GPT-4o Mini', provider: 'openai', description: 'Rapide et économique' },
  'gpt-4.1-mini': { label: 'GPT-4.1 Mini', provider: 'openai', description: 'Dernière génération économique' },
  'claude-sonnet-4-5': { label: 'Claude Sonnet 4.5', provider: 'anthropic', description: 'Meilleur rapport qualité/vitesse' },
  'claude-haiku-4-5': { label: 'Claude Haiku 4.5', provider: 'anthropic', description: 'Ultra rapide Anthropic' },
  'gemini-2.0-flash': { label: 'Gemini 2.0 Flash', provider: 'google', description: 'Dernière génération Google' },
  'gemini-1.5-flash': { label: 'Gemini 1.5 Flash', provider: 'google', description: 'Rapide et économique' },
}

export const PLAN_LIMITS: Record<Plan, { agents: number; messages: number; label: string }> = {
  none: { agents: 0, messages: 0, label: 'Aucun plan' },
  starter: { agents: 3, messages: 1000, label: 'Starter' },
  pro: { agents: Infinity, messages: Infinity, label: 'Pro' },
}
