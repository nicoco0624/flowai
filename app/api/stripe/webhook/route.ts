import { stripe } from '@/lib/stripe'
import { createAdminClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'
import type Stripe from 'stripe'

export const runtime = 'nodejs'

export async function POST(request: Request) {
  const body = await request.text()
  const signature = request.headers.get('stripe-signature')!

  let event: Stripe.Event
  try {
    event = stripe.webhooks.constructEvent(body, signature, process.env.STRIPE_WEBHOOK_SECRET!)
  } catch (err) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
  }

  const supabase = createAdminClient()

  switch (event.type) {
    case 'checkout.session.completed': {
      const session = event.data.object as Stripe.Checkout.Session
      const userId = session.metadata?.supabase_user_id
      const plan = session.metadata?.plan
      if (userId && plan) {
        await supabase.from('profiles').update({
          plan,
          stripe_subscription_id: session.subscription as string,
          subscription_status: 'active',
        }).eq('id', userId)
      }
      break
    }

    case 'customer.subscription.updated': {
      const sub = event.data.object as Stripe.Subscription
      const userId = sub.metadata?.supabase_user_id
      if (userId) {
        // plan may be absent on subsequent updates — read it from DB if missing
        let plan = sub.metadata?.plan
        if (!plan && sub.status === 'active') {
          const { data: existing } = await supabase
            .from('profiles')
            .select('plan')
            .eq('id', userId)
            .single()
          plan = existing?.plan || 'none'
        }
        await supabase.from('profiles').update({
          plan: sub.status === 'active' ? plan : 'none',
          subscription_status: sub.status,
        }).eq('id', userId)
      }
      break
    }

    case 'customer.subscription.deleted': {
      const sub = event.data.object as Stripe.Subscription
      const userId = sub.metadata?.supabase_user_id
      if (userId) {
        await supabase.from('profiles').update({
          plan: 'none',
          stripe_subscription_id: null,
          subscription_status: 'canceled',
        }).eq('id', userId)
      }
      break
    }
  }

  return NextResponse.json({ received: true })
}
