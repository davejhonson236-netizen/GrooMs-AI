# GrooMs - Social Media Command Center

A personal dashboard for managing content across Instagram, TikTok, YouTube, and Pinterest, with n8n and Make automation integration.

## Tech Stack

- **Frontend:** Next.js 14 (App Router) + TypeScript
- **Styling:** Tailwind CSS v3 + shadcn/ui
- **State:** Zustand
- **Data Fetching:** TanStack Query (React Query v5)
- **Database:** Supabase (PostgreSQL + Auth + Realtime)
- **Backend:** Next.js API Routes + Supabase Edge Functions
- **Deployment:** Vercel

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm (recommended) or npm
- Supabase project

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd grooms

# Install dependencies
pnpm install

# Copy environment variables
cp .env.local.example .env.local

# Run development server
pnpm dev
```

### Environment Variables

Create a `.env.local` file with the following variables:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# Instagram
INSTAGRAM_APP_ID=your_instagram_app_id
INSTAGRAM_APP_SECRET=your_instagram_app_secret

# TikTok
TIKTOK_CLIENT_KEY=your_tiktok_client_key
TIKTOK_CLIENT_SECRET=your_tiktok_client_secret

# YouTube
YOUTUBE_CLIENT_ID=your_youtube_client_id
YOUTUBE_CLIENT_SECRET=your_youtube_client_secret

# Pinterest
PINTEREST_APP_ID=your_pinterest_app_id
PINTEREST_APP_SECRET=your_pinterest_app_secret

# Webhooks
WEBHOOK_SECRET=your_webhook_secret

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Database Setup

Run the SQL migrations in your Supabase dashboard:

1. Go to SQL Editor in Supabase
2. Run `supabase/migrations/001_initial_schema.sql`
3. Run `supabase/migrations/002_enable_rls.sql`

## Features

- **Dashboard Overview** - KPI cards, platform sparklines, upcoming posts, recent automations
- **Content Calendar** - Monthly/week view, create/edit posts, platform multi-select
- **Analytics** - Platform-specific metrics, follower growth charts, impressions data
- **Automations** - n8n/Make flow management, webhook logs, manual triggers

## Project Structure

```
grooms/
├── app/                    # Next.js App Router
│   ├── (auth)/            # Authentication pages
│   ├── (dashboard)/       # Dashboard pages
│   └── api/               # API routes
├── components/            # React components
│   ├── ui/                # shadcn/ui primitives
│   ├── layout/            # Layout components
│   ├── dashboard/         # Dashboard components
│   ├── calendar/          # Calendar components
│   ├── analytics/         # Analytics components
│   └── automations/       # Automation components
├── lib/                   # Utility functions
│   ├── supabase/          # Supabase clients
│   └── api/               # Social platform API wrappers
├── hooks/                 # React hooks
├── stores/                # Zustand stores
├── types/                 # TypeScript types
└── supabase/              # Database migrations
```

## API Integrations

- **Instagram Graph API** - OAuth 2.0, media, insights
- **TikTok Content Posting API** - OAuth 2.0, video list, analytics
- **YouTube Data API v3 + Analytics API** - OAuth 2.0, channel, videos
- **Pinterest API v5** - OAuth 2.0, user account, pins

## Webhooks

- `POST /api/webhooks/n8n` - n8n workflow events
- `POST /api/webhooks/make` - Make scenario events

Validate webhooks using the `X-GrooMs-Secret` header.

## License

MIT
