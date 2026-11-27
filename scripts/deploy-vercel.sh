#!/usr/bin/env bash
# Script de déploiement FlowAI sur Vercel
# Usage: bash scripts/deploy-vercel.sh
set -e

echo "🚀 Déploiement FlowAI sur Vercel..."
echo ""

# 1. Merge les changements du worktree dans main
echo "📦 Merge des changements..."
cd /home/nicolas/Projets/flowai
git fetch --all
git merge .claude/worktrees/crispy-popping-zebra || true

# 2. Push sur GitHub
echo "📤 Push sur GitHub..."
git push origin main

# 3. Configure les variables d'environnement Vercel
echo "⚙️  Configuration des variables d'environnement Vercel..."

ENV_FILE=".env.local"
if [ ! -f "$ENV_FILE" ]; then
  echo "❌ .env.local introuvable. Crée-le d'abord."
  exit 1
fi

# Charge les variables
source <(grep -v '^#' $ENV_FILE | grep -v '^$' | sed 's/=\(.*\)/="\1"/')

VERCEL_ENV_VARS=(
  "NEXT_PUBLIC_SUPABASE_URL"
  "NEXT_PUBLIC_SUPABASE_ANON_KEY"
  "SUPABASE_SERVICE_ROLE_KEY"
  "STRIPE_SECRET_KEY"
  "NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY"
  "STRIPE_WEBHOOK_SECRET"
  "STRIPE_STARTER_PRICE_ID"
  "STRIPE_PRO_PRICE_ID"
  "ENCRYPTION_KEY"
)

for VAR in "${VERCEL_ENV_VARS[@]}"; do
  VALUE="${!VAR}"
  if [ -n "$VALUE" ]; then
    echo "  → $VAR"
    echo "$VALUE" | vercel env add "$VAR" production --force 2>/dev/null || true
  fi
done

# NEXT_PUBLIC_APP_URL = URL Vercel de prod
echo "  → NEXT_PUBLIC_APP_URL (sera l'URL Vercel)"

# 4. Déploiement en production
echo ""
echo "🚀 Déploiement en production..."
vercel --prod --yes

echo ""
echo "✅ FlowAI est déployé !"
echo ""
echo "⚠️  N'oublie pas de mettre à jour NEXT_PUBLIC_APP_URL avec l'URL de prod :"
echo "   vercel env add NEXT_PUBLIC_APP_URL production"
echo ""
echo "⚠️  Et de configurer le webhook Stripe avec l'URL de prod :"
echo "   https://dashboard.stripe.com/webhooks"
