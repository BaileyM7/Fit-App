# Gerk — App Development Plan

## What is Gerk?
A fitness app that uses AI to analyze your body composition from a photo, generates personalized workout plans targeting weak areas, tracks progress with a gamified XP system, and uses Apple Watch motion data to verify reps — making it impossible to cheat.

---

## Core Features (MVP)

### 1. Body Scan (AI Vision)
- User takes a photo of their body (front/side)
- Send image to GPT-4V or Claude Vision API with a structured prompt
- AI returns:
  - Estimated body composition (muscle vs fat by region)
  - Weak/lagging muscle groups
  - Recommended focus areas
- Re-scan weekly to track visual progress

### 2. Workout Plan Generator
- Based on body scan output, generate a targeted workout plan
- 3–5 exercises per session focused on lagging areas
- Each exercise has: sets, reps, rest time, instructions
- Plans regenerate as body composition improves

### 3. XP & Gamification
- Every verified workout session awards XP
- XP levels: Beginner → Intermediate → Advanced → Elite → Gerk Mode
- Weekly streak bonuses
- Progress dashboard showing XP history and level

### 4. Anti-Cheat Rep Verification (Apple Watch)
- Integrate with Apple HealthKit / WatchOS
- Use accelerometer + gyroscope data to detect:
  - Exercise type (push-up, squat, curl, etc.)
  - Rep count
  - Range of motion quality
- XP is ONLY awarded for watch-verified reps
- If no Apple Watch: camera-based rep counting as fallback (Phase 2)

### 5. Progress Tracking
- Weekly body re-scan comparison (before/after overlays)
- Muscle group progress charts
- XP timeline and streak history

---

## Tech Stack

### Mobile App
- **Framework**: React Native (iOS + Android from one codebase)
- **Apple Watch**: WatchOS app via React Native Watch Connectivity
- **Camera**: React Native Camera for body scans

### Backend
- **API**: Node.js + Express (or FastAPI if Python preferred)
- **Database**: PostgreSQL (users, workouts, XP, scan history)
- **Storage**: AWS S3 or Supabase Storage (body scan photos)
- **Auth**: Supabase Auth or Firebase Auth

### AI / ML
- **Phase 1**: OpenAI GPT-4V API for body scan analysis (prompt-based)
- **Phase 2**: Fine-tune open source vision model (LLaVA) on user data
- **Rep Counting**: CoreMotion (WatchOS native) + custom ML model trained on PAMAP2/UCI HAR datasets

### Wearable Integration
- **Apple Watch**: HealthKit + CoreMotion via WatchOS
- **Phase 2**: Whoop API for HR/strain data

---

## Data & ML Strategy

### Datasets to Use
| Dataset | Use Case |
|---|---|
| NHANES (CDC) | Body composition baselines |
| UK Biobank | DXA scan data for body fat/muscle mapping |
| PAMAP2 | Wearable accelerometer activity recognition |
| UCI HAR Dataset | Rep/activity classification from motion sensors |
| Human3.6M | Pose estimation for camera-based rep counting |

### ML Roadmap
- **Phase 1**: Prompt GPT-4V with body scan photos → structured JSON output
- **Phase 2**: Fine-tune vision model on accumulated user photos (consented)
- **Phase 3**: Proprietary Gerk body composition model = competitive moat

---

## Monetization

| Tier | Price | Features |
|---|---|---|
| Free | $0 | 1 scan/month, basic workouts, no XP verification |
| Gerk Pro | $9.99/mo | Unlimited scans, verified XP, full history, progress overlays |

**Target**: 1,000 Pro users = ~$10K/mo MRR

---

## Development Phases

### Phase 1 — MVP (0–3 months)
- [ ] Set up React Native project + repo
- [ ] Implement body scan screen (camera → GPT-4V API call → results)
- [ ] Build workout plan generator from scan output
- [ ] Basic XP system (unverified, manual log)
- [ ] Simple progress dashboard
- [ ] User auth + profile (Supabase)
- [ ] Deploy backend API

### Phase 2 — Anti-Cheat (3–6 months)
- [ ] Build WatchOS companion app
- [ ] Integrate CoreMotion for rep detection
- [ ] Gate XP awards behind watch verification
- [ ] Camera-based rep counting fallback (no watch)
- [ ] Improve body scan prompt accuracy

### Phase 3 — Growth (6–12 months)
- [ ] Launch on App Store
- [ ] Implement Gerk Pro paywall (RevenueCat)
- [ ] Social features (leaderboard, friend challenges)
- [ ] Begin collecting consented training data for custom model
- [ ] Whoop integration

---

## Repo Setup & Git Rules

- Main branch: `main`
- All changes via Pull Request — no direct commits to main
- Branch protection rules enabled:
  - Require PR before merging
  - Require 1 approval
  - Do not allow bypassing (applies to repo owner too)
  - Require status checks to pass (CI tests)
- GitHub Actions CI: lint + test on every PR

---

## App Name & Branding

- **Name**: Gerk
- **Tagline**: "Earn every rep."
- **Core differentiator**: The only fitness app where you can't fake your progress
- **Tone**: Raw, competitive, no-fluff — earns trust through verification

---

## Privacy & Legal Notes

- Body photos are sensitive PII — encrypt at rest and in transit
- Never use body photos for training without explicit user consent + opt-in
- Do NOT make medical claims in App Store listing (avoid App Store rejection)
- Add clear Terms of Service covering photo data usage