# AgriBridge Farm Solutions - Project Setup & Architecture Guide

Welcome to the **AgriBridge Farm Solutions** platform. This guide outlines the overall architecture, folder structure, API setup, database schema, and deployment process.

## 🏗 System Architecture

- **Frontend**: Next.js 14+ (App Router), React, Tailwind CSS, Lucide Icons, Recharts for Analytics
- **Backend & Database**: Supabase (PostgreSQL, Authentication, Row-Level Security, Edge Functions)
- **State Management & Data Fetching**: Supabase SDK, React Context / Zustand (Optional)
- **Deployment**: Vercel (Frontend), Supabase (Backend/Database)

## 📁 Folder Structure

```
e:/AgriBridge Farm Solutions/
├── src/
│   ├── app/                  # Next.js App Router (Pages & API routes)
│   │   ├── admin/            # Admin Dashboard routes
│   │   ├── staff/            # Staff Dashboard routes
│   │   ├── farmer/           # Farmer Dashboard routes
│   │   ├── marketplace/      # Public market module
│   │   ├── auth/             # Login & Registration
│   │   ├── api/              # Custom backend logic / Next.js serverless functions
│   │   ├── globals.css       # Tailwind & Global Styles
│   │   └── layout.tsx        # Root layout (Auth providers, global Nav/Footer)
│   ├── components/           # Reusable UI components
│   │   ├── ui/               # Base UI elements (Buttons, Inputs, Cards)
│   │   ├── layout/           # Sidebars, Navbars, Footers
│   │   └── modules/          # Feature specific components (Farm plan forms, etc)
│   ├── lib/                  # Utilities, Types, Configs
│   │   ├── supabase.ts       # Supabase client config
│   │   └── utils.ts          # Helper functions (date parsing, clsx)
│   └── types/                # TypeScript interface definitions mapping Supabase schema
├── supabase/
│   ├── schema.sql            # Complete relational schema, constraints, enums, triggers
│   └── seed_data.sql         # Test/Mock data for farmers, products, etc.
├── .env.local                # Environment variables (Supabase URL / Anon Key)
├── tailwind.config.ts        # Tailwind setup
└── next.config.mjs           # Next.js configuration
```

## 🛠 Features Implemented
1. **User Management & Authentication**: Implemented via Supabase Auth. Differentiated dashboards by roles (admin, staff, farmer, buyer).
2. **Farmer Management & Profiling**: DB schema for detailed experience, location. 
3. **Farm Planning & Advisory**: Schema linking farms to farm plans, seasons, budgets.
4. **Market Linkage System**: Products uploaded by farmers, orders placed by buyers (tracked asynchronously).

## 🚀 Deployment Guide

### Vercel (Frontend)
1. Push this entire codebase to a GitHub repository.
2. Sign in to [Vercel](https://vercel.com/) and click **"Add New Project"**.
3. Import your GitHub repository.
4. In the "Environment Variables" section, add:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
5. Click **Deploy**.

### Supabase (Backend/Database)
1. Sign in to [Supabase](https://supabase.com/).
2. Click **"New Project"**.
3. Go to the **SQL Editor** in the left sidebar.
4. Open the `supabase/schema.sql` file provided in this project.
5. Paste it in the SQL Editor and run it to provision your complete database, roles, and RLS policies.
6. Check your **Project Settings > API** to fetch your Project URL and Anon key, placing them into `.env.local` for local dev.

## 🧪 Seeding Test Data
Run the `supabase/seed_data.sql` script into your Supabase SQL editor to load dummy farmers, staff, farms, and market products so your application shows immediate, meaningful data.

## 🔐 Authentication Setup
Uses `@supabase/supabase-js`. The Next.js middleware is necessary to protect routes effectively (`middleware.ts`).
```javascript
// Quick Example of Auth Checking
import { supabase } from '@/lib/supabase';
const { data, error } = await supabase.auth.signUp({
  email: 'farmer@agribridge.com',
  password: 'securepassword',
});
```
