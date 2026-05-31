# VOID WEAR — Dropshipping Streetwear E-Commerce

Production-ready Next.js 14 streetwear e-commerce platform with Stripe payments, MongoDB, and admin dashboard.

---

## Stack

| Layer      | Tech                          |
|------------|-------------------------------|
| Frontend   | Next.js 14 (App Router), React 18 |
| Styling    | Tailwind CSS (dark mode)      |
| Database   | MongoDB + Mongoose            |
| Payments   | Stripe Checkout + Webhooks    |
| Auth       | JWT (admin only)              |
| Email      | Nodemailer (optional)         |

---

## Quick Start

### 1. Clone & Install

```bash
git clone <your-repo>
cd voidwear
npm install
```

### 2. Environment Variables

```bash
cp .env.local.example .env.local
```

Edit `.env.local`:

```env
# MongoDB — local or Atlas
MONGODB_URI=mongodb://localhost:27017/voidwear

# Stripe (test keys from dashboard.stripe.com)
STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...      # fill after step 4

# App URL
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...

# Admin login
ADMIN_USERNAME=admin
ADMIN_PASSWORD=voidwear2024
JWT_SECRET=change_this_to_64_random_chars

# Email (optional — skip to disable)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=you@gmail.com
EMAIL_PASS=your_gmail_app_password
EMAIL_FROM="VOID WEAR <noreply@voidwear.co>"
```

### 3. Start MongoDB

```bash
# Local (macOS)
brew services start mongodb-community

# Or Docker
docker run -d -p 27017:27017 --name mongo mongo:7
```

### 4. Run the Dev Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — products are auto-seeded on first load.

---

## Stripe Webhook (Local Testing)

