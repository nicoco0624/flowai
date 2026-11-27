# FlowAI 🚀

> Génère des revenus automatiques avec l'IA — Agents IA configurables, multi-modèles, dashboard complet.

## Stack

- **Framework** : Next.js 14 (App Router) + TypeScript
- **Base de données** : Supabase (PostgreSQL + Auth)
- **Paiement** : Stripe (abonnements)
- **IA** : OpenAI, Anthropic (Claude), Google (Gemini)
- **Hébergement** : Vercel
- **Design** : Tailwind CSS + Glassmorphism custom

---

## 🛠 Setup en 5 étapes

### 1. Installer les dépendances

```bash
cd /home/nicolas/Projets/flowai
npm install
```

### 2. Supabase

1. Crée un projet sur [supabase.com](https://supabase.com)
2. Va dans **SQL Editor** → colle et exécute le contenu de `supabase/schema.sql`
3. Active les providers OAuth dans **Authentication → Providers** (Google, GitHub)
4. Récupère l'URL et les clés dans **Settings → API**

### 3. Stripe

1. Crée un compte sur [stripe.com](https://stripe.com)
2. Crée deux produits avec abonnements récurrents :
   - **Starter** : 19€/mois → copie le `price_id`
   - **Pro** : 49€/mois → copie le `price_id`
3. Configure le webhook : `https://ton-domaine.vercel.app/api/stripe/webhook`
   - Events : `checkout.session.completed`, `customer.subscription.updated`, `customer.subscription.deleted`

### 4. Variables d'environnement

```bash
cp .env.local.example .env.local
```

Remplis toutes les variables dans `.env.local`.

**ENCRYPTION_KEY** : génère 32 caractères aléatoires :
```bash
openssl rand -base64 32 | head -c 32
```

### 5. Lancer en local

```bash
npm run dev
```

Ouvre [http://localhost:3000](http://localhost:3000)

---

## 🚀 Déployer sur Vercel

```bash
npx vercel
```

Ou via GitHub : connecte ton repo sur [vercel.com](https://vercel.com) et configure les variables d'environnement dans le dashboard Vercel.

---

## 📁 Structure

```
app/
  page.tsx                    # Landing page
  (auth)/login,signup         # Pages d'authentification
  (dashboard)/                # App connectée
    dashboard/                # Vue d'ensemble
    agents/                   # Liste + création + chat
    settings/                 # Profil + clés API + billing
  api/
    agents/                   # CRUD agents + chat streaming
    stripe/                   # Checkout + webhook
    keys/                     # Gestion clés API chiffrées
    profile/                  # Profil utilisateur
components/
  ui/                         # Composants UI custom
  landing/                    # Navbar, Hero, Features, Pricing, Footer
  dashboard/                  # Sidebar, Header mobile
  agents/                     # AgentCard, AgentForm, ChatInterface
lib/
  supabase/                   # Client browser + server + admin
  stripe.ts                   # Config Stripe + plans
  encrypt.ts                  # Chiffrement AES-256 des clés API
  utils.ts                    # Utilitaires
types/index.ts                # Types TypeScript
supabase/schema.sql           # Schéma base de données
```

---

## 💰 Plans

| Feature | Starter (19€/mois) | Pro (49€/mois) |
|---------|-------------------|----------------|
| Agents IA | 3 | Illimité |
| Messages/mois | 1 000 | Illimité |
| Modèles IA | Tous | Tous |
| Support | Email | Prioritaire |

---

## 🔐 Sécurité

- Clés API chiffrées **AES-256-CBC** en base de données
- **RLS Supabase** : chaque utilisateur ne voit que ses données
- Webhook Stripe validé par signature
- Pas de clés en clair dans le code

---

Made with ❤️ et FlowAI
