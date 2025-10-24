# Quick Reference - Web Builder SAAS

## 🚨 FIRST: Upgrade Node.js to 20.9.0+

Your current version: **18.16.1** ❌
Required version: **20.9.0+** ✅

```bash
# Using NVM (recommended)
nvm install 20
nvm use 20

# Verify
node --version
```

---

## ⚡ Quick Setup (5 minutes)

```bash
# 1. Navigate to project
cd c:\Users\cullm\OneDrive\Desktop\JD3\REACTSAAS\web-builder-saas

# 2. Install Prisma (after Node 20 upgrade)
npm install -D prisma --legacy-peer-deps

# 3. Install next-themes
npm install next-themes --legacy-peer-deps

# 4. Setup environment
copy .env.example .env
# Edit .env with your keys

# 5. Initialize database
npx prisma generate
npx prisma db push

# 6. Run development server
npm run dev
```

---

## 🔑 Required Environment Variables

Minimum required to run:

```env
# Database (use this for quick start)
DATABASE_URL="file:./dev.db"

# Auth (generate secret: openssl rand -base64 32)
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-generated-secret-here"

# OpenAI (get from platform.openai.com)
OPENAI_API_KEY="sk-your-key"
OPENAI_MODEL="gpt-3.5-turbo"

# Stripe (get test keys from stripe.com)
STRIPE_SECRET_KEY="sk_test_your-key"
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_your-key"
STRIPE_WEBHOOK_SECRET="whsec_your-secret"
```

---

## 📝 Essential Commands

### Development
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
```

### Database
```bash
npx prisma generate       # Generate Prisma Client
npx prisma db push        # Push schema to database
npx prisma studio         # Open database GUI
npx prisma migrate reset  # Reset database (WARNING: deletes data)
```

### Stripe (Local Testing)
```bash
# Install Stripe CLI first
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

---

## 🎯 Key Features & Files

### Authentication
- **Sign up**: `app/auth/signup/page.tsx`
- **Sign in**: `app/auth/signin/page.tsx`
- **API**: `src/app/api/auth/[...nextauth]/route.ts`
- **Config**: `src/lib/auth.ts`

### Web Builder
- **Builder UI**: `app/builder/[projectId]/page.tsx`
- **Dashboard**: `app/dashboard/page.tsx`
- **API**: `src/app/api/projects/`

### AI Generation
- **API**: `src/app/api/ai/generate-component/route.ts`
- **Logic**: `src/lib/openai.ts`

### Admin
- **APIs**: `src/app/api/admin/`
- **TODO**: Create `app/admin/page.tsx`

### Database
- **Schema**: `prisma/schema.prisma`
- **Client**: `src/lib/prisma.ts`

---

## 🌐 URLs

```
Landing Page:     http://localhost:3000
Sign Up:          http://localhost:3000/auth/signup
Sign In:          http://localhost:3000/auth/signin
Dashboard:        http://localhost:3000/dashboard
Builder:          http://localhost:3000/builder/[projectId]
Prisma Studio:    http://localhost:5555
```

---

## 🔧 API Endpoints

### Public
```
POST /api/auth/signup           # Create account
```

### Protected (Requires Auth)
```
GET    /api/projects            # List projects
POST   /api/projects            # Create project
GET    /api/projects/[id]       # Get project
PATCH  /api/projects/[id]       # Update project
DELETE /api/projects/[id]       # Delete project

POST   /api/ai/generate-component  # Generate component
```

### Admin Only
```
GET    /api/admin/users         # List users
PATCH  /api/admin/users/[id]    # Update user
DELETE /api/admin/users/[id]    # Delete user
```

### Moderation (Admin/Moderator)
```
GET  /api/moderation/flags               # List flags
POST /api/moderation/flags               # Create flag
POST /api/moderation/flags/[id]/action   # Take action
```

---

## 🎨 Subscription Tiers

| Tier | AI Generations/Day | Projects | Price |
|------|-------------------|----------|-------|
| FREE | 5 | 1 | $0 |
| STARTER | 50 | 5 | Setup in Stripe |
| PRO | 500 | Unlimited | Setup in Stripe |
| ENTERPRISE | 10,000 | Unlimited | Setup in Stripe |

---

## 🐛 Common Issues & Fixes

### Issue: Node version error
```bash
Solution: nvm install 20 && nvm use 20
```

### Issue: Cannot find module '@/lib/...'
```bash
Solution: npm run dev (generates types)
```

### Issue: Database connection failed
```bash
Solution: Check .env DATABASE_URL
Quick fix: DATABASE_URL="file:./dev.db"
```

### Issue: Prisma Client not generated
```bash
Solution: npx prisma generate
```

### Issue: Stripe webhook not working
```bash
Solution: stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

---

## 📦 Tech Stack

- **Framework**: Next.js 16
- **Language**: TypeScript
- **UI**: HeroUI (NextUI successor)
- **Database**: PostgreSQL/MySQL/SQLite via Prisma
- **Auth**: NextAuth.js
- **Payments**: Stripe
- **AI**: OpenAI GPT-4
- **Drag & Drop**: @dnd-kit
- **Styling**: Tailwind CSS

---

## 📚 Documentation Files

- **GET-STARTED.md** ← Start here!
- **SETUP-GUIDE.md** ← Detailed setup
- **QUICK-REF.md** ← This file
- **README.md** ← Project overview
- **.env.example** ← Environment template

---

## 🎯 Next Steps

### Immediate (Required)
1. ✅ Upgrade to Node.js 20
2. ✅ Install Prisma: `npm install -D prisma --legacy-peer-deps`
3. ✅ Setup .env file
4. ✅ Run: `npx prisma db push`
5. ✅ Run: `npm run dev`

### Optional (Enhancements)
- [ ] Create admin panel UI
- [ ] Create pricing page
- [ ] Add component editing
- [ ] Implement file uploads
- [ ] Add more component types

---

## 💡 Pro Tips

1. **Use SQLite for development**: `DATABASE_URL="file:./dev.db"`
2. **Use Prisma Studio**: Great for viewing/editing data
3. **Test Stripe with CLI**: No need for webhooks setup initially
4. **Start with gpt-3.5-turbo**: Cheaper while testing
5. **Check logs**: Console shows detailed error messages

---

## 🆘 Need Help?

1. Check error in terminal/console
2. Verify `.env` variables are set
3. Run `npx prisma studio` to check database
4. Review `SETUP-GUIDE.md` for details
5. Check that Node.js is version 20+

---

**Ready to build? Run `npm run dev` and visit http://localhost:3000** 🚀