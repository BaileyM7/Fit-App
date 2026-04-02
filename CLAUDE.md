# Gerk — AI Fitness App

## Project Overview
Gerk is an AI-powered fitness app that analyzes body composition from photos, generates personalized workout plans, and uses a gamified XP system. Phase 2 adds Apple Watch rep verification.

## Tech Stack
- **Monorepo**: npm workspaces (`packages/shared`, `apps/api`, `apps/mobile`)
- **Backend**: Node.js + Express + TypeScript
- **Mobile**: React Native CLI (bare workflow) + TypeScript
- **Database**: PostgreSQL
- **Auth & Storage**: Supabase (auth + file storage only, not full BaaS)
- **AI**: OpenAI GPT-4V / Claude Vision (abstracted behind provider interface)
- **Validation**: Zod (shared between frontend and backend)

## Architecture
- Backend follows layered architecture: Route → Controller → Service → Repository → DB
- `@gerk/shared` package contains types, constants, and Zod validators used by both frontend and backend
- State management: Zustand stores in mobile app
- Navigation: React Navigation (bottom tabs + native stack)

## Git Workflow
- Branch off `develop`, PR to `develop`, `develop` → `main`
- Branch naming: `feature/FIT-<number>-description` or `bugfix/FIT-<number>-description`
- Commit prefix: `FIT-<number> description`
- Never push directly to `develop` or `main`

## Key Conventions
- TypeScript strict mode throughout
- ESLint + Prettier for formatting
- Consistent API error envelope: `{ error: { code, message, details? } }`
- API responses: `{ success: boolean, data: T, error?: string }`
- All API routes under `/api/v1`
