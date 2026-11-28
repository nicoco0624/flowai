import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'
import { PLAN_LIMITS } from '@/types'
import type { Plan, AIProvider, AIModel } from '@/types'

export async function GET() {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { data, error } = await supabase
    .from('agents')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json(data)
}

export async function POST(request: Request) {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { data: profile } = await supabase.from('profiles').select('plan').eq('id', user.id).single()
  const plan = (profile?.plan || 'none') as Plan
  const limits = PLAN_LIMITS[plan]

  if (limits.agents !== Infinity) {
    const { count } = await supabase
      .from('agents')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', user.id)

    if ((count || 0) >= limits.agents) {
      return NextResponse.json(
        { error: `Limite atteinte : votre plan ${limits.label} permet ${limits.agents} agent(s). Passez au Pro pour en créer plus.` },
        { status: 403 }
      )
    }
  }

  const body = await request.json()
  const { name, description, system_prompt, greeting_message, model, provider } = body

  if (!name?.trim() || !system_prompt?.trim() || !model) {
    return NextResponse.json({ error: 'Champs requis manquants' }, { status: 400 })
  }

  const { data, error } = await supabase
    .from('agents')
    .insert({
      user_id: user.id,
      name: name.trim(),
      description: description?.trim() || null,
      system_prompt: system_prompt.trim(),
      greeting_message: greeting_message?.trim() || null,
      model: model as AIModel,
      provider: provider as AIProvider,
      is_active: true,
    })
    .select()
    .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json(data, { status: 201 })
}
