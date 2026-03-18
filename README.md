# Didhi-Dawai — Smart Medication Adherence System

A healthcare AI platform built to monitor and improve medication adherence for patients in rural India. Designed for community health workers (ASHAs/ANMs) to track patients, send reminders, and reduce missed doses.

## Features

- **Dashboard** — Real-time adherence overview with charts and patient stats
- **Patient Management** — Add, view, and track individual patient profiles
- **Alerts** — Missed dose and streak-broken notifications with severity levels
- **Analytics** — Village-level adherence trends and insights
- **Achievements & Gamification** — Streak tracking and dose milestones to motivate patients
- **Reports** — Exportable health reports for patients and caregivers
- **Voice/SMS Reminders** — Automated reminders for low-literacy users
- **Family Involvement** — Loop in family contacts for high-risk patients
- **Risk Prediction** — AI-based flagging of patients likely to miss doses
- **Multilingual Support** — i18n ready for regional Indian languages

## Tech Stack

- [Next.js 14](https://nextjs.org) (App Router)
- [Tailwind CSS](https://tailwindcss.com)
- [shadcn/ui](https://ui.shadcn.com) component library
- [Recharts](https://recharts.org) for data visualization
- [Vercel Analytics](https://vercel.com/analytics)

## Getting Started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

## Project Structure

```
app/
├── page.tsx              # Dashboard
├── patients/             # Patient list & individual profiles
├── alerts/               # Missed dose alerts
├── analytics/            # Village-level analytics
├── achievements/         # Gamification & streaks
├── reports/              # Health reports
├── add-patient/          # Add new patient form
└── settings/             # App settings

components/
├── dashboard/            # Overview cards, adherence chart, patient table
├── navigation.tsx        # Sidebar navigation
└── ui/                   # shadcn/ui base components

lib/
├── mock-data.ts          # Patient & dose mock data
├── risk-prediction.ts    # AI risk flagging logic
├── gamification.ts       # Streak & achievement logic
├── voice-sms.ts          # Reminder system
├── family-involvement.ts # Family contact logic
├── health-reports.ts     # Report generation
└── i18n.ts               # Multilingual support
```

---

Built with ❤️ for rural India
