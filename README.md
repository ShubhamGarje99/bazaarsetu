# BazaarSetu

**Hyperlocal Multi-Vendor E-Commerce Platform**

Connecting local trust with digital speed.

---

## Problem Statement

Local kirana stores, home bakers, pharmacies, and artisans have trusted products, but no digital presence. Meanwhile, buyers want quick delivery from stores they already trust. Existing platforms are either too generic or too slow.

BazaarSetu bridges this gap: a hyperlocal marketplace where sellers within a 5 km radius list products, buyers shop from verified neighbourhood vendors, and admins manage the platform — all with quick-commerce speed and local trust.

## Project Summary

BazaarSetu is a premium multi-vendor marketplace designed for hyperlocal commerce. It features a buyer-facing marketplace with AI-powered smart search, vendor-wise split cart, simulated checkout, visual order tracking, a dark-themed seller dashboard with voice quick-listing and smart price suggestions, and an admin command center for analytics, vendor approvals, refunds, and commission control.

The entire demo runs offline with realistic mock data — no Supabase, no real payments, no real auth required. If environment variables are missing, BazaarSetu seamlessly falls back to local state powered by Zustand.

## Features

### Buyer Experience
- **Premium Marketplace** — Browse products from local stores with distance, ratings, and delivery status
- **Smart Search** — Fuzzy search with synonym matching and typo tolerance (dahi → curd, atta → flour, yougurt → yogurt)
- **Product Details** — Full product view with store info, delivery radius warnings, wishlist, and recommendations
- **Cart & Wishlist** — Vendor-wise split cart with per-store delivery fees and platform fee breakdown
- **Sandbox Checkout** — Simulated UPI QR, card, and COD payment with confetti success animation
- **Order Tracking** — Visual timeline with animated rider map and demo speed-run controls

### Seller Experience
- **Dark Dashboard** — Today revenue, weekly sales chart, conversion funnel, low stock alerts
- **Product Management** — Add, edit, delete products with category and tag support
- **Voice Quick-List** — Simulated voice transcription that auto-fills product forms
- **Smart Price Suggestion** — Economic / Competitive / Premium strategies with margin and profit projection
- **Order Management** — Large tactile Accept Order and Mark as Shipped buttons with toast confirmations
- **Earnings** — Revenue, commission deduction, net earnings, and simulated payout history

### Admin Experience
- **Command Center** — Total sales, orders, vendors, pending approvals at a glance
- **Analytics** — Sales trend bar chart and category share pie chart
- **Vendor Approvals** — Approve or reject vendor registrations with instant status updates
- **Refund Management** — Review and process buyer refund requests
- **Commission Settings** — Global commission slider with live impact preview on seller earnings
- **Category Management** — Add, edit, and manage categories and subcategories

### Technical Features
- **Offline Demo Mode** — Works perfectly without any environment variables
- **Supabase-Ready** — Service layer prepared for real database connection
- **Geofencing** — 5 km delivery radius with automatic pickup-only warnings
- **Responsive Design** — Fully responsive across mobile, tablet, and desktop

## Tech Stack

- **Next.js 15** — App Router with static and dynamic routes
- **TypeScript** — Full type safety across the codebase
- **Tailwind CSS** — Custom design system with warm sand, emerald, and amber tokens
- **Zustand** — Lightweight state management with localStorage persistence
- **Framer Motion** — Smooth animations, tap states, and transitions
- **Lucide React** — Consistent, clean iconography
- **Recharts** — Analytics charts for seller and admin dashboards
- **Supabase-ready architecture** — Service layer with graceful fallback to mock data

## Demo Shortcuts

No login forms. No OTP. No passwords.

Simply click any role button in the top navigation:

- **Continue as Buyer** (Priya Sharma)
- **Continue as Seller** (Rajesh Gupta)
- **Continue as Admin** (Vikram Aditya)

Your role, cart, orders, and preferences are persisted in localStorage.

## Demo Flow

1. Open the home page at `/`
2. Click **Continue as Buyer**
3. Search for **"dahi"** — observe smart match badge showing curd/yogurt
4. Add **Organic Dahi** from Gupta Provision Kirana
5. Add **Artisanal Sourdough** from Green Organic Home-Baker
6. Open **Cart** and observe vendor-wise split with per-store delivery fees
7. Proceed to **Checkout** and tap **Simulate Payment Success**
8. Watch confetti and get redirected to **Order Tracking**
9. Click **Continue as Seller** in the navbar
10. On the **Orders** page, tap **Accept Order**
11. Then tap **Mark as Shipped**
12. Return to buyer **Order Tracking** — status updates in real time
13. Open **Seller Products**, tap **Voice Quick-List**, then view smart price suggestion
14. Open **Admin Dashboard** and explore vendor approvals, refunds, and commission settings

## How to Run Locally

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

Open [http://localhost:3000](http://localhost:3000)

## Environment Variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

**Important:** These are optional. If missing, BazaarSetu runs entirely in offline sandbox mode with seeded mock data. No crashes, no broken pages.

## What is Simulated

- Payment processing (UPI / Card / COD)
- Refund approvals and payouts
- Vendor application submissions and approvals
- Voice listing transcription
- Delivery tracking and rider movement
- Seller payouts and commission calculations

## What Can Be Productionized Later

- Real Razorpay / Stripe integration for payments
- Real Supabase Auth with OTP / email login
- Row Level Security (RLS) policies on Supabase tables
- Real logistics API for live tracking
- Real seller payout system with bank integration
- Real OCR for invoice and GST verification
- ML-based recommendation engine replacing rule-based system

## Folder Structure

```
app/                    — All routes (buyer, seller, admin)
components/             — Reusable UI components
lib/                    — Types, utilities, search, geo, recommendations
store/                  — Zustand global state with persist
services/               — Supabase-ready data layer
```

## License

Built for demo and educational purposes.