Stripe webhooks require a public URL. Use the [Stripe CLI](https://stripe.com/docs/stripe-cli):

### Install Stripe CLI

```bash
# macOS
brew install stripe/stripe-cli/stripe

# Windows / Linux: https://stripe.com/docs/stripe-cli#install
```

### Login & Forward

```bash
stripe login

stripe listen --forward-to localhost:3000/api/webhook
```

The CLI will print a webhook signing secret:
```
> Ready! Your webhook signing secret is whsec_xxxxxxxxxxxx
```

Copy that value into your `.env.local` as `STRIPE_WEBHOOK_SECRET`.

### Test a Payment

1. Go to [http://localhost:3000](http://localhost:3000)
2. Add a product to cart → Checkout
3. Use Stripe test card: `4242 4242 4242 4242` / any future expiry / any CVC
4. Watch the terminal — order is saved only after webhook confirms payment

---

## Folder Structure

```
src/
├── app/
│   ├── page.tsx                  # Homepage
│   ├── layout.tsx                # Root layout + providers
│   ├── globals.css               # Global styles + CSS variables
│   ├── not-found.tsx
│   ├── cart/page.tsx             # Cart page
│   ├── success/page.tsx          # Post-checkout success
│   ├── cancel/page.tsx           # Checkout cancelled
│   ├── product/[slug]/
│   │   ├── page.tsx              # SSR product page + metadata
│   │   └── ProductDetail.tsx     # Client component
│   ├── admin/
│   │   ├── layout.tsx            # Admin sidebar layout
│   │   ├── page.tsx              # Dashboard overview
│   │   ├── login/page.tsx        # Admin login
│   │   ├── products/
│   │   │   ├── page.tsx          # Product list
│   │   │   ├── new/page.tsx      # Create product
│   │   │   └── [id]/page.tsx     # Edit product
│   │   └── orders/page.tsx       # Orders management
│   └── api/
│       ├── products/
│       │   ├── route.ts          # GET all, POST create
│       │   └── [id]/route.ts     # GET one, PUT, DELETE
│       ├── checkout/route.ts     # POST create Stripe session
│       ├── webhook/route.ts      # POST Stripe webhook handler
│       ├── orders/route.ts       # GET by session_id
│       └── admin/
│           ├── login/route.ts    # POST login, DELETE logout
│           └── orders/route.ts   # GET all, PATCH status
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── product/
│   │   ├── ProductCard.tsx
│   │   ├── ProductGrid.tsx
│   │   ├── ProductSkeleton.tsx
│   │   ├── ImageGallery.tsx
│   │   └── SizeSelector.tsx
│   ├── cart/
│   │   └── CartDrawer.tsx
│   └── admin/
│       └── ProductForm.tsx
├── hooks/
│   ├── useCart.tsx               # Cart context + localStorage
│   └── useAdmin.ts               # Admin auth hook
├── lib/
│   ├── db.ts                     # MongoDB connection
│   ├── seed.ts                   # Auto-seed products
│   ├── auth.ts                   # JWT helpers
│   ├── email.ts                  # Nodemailer
│   └── utils.ts                  # formatPrice, cn, etc.
├── models/
│   ├── Product.ts                # Mongoose product model
│   └── Order.ts                  # Mongoose order model
└── types/
    └── index.ts                  # TypeScript interfaces
```

---

## Admin Dashboard

Visit [http://localhost:3000/admin](http://localhost:3000/admin)

Default credentials (set in `.env.local`):
- **Username:** `admin`
- **Password:** `voidwear2024`

### Features
- **Dashboard** — revenue, order counts, recent orders
- **Products** — list, create, edit, delete, manage stock per size
- **Orders** — view all orders, update shipping status (processing → shipped → delivered)

---

## API Routes

| Method | Endpoint                  | Description                        | Auth |
|--------|---------------------------|------------------------------------|------|
| GET    | `/api/products`           | List all products (auto-seeds)     | —    |
| GET    | `/api/products/:id`       | Get product by ID or slug          | —    |
| POST   | `/api/products`           | Create product                     | ✅   |
| PUT    | `/api/products/:id`       | Update product                     | ✅   |
| DELETE | `/api/products/:id`       | Delete product                     | ✅   |
| POST   | `/api/checkout`           | Create Stripe checkout session     | —    |
| POST   | `/api/webhook`            | Stripe webhook (saves orders)      | Stripe sig |
| GET    | `/api/orders?session_id=` | Get order by Stripe session        | —    |
| POST   | `/api/admin/login`        | Admin login → sets JWT cookie      | —    |
| DELETE | `/api/admin/login`        | Admin logout                       | —    |
| GET    | `/api/admin/orders`       | List all orders                    | ✅   |
| PATCH  | `/api/admin/orders`       | Update order status                | ✅   |

---

## Seeded Products

On first run (empty database), these 4 products are auto-inserted:

1. **Oversized Black Hoodie** — ₹19.99 (paise: 1999)
2. **Street Graphic Tee** — ₹9.99 (paise: 999)
3. **Cargo Pants Utility Fit** — ₹24.99 (paise: 2499)
4. **Acid Wash Crewneck** — ₹14.99 (paise: 1499)

> **Price note:** Prices are stored in paise (smallest currency unit), matching Stripe's format. `1999` = ₹19.99. For ₹1,999 use `199900`.

---

## Production Deployment

### Vercel (recommended)

```bash
npm i -g vercel
vercel
```

Set all environment variables in the Vercel dashboard.

For webhooks in production:
1. Go to [Stripe Dashboard → Webhooks](https://dashboard.stripe.com/webhooks)
2. Add endpoint: `https://yourdomain.com/api/webhook`
3. Listen for `checkout.session.completed` and `payment_intent.payment_failed`
4. Copy the signing secret to `STRIPE_WEBHOOK_SECRET`

### MongoDB Atlas

Replace `MONGODB_URI` with your Atlas connection string:
```
mongodb+srv://user:password@cluster.mongodb.net/voidwear
```

---

## Email Setup (Gmail)

1. Enable 2FA on your Google account
2. Go to [Google App Passwords](https://myaccount.google.com/apppasswords)
3. Generate a password for "Mail"
4. Set `EMAIL_USER=you@gmail.com` and `EMAIL_PASS=<app-password>`

If `EMAIL_USER` / `EMAIL_PASS` are not set, email is silently skipped — the app continues to work normally.

---

## Notes

- **Stock management:** Stock is decremented atomically when a Stripe webhook confirms payment — never on checkout session creation. This prevents overselling.
- **Idempotency:** The webhook handler checks for duplicate `stripeSessionId` before creating an order.
- **Cart persistence:** Cart is stored in `localStorage` under `voidwear_cart`.
- **Admin auth:** JWT is stored in both an `httpOnly` cookie (set by server) and `sessionStorage` (read by client for API calls). The cookie is used for SSR route protection.
