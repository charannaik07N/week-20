# VaultPay Financial Core

> Enterprise-grade B2B financial management platform built with Next.js 15, React 19, Supabase, and Stripe.

A full-stack billing, invoicing, and payment portal for **Nexus Corporate Services** — featuring dual-role admin/client dashboards, Stripe Checkout integration, PDF invoice generation, email notifications, and a comprehensive audit trail.

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Available Scripts](#available-scripts)
- [Architecture](#architecture)
- [API Routes](#api-routes)
- [Database Schema](#database-schema)
- [Authentication & Authorization](#authentication--authorization)
- [Email System](#email-system)
- [PDF Generation](#pdf-generation)
- [Testing](#testing)
- [Deployment](#deployment)
- [License](#license)

---

## Features

### Admin Portal (`/admin/*`)
- **Dashboard** — KPI cards, revenue charts (Recharts), recent activity feed
- **Client Management** — CRUD operations for B2B client accounts
- **Invoice Management** — Create, edit, and track invoices with line items
- **Revenue & Reports** — Interactive revenue analytics and chart visualizations
- **Audit Logs** — Zero-trust security activity trail with timestamp, user, action, and IP tracking

### Client Portal (`/client/*`)
- **Billing Dashboard** — Outstanding balance, payment history, upcoming due dates
- **Invoice Viewer** — Detailed invoice view with line items and payment breakdown
- **Stripe Checkout** — Secure payment flow via Stripe Checkout Sessions
- **PDF Downloads** — Generate and download official invoice/receipt PDFs

### Platform Features
- **Role-Based Access Control (RBAC)** — Admin vs. Client role enforcement via middleware
- **Dark/Light Theme** — System-wide theme toggle with localStorage persistence
- **Real-time Role Switching** — Seamless admin ↔ client view toggle for demo/testing
- **Responsive Design** — Mobile-first layout with collapsible sidebar navigation
- **Toast Notifications** — Non-blocking success/error/info notification system
- **Email Notifications** — Nodemailer + Ethereal for payment confirmation emails
- **Supabase Integration** — Row Level Security (RLS) policies and database schema ready
- **Global Search** — Search invoices, clients, and payments from the top navigation

---

## Tech Stack

| Category | Technology |
|----------|------------|
| **Framework** | [Next.js 15](https://nextjs.org) (App Router) |
| **UI Library** | [React 19](https://react.dev) |
| **Styling** | [Tailwind CSS 4](https://tailwindcss.com) |
| **State Management** | [Zustand 5](https://zustand-demo.pmnd.rs) |
| **Data Fetching** | [TanStack React Query 5](https://tanstack.com/query) |
| **Database** | [Supabase](https://supabase.com) (PostgreSQL + Auth + RLS) |
| **Payments** | [Stripe](https://stripe.com) (Checkout Sessions + Webhooks) |
| **PDF Generation** | [PDFKit](https://pdfkit.org) |
| **Email** | [Nodemailer](https://nodemailer.com) (Ethereal for dev testing) |
| **Charts** | [Recharts](https://recharts.org) |
| **Icons** | [Lucide React](https://lucide.dev) |
| **Forms** | [React Hook Form](https://react-hook-form.com) + [Zod](https://zod.dev) |
| **Utilities** | clsx, tailwind-merge, date-fns, class-variance-authority |

---

## Project Structure

```
vaultpay-financial-core/
├── src/
│   ├── app/                          # Next.js App Router pages
│   │   ├── (auth)/                   # Auth pages (login, forgot-password, reset-password)
│   │   ├── admin/                    # Admin portal pages
│   │   │   ├── dashboard/            # Admin KPI dashboard
│   │   │   ├── clients/              # Client management
│   │   │   ├── invoices/             # Invoice list + create form
│   │   │   ├── revenue/              # Revenue analytics & charts
│   │   │   └── audit-logs/           # Security audit trail
│   │   ├── client/                   # Client portal pages
│   │   │   ├── dashboard/            # Client billing overview
│   │   │   ├── invoices/             # Client invoice list + [id] detail
│   │   │   └── payments/             # Payment history
│   │   ├── payment/                  # Payment flow pages
│   │   │   ├── checkout/[id]/        # Stripe Checkout page
│   │   │   ├── success/              # Payment success confirmation
│   │   │   └── cancel/               # Payment cancellation
│   │   ├── api/                      # API route handlers
│   │   │   ├── invoices/             # CRUD invoice endpoints
│   │   │   ├── clients/              # Client management API
│   │   │   ├── download/             # PDF stream download
│   │   │   ├── audit/                # Audit log endpoints
│   │   │   ├── stripe/checkout/      # Stripe session creation
│   │   │   └── webhooks/stripe/      # Stripe webhook handler
│   │   ├── profile/                  # User profile page
│   │   ├── settings/                 # System settings page
│   │   ├── 403/                      # Forbidden access page
│   │   ├── layout.jsx                # Root layout (fonts, providers)
│   │   ├── providers.jsx             # React Query + Toast providers
│   │   ├── error.jsx                 # Global error boundary
│   │   └── loading.jsx               # Loading skeleton
│   ├── components/
│   │   ├── layout/                   # DashboardLayout, Sidebar, TopNav, ThemeToggle
│   │   └── ui/                       # Badge, Button, Card, Input, Modal, Skeleton, Toast
│   ├── config/                       # Roles & permissions configuration
│   ├── dev/mock/                     # Mock data (invoices, clients, payments, audit-logs)
│   ├── features/                     # Feature modules (clients, invoices actions)
│   ├── hooks/                        # Custom hooks (useToast)
│   ├── lib/                          # Utilities, Supabase client, email, PDF generation
│   │   ├── utils.js                  # formatCurrency, formatDate, formatDateTime, cn
│   │   ├── email.js                  # Nodemailer transporter & email templates
│   │   ├── pdf.js                    # PDFKit invoice/receipt generator
│   │   └── supabase/                 # Supabase client (server, client, middleware)
│   ├── store/                        # Zustand stores (auth, UI)
│   └── middleware.js                 # Next.js edge middleware (RBAC)
├── supabase/
│   ├── schema.sql                    # Database table definitions
│   ├── policies.sql                  # Row Level Security policies
│   ├── functions.sql                 # Database functions
│   ├── views.sql                     # Database views
│   └── seed.sql                      # Seed data for development
├── dev/
│   ├── test-email.mjs                # Nodemailer Ethereal test script
│   └── test-pdf.mjs                  # PDFKit buffer test script
├── .env.example                      # Environment variable template
├── next.config.js                    # Next.js configuration
├── tailwind.config.js                # Tailwind CSS configuration
└── package.json                      # Dependencies and scripts
```

---

## Getting Started

### Prerequisites

- **Node.js** ≥ 18.17
- **npm** ≥ 9.0

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd vaultpay-financial-core

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Default Demo Access

The app runs in **demo mode** during development — no authentication is required. Use the **Admin View / Client View** toggle in the top navigation to switch between roles.

| Role | Dashboard | Description |
|------|-----------|-------------|
| **Admin** | `/admin/dashboard` | Full platform management (clients, invoices, revenue, audit) |
| **Client** | `/client/dashboard` | Client billing portal (invoices, payments, checkout) |

---

## Environment Variables

Create a `.env.local` file in the project root:

```env
# App URL
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# Stripe Configuration
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_key
STRIPE_SECRET_KEY=sk_test_your_key
STRIPE_WEBHOOK_SECRET=whsec_your_secret

# Email (Nodemailer) — Use Ethereal for development
SMTP_HOST=smtp.ethereal.email
SMTP_PORT=587
SMTP_USER=your-ethereal-user@ethereal.email
SMTP_PASS=your-ethereal-password
EMAIL_FROM="Nexus Billing <billing@nexus-corp.com>"
```

> **Tip**: Create free test email credentials at [ethereal.email](https://ethereal.email) for development.

---

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Next.js development server on port 3000 |
| `npm run build` | Create optimized production build |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint code linting |

### Development Testing Scripts

```bash
# Test email delivery via Ethereal
node dev/test-email.mjs

# Test PDF buffer generation
node dev/test-pdf.mjs
```

---

## Architecture

### State Management

- **`useAuthStore`** (Zustand) — User session, role switching, login/logout
- **`useUIStore`** (Zustand) — Theme toggle, sidebar state, toast notifications
- **React Query** — Server state caching for API data fetching

### Middleware & RBAC

```
Request → Next.js Middleware → Cookie Auth Check → Route Access Decision
                                    │
                                    ├── Admin routes (/admin/*) → require role: "admin"
                                    ├── Client routes (/client/*) → require role: "client"
                                    ├── Protected routes (/settings, /profile) → require auth
                                    └── Public routes (/, /login, /payment/*) → allow all
```

The middleware reads the `vaultpay_session` cookie (set by Zustand auth store) and enforces RBAC:
- **Unauthenticated** → Redirect to `/login`
- **Client accessing `/admin/*`** → Redirect to `/403`
- **Development mode** → Auto-authenticate with matching role

### Component Design

- **UI Components** — Reusable primitives built with CVA (Class Variance Authority)
- **Layout Components** — `DashboardLayout` wraps all authenticated pages with sidebar + top nav
- **Feature Modules** — Domain logic grouped by feature (invoices, clients)

---

## API Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/invoices` | List all invoices |
| `POST` | `/api/invoices` | Create a new invoice |
| `GET` | `/api/clients` | List all clients |
| `POST` | `/api/clients` | Create a new client |
| `GET` | `/api/download?type=invoice&id=INV-2026-001` | Stream PDF invoice download |
| `GET` | `/api/download?type=receipt&id=INV-2026-001` | Stream PDF receipt download |
| `POST` | `/api/stripe/checkout` | Create Stripe Checkout Session |
| `POST` | `/api/webhooks/stripe` | Handle Stripe payment webhooks |
| `GET` | `/api/audit` | List audit log entries |
| `POST` | `/api/audit` | Create audit log entry |

---

## Database Schema

The Supabase schema includes the following tables:

| Table | Description |
|-------|-------------|
| `clients` | B2B client accounts (company name, contact info, status) |
| `invoices` | Invoice records with line items, amounts, status tracking |
| `payments` | Payment transaction records linked to invoices |
| `audit_logs` | Security and activity audit trail |

### Row Level Security (RLS)

- Admins can read/write all records
- Clients can only read their own invoices and payments
- Audit logs are append-only (insert for all, read for admins)

See [`supabase/schema.sql`](supabase/schema.sql) and [`supabase/policies.sql`](supabase/policies.sql) for full definitions.

---

## Authentication & Authorization

### Development Mode
In development (`NODE_ENV=development`), the middleware auto-authenticates requests based on route context:
- `/admin/*` → `role: "admin"`
- `/client/*` → `role: "client"`

Use the **role toggle** in the top navigation bar to switch between Admin and Client views.

### Production Mode
Authentication flows through:
1. **Login page** (`/login`) → Sets `vaultpay_session` cookie with user data
2. **Supabase Auth** → Server-side session management (when configured)
3. **Middleware** → Reads session cookie and enforces RBAC on every request

---

## Email System

Transactional emails are powered by **Nodemailer** with HTML templates:

- **Payment Confirmation** — Sent after successful Stripe checkout
- **Invoice Notification** — Sent when new invoices are published

### Development Testing

Uses [Ethereal Email](https://ethereal.email) — emails are captured in a virtual inbox with preview URLs instead of being delivered to real mailboxes.

```bash
# Run the email test script
node dev/test-email.mjs
# Output: Preview URL: https://ethereal.email/message/...
```

---

## PDF Generation

Server-side PDF generation using **PDFKit**:

- **Invoice PDFs** — Professional formatted invoice with company branding, line items, tax breakdown
- **Receipt PDFs** — Payment confirmation receipt with transaction details

PDFs are streamed directly to the client via the `/api/download` route.

> **Note**: `pdfkit` is configured as a `serverExternalPackage` in `next.config.js` to prevent Webpack from bundling its static font assets.

---

## Testing

```bash
# Verify production build (checks all 28 routes)
npm run build

# Test email transport
node dev/test-email.mjs

# Test PDF generation
node dev/test-pdf.mjs
```

---

## Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

Set all environment variables in the Vercel dashboard under **Settings → Environment Variables**.

### Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

---

## License

This project is private and proprietary. All rights reserved.

---

<p align="center">
  Built with ❤️ by <strong>Nexus Corporate Services</strong><br/>
  <em>VaultPay Financial Core v1.0.0</em>
</p>
