# 🏠 ChoreBoard

A household chore management app built to learn React and Next.js fundamentals.

## 🎯 Learning Goals

This project teaches you:

- **React Fundamentals**: Components, props, state, events, effects
- **Next.js App Router**: File-based routing, layouts, server components
- **Server Actions**: Form handling without API routes
- **Authentication**: NextAuth.js with OAuth providers
- **Database**: Prisma ORM with SQLite/PostgreSQL
- **TypeScript**: Type-safe React development

## 📚 How to Use This Project

1. **Follow the Learning Plan** - Open `LEARNING_PLAN.md` for the structured curriculum
2. **Complete the Stubs** - Code files have TODO comments to guide you
3. **Interactive Modules** - Visit `/learn` in the browser for hands-on exercises
4. **Build Features** - Each day adds new functionality

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Set up environment
cp env.example .env
# Edit .env with your values

# 3. Initialize database
npm run db:push
npm run db:seed

# 4. Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

## 📁 Project Structure

```
choreboard/
├── app/                    # Next.js App Router
│   ├── page.tsx           # Home page (/)
│   ├── layout.tsx         # Root layout
│   ├── dashboard/         # Dashboard pages
│   ├── learn/             # Interactive learning modules
│   └── api/               # API routes (auth)
│
├── components/            # React components
│   ├── ChoreCard.tsx     # Individual chore display
│   ├── ChoreList.tsx     # List of chores
│   ├── AddChoreForm.tsx  # Creation form
│   └── ui/               # Reusable UI components
│
├── actions/              # Server Actions
│   └── chores.ts        # Chore CRUD operations
│
├── lib/                  # Utilities
│   ├── db.ts            # Prisma client
│   ├── auth.ts          # NextAuth config
│   └── utils.ts         # Helper functions
│
├── prisma/
│   ├── schema.prisma    # Database schema
│   └── seed.ts          # Sample data
│
├── types/               # TypeScript types
├── LEARNING_PLAN.md     # Curriculum guide
└── README.md            # You are here!
```

## 📅 3-Day Curriculum

### Day 1: React Fundamentals
- Components & JSX
- Props & data flow
- State management with useState
- Event handling
- File-based routing

### Day 2: Data & Authentication
- Prisma database setup
- Server Components for data fetching
- NextAuth.js authentication
- Server Actions for mutations
- Form handling

### Day 3: Polish & Deployment
- Loading & error states
- Optimistic updates
- Optional: Realtime with Pusher
- Deployment to Vercel

## 🛠️ Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run db:push` | Push schema to database |
| `npm run db:studio` | Open Prisma Studio GUI |
| `npm run db:seed` | Seed sample data |

## 🔧 Environment Variables

Create a `.env` file with:

```env
# Database
DATABASE_URL="file:./dev.db"

# NextAuth
NEXTAUTH_SECRET="generate-a-random-secret"
NEXTAUTH_URL="http://localhost:3000"

# Google OAuth (optional for Day 2)
GOOGLE_CLIENT_ID=""
GOOGLE_CLIENT_SECRET=""
```

## 📖 Key Concepts Reference

### Server vs Client Components

```tsx
// Server Component (default) - runs on server
async function DataList() {
  const data = await fetchFromDB();  // ✅ Can do this!
  return <ul>{data.map(...)}</ul>;
}

// Client Component - runs in browser
'use client';
function ToggleButton() {
  const [on, setOn] = useState(false);  // ✅ Can use hooks!
  return <button onClick={() => setOn(!on)}>Toggle</button>;
}
```

### Server Actions

```tsx
// actions/chores.ts
'use server';
export async function createChore(data) {
  await prisma.chore.create({ data });
  revalidatePath('/dashboard');
}

// components/Form.tsx
'use client';
import { createChore } from '@/actions/chores';

function Form() {
  return <form action={createChore}>...</form>;
}
```

## 🤝 Getting Help

- **React Docs**: [react.dev](https://react.dev)
- **Next.js Docs**: [nextjs.org/docs](https://nextjs.org/docs)
- **Prisma Docs**: [prisma.io/docs](https://www.prisma.io/docs)

## ✅ Progress Checklist

- [ ] Project setup complete
- [ ] First component created
- [ ] State management working
- [ ] Routing between pages
- [ ] Database connected
- [ ] Authentication working
- [ ] CRUD operations complete
- [ ] Deployed to Vercel

---

Happy learning! 🚀

