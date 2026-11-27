import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'
import { encrypt, decrypt } from '@/lib/encrypt'
import type { AIProvider } from '@/types'

export async function GET() {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { data, error } = await supabase
    .from('api_keys')
    .select('id, provider, is_valid, created_at')
    .eq('user_id', user.id)

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json(data)
}

export async function POST(request: Request) {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { provider, key } = await request.json()
  const validProviders: AIProvider[] = ['openai', 'anthropic', 'google']
  if (!validProviders.includes(provider)) {
    return NextResponse.json({ error: 'Provider invalide' }, { status: 400 })
  }
  if (!key || typeof key !== 'string' || key.trim().length < 10) {
    return NextResponse.json({ error: 'Clé API invalide' }, { status: 400 })
  }

  const encrypted_key = encrypt(key.trim())

  const { error } = await supabase.from('api_keys').upsert(
    { user_id: user.id, provider, encrypted_key, is_valid: true, updated_at: new Date().toISOString() },
    { onConflict: 'user_id,provider' }
  )

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ success: true })
}

export async function DELETE(request: Request) {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { searchParams } = new URL(request.url)
  const provider = searchParams.get('provider') as AIProvider

  const { error } = await supabase
    .from('api_keys')
    .delete()
    .eq('user_id', user.id)
    .eq('provider', provider)

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ success: true })
}

export async function getDecryptedKey(userId: string, provider: AIProvider): Promise<string | null> {
  const supabase = createClient()
  const { data } = await supabase
    .from('api_keys')
    .select('encrypted_key')
    .eq('user_id', userId)
    .eq('provider', provider)
    .single()

  if (!data) return null
  try {
    return decrypt(data.encrypted_key)
  } catch {
    return null
  }
}
