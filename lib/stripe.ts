import Stripe from 'stripe'

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2024-06-20',
  typescript: true,
})

export const PLANS = {
  starter: {
    name: 'Starter',
    price: 19,
    priceId: process.env.STRIPE_STARTER_PRICE_ID!,
    features: [
      "3 agents IA",
      "1 000 messages/mois",
      "OpenAI, Claude, Gemini",
      "Dashboard complet",
      "Support par email",
    ],
  },
  pro: {
    name: 'Pro',
    price: 49,
    priceId: process.env.STRIPE_PRO_PRICE_ID!,
    features: [
      "Agents IA illimités",
      "Messages illimités",
      "OpenAI, Claude, Gemini",
      "Dashboard avancé + analytics",
      "Support prioritaire",
      "API access",
    ],
  },
}
