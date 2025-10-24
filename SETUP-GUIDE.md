# Web Builder SAAS - Setup Guide

## ⚠️ Important: Node.js Version

Your current Node.js version is **18.16.1**, but this project requires **Node.js >= 20.9.0**.

### Upgrade Node.js

#### Option 1: Using NVM (Recommended)
```bash
# Install nvm from: https://github.com/nvm-sh/nvm

# Install Node.js 20
nvm install 20

# Use Node.js 20
nvm use 20

# Verify version
node --version  # Should show v20.x.x
```

#### Option 2: Direct Download
Download and install from [nodejs.org](https://nodejs.org/)

---

## 🚀 Quick Start (After upgrading Node.js)

### 1. Install Dependencies
```bash
cd c:\Users\cullm\OneDrive\Desktop\JD3\REACTSAAS\web-builder-saas
npm install --legacy-peer-deps
```

### 2. Install Prisma (Now that Node 20 is installed)
```bash
npm install -D prisma @types/bcryptjs --legacy-peer-deps
```

### 3. Set Up Environment Variables
```bash
# Copy the example file
copy .env.example .env

# Edit .env with your values
```

**Required Environment Variables:**
```env
DATABASE_URL="postgresql://user:password@localhost:5432/webbuilder"
# For development, you can use SQLite:
# DATABASE_URL="file:./dev.db"

NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="generate-with-openssl-rand-base64-32"

OPENAI_API_KEY="sk-your-key"
STRIPE_SECRET_KEY="sk_test_your-key"
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_your-key"
```

### 4. Initialize Database
```bash
# Generate Prisma Client
npx prisma generate

# Create database tables
npx prisma db push

# Optional: Open Prisma Studio to view database
npx prisma studio
```

### 5. Run Development Server
```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

---

## 📦 Project Structure

```
web-builder-saas/
├── app/                        # Next.js App Router (pages)
│   ├── page.tsx               # Landing page
│   ├── layout.tsx             # Root layout with providers
│   ├── providers.tsx          # HeroUI + NextAuth providers
│   ├── dashboard/             # User dashboard
│   ├── builder/[projectId]/   # Web builder interface
│   ├── auth/                  # Sign in/up pages
│   └── admin/                 # Admin panel (to be created)
│
├── src/
│   ├── app/api/               # API Routes
│   │   ├── auth/             # NextAuth + signup
│   │   ├── projects/         # Project CRUD
│   │   ├── ai/               # AI component generation
│   │   ├── admin/            # Admin APIs
│   │   ├── moderation/       # Moderation system
│   │   └── webhooks/         # Stripe webhooks
│   ├── lib/                   # Shared utilities
│   │   ├── prisma.ts         # Database client
│   │   ├── auth.ts           # NextAuth configuration
│   │   ├── stripe.ts         # Stripe helpers
│   │   └── openai.ts         # OpenAI integration
│   └── types/                 # TypeScript definitions
│
├── prisma/
│   └── schema.prisma         # Database schema
│
└── Configuration files:
    ├── tailwind.config.ts     # Tailwind + HeroUI config
    ├── next.config.ts         # Next.js config
    ├── tsconfig.json          # TypeScript config
    └── .env                   # Environment variables
```

---

## 🔧 Configuration Details

### Database Options

**PostgreSQL (Production recommended):**
```env
DATABASE_URL="postgresql://user:password@localhost:5432/webbuilder"
```

**SQLite (Development):**
```env
DATABASE_URL="file:./dev.db"
```

**MySQL:**
```env
DATABASE_URL="mysql://user:password@localhost:3306/webbuilder"
```

### Stripe Setup

1. Create account at [stripe.com](https://stripe.com)
2. Get test API keys from Dashboard → Developers → API keys
3. Create products in Dashboard → Products
4. Note the Price IDs for each plan
5. Set up webhook:
   - URL: `https://yourdomain.com/api/webhooks/stripe`
   - Events: 
     - `checkout.session.completed`
     - `invoice.payment_succeeded`
     - `invoice.payment_failed`
     - `customer.subscription.deleted`
     - `customer.subscription.updated`

### OpenAI Setup

1. Create account at [platform.openai.com](https://platform.openai.com)
2. Add billing information
3. Generate API key
4. Choose model:
   - `gpt-3.5-turbo` - Faster, cheaper
   - `gpt-4` - Better quality (recommended)

---

## 🎯 Features Implemented

✅ **Authentication System**
- Credentials login/signup
- OAuth (Google, GitHub) ready
- Role-based access (USER, ADMIN, MODERATOR)

✅ **Project Management**
- Create/edit/delete projects
- Custom subdomains
- Publish/unpublish functionality

✅ **Web Builder**
- Drag-and-drop interface
- Component library
- Real-time canvas

✅ **AI Integration**
- Generate components from text prompts
- Rate limiting per subscription tier
- Usage tracking

✅ **Admin Panel APIs**
- User management
- Content moderation
- System oversight

✅ **Stripe Integration**
- Subscription plans
- Webhook handling
- Payment processing

✅ **Database Schema**
- Users & authentication
- Projects & pages
- Components
- Subscriptions
- Moderation system

---

## 🚧 Next Steps (To Complete)

### 1. Create Admin Panel UI
```bash
# Create these files:
app/admin/page.tsx              # Admin dashboard
app/admin/users/page.tsx        # User management
app/admin/moderation/page.tsx   # Moderation queue
```

### 2. Create Pricing Page
```bash
app/pricing/page.tsx            # Display subscription plans
```

### 3. Add More Component Types
Extend the builder with:
- Hero sections
- Navigation bars
- Footers
- Forms
- Carousels

### 4. Implement Component Editing
- Click to edit component properties
- Delete components
- Duplicate components

### 5. Add Real-Time Preview
- Iframe preview of the built website
- Responsive breakpoint toggles

### 6. Implement File Upload
- Image upload for components
- Storage integration (S3 or Cloudinary)

---

## 🐛 Common Issues

### "Prisma requires Node.js >= 18.18"
**Solution:** Upgrade to Node.js 20 as shown above

### "Cannot find module '@/lib/auth'"
**Solution:** The imports are set up correctly. Make sure you've installed all dependencies.

### Stripe webhook not receiving events
**Solution:** 
- Use Stripe CLI for local testing: `stripe listen --forward-to localhost:3000/api/webhooks/stripe`
- Update STRIPE_WEBHOOK_SECRET with the provided secret

### AI generation rate limit
**Solution:** Check your subscription plan in the database. Free tier is limited to 5 generations/day.

---

## 📚 API Documentation

### Authentication
```
POST /api/auth/signup         # Create account
POST /api/auth/signin         # Login (handled by NextAuth)
POST /api/auth/signout        # Logout (handled by NextAuth)
```

### Projects
```
GET    /api/projects          # List user's projects
POST   /api/projects          # Create project
GET    /api/projects/[id]     # Get project details
PATCH  /api/projects/[id]     # Update project
DELETE /api/projects/[id]     # Delete project
```

### AI Generation
```
POST /api/ai/generate-component  # Generate component from prompt
Body: {
  prompt: string
  pageId: string
  componentType?: string
}
```

### Admin (Requires ADMIN role)
```
GET    /api/admin/users              # List all users
PATCH  /api/admin/users/[id]        # Update user
DELETE /api/admin/users/[id]        # Delete user
```

### Moderation (Requires ADMIN/MODERATOR role)
```
GET  /api/moderation/flags                    # List flags
POST /api/moderation/flags                    # Create flag
POST /api/moderation/flags/[id]/action       # Take action
```

---

## 🎨 Customization

### Change Color Scheme
Edit `tailwind.config.ts`:
```typescript
plugins: [
  heroui({
    themes: {
      light: {
        colors: {
          primary: "#0070f3",
          // ... more colors
        }
      }
    }
  })
]
```

### Add New Component Types
1. Update `src/types/index.ts`
2. Create renderer in builder
3. Update AI prompt in `src/lib/openai.ts`

---

## 📞 Support

For issues or questions:
1. Check this guide
2. Review error logs in console
3. Check Prisma Studio for database issues
4. Verify environment variables

---

**Happy Building! 🚀**