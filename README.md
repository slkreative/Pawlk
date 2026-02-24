# 🐾 Pawlk – Dog Walker Marketplace

> A Glovo-style ecommerce platform for finding and booking trusted dog walkers near you.

## Project Overview
- **Name**: Pawlk
- **Goal**: Connect dog owners with trusted, vetted local dog walkers
- **Stack**: Hono + TypeScript + Tailwind CSS + Cloudflare Pages

## Live Features

### 🏠 Landing Page (`/`)
- Hero section with animated search bar
- Services grid (6 service types)
- Featured walkers section (top 4)
- How it works (3-step guide)
- Testimonials from happy dog owners
- Trust stats (500+ walkers, 4.9 rating, 50K+ walks)

### 🔍 Walkers Listing (`/walkers`)
- Browse all 6 walkers with cards
- Filter by service type (sidebar)
- Sort by rating / price / distance
- Filter by dog size and verification status
- Search bar with location input

### 👤 Walker Profile (`/walker/:id`)
- Photo gallery header
- Full bio, experience, services & pricing
- Dog sizes accepted
- Availability info
- Reviews list with star ratings
- **Booking widget** (add to cart with service, date, time, dog name)
- Safety promise card
- Similar walkers section

### 🛒 Cart (`/cart`)
- Dynamic cart from localStorage
- Remove items
- Order summary with 10% service fee
- Checkout button

### 💳 Checkout (`/checkout`)
- Multi-step progress indicator
- User details form
- Dog information form
- Payment form (Visa/MC/PayPal/Apple Pay UI)
- Booking summary panel

### ✅ Order Confirmed (`/order-confirmed`)
- Success confirmation with next steps
- Post-walk flow explanation

### 🐕 Become a Walker (`/become-walker`)
- Earnings stats and benefits
- Full application form
- How-it-works for walkers

### 🔌 API Endpoints
- `GET /api/walkers` – JSON list of all walkers
- `GET /api/walkers/:id` – Walker profile JSON

## Data Architecture
- **Data Models**: Walker (profile, services, reviews), Review, Service
- **Storage**: Client-side localStorage for cart/bookings (no DB needed for MVP)
- **Data Flow**: Mock data in `src/data.ts` → Hono routes → SSR HTML via JSX

## Tech Stack
- **Framework**: Hono 4.x with JSX renderer
- **Build**: Vite + @hono/vite-build/cloudflare-pages
- **Styling**: Tailwind CSS (CDN) + custom CSS
- **Icons**: FontAwesome 6
- **Runtime**: Cloudflare Pages (Edge Workers)

## Development

```bash
# Install dependencies
npm install

# Build
npm run build

# Start with PM2 (sandbox)
pm2 start ecosystem.config.cjs

# Check logs
pm2 logs pawlk --nostream
```

## Deployment
- **Platform**: Cloudflare Pages
- **Status**: 🚀 Ready for deployment
- **Last Updated**: February 2026

## Next Steps
- [ ] Add real authentication (Clerk/Auth0)
- [ ] Integrate Cloudflare D1 for persistent data
- [ ] Add real payment processing (Stripe)
- [ ] Live GPS tracking (Mapbox)
- [ ] Walker messaging system
- [ ] Email notifications
- [ ] Mobile app (React Native)
- [ ] Admin dashboard
