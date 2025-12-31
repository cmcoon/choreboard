# 🎯 ChoreBoard: React & Next.js Learning Journey

## Overview

Build a full-stack chore management app while mastering React fundamentals. This project takes you from zero to deployed in 3 days of focused learning.

---

## 📚 Core Concepts You'll Master

### React Fundamentals
- [ ] **Components** — Building blocks of React UIs
- [ ] **Props** — Passing data to components
- [ ] **State (useState)** — Managing dynamic data
- [ ] **Effects (useEffect)** — Side effects & lifecycle
- [ ] **Events** — Handling user interactions
- [ ] **Conditional Rendering** — Show/hide based on state
- [ ] **Lists & Keys** — Rendering dynamic collections

### Next.js Specifics  
- [ ] **App Router** — File-based routing system
- [ ] **Server Components** — Default, run on server
- [ ] **Client Components** — Interactive, run in browser
- [ ] **Server Actions** — Mutations without API routes
- [ ] **Layouts** — Shared UI structure
- [ ] **Loading States** — Suspense & streaming

### Data & Auth
- [ ] **Prisma ORM** — Type-safe database access
- [ ] **NextAuth.js** — Authentication made simple
- [ ] **Form Handling** — React Hook Form patterns

---

## 🗓️ Day-by-Day Breakdown

### DAY 1: React Fundamentals & Project Setup
**Goal:** Understand React's mental model and build your first components

| Hour | Topic | What You'll Build |
|------|-------|-------------------|
| 1-2 | Environment Setup | Project scaffold, Tailwind, database |
| 3-4 | Components & Props | ChoreCard, ChoreList components |
| 5-6 | State & Events | Interactive toggle, form inputs |
| 7-8 | Routing & Layouts | Dashboard pages, navigation |

**Key Files to Complete:**
- `app/page.tsx` — Home page
- `app/layout.tsx` — Root layout
- `components/ChoreCard.tsx` — Single chore display
- `components/ChoreList.tsx` — List of chores
- `components/AddChoreForm.tsx` — Form component

**Checkpoint:** You can navigate between pages and see a list of hardcoded chores

---

### DAY 2: Data, Auth & Server Actions
**Goal:** Connect to a real database and add user authentication

| Hour | Topic | What You'll Build |
|------|-------|-------------------|
| 1-2 | Prisma Setup | Database schema, seeding |
| 3-4 | Fetching Data | Server components with DB queries |
| 5-6 | NextAuth Setup | Google OAuth login |
| 7-8 | Server Actions | Create, update, delete chores |

**Key Files to Complete:**
- `prisma/schema.prisma` — Database models
- `lib/db.ts` — Database client
- `lib/auth.ts` — Auth configuration
- `actions/chores.ts` — Server actions

**Checkpoint:** Users can log in and CRUD their own chores

---

### DAY 3: Polish, Realtime & Deployment
**Goal:** Add professional polish and deploy to production

| Hour | Topic | What You'll Build |
|------|-------|-------------------|
| 1-2 | Loading & Error States | Suspense, error boundaries |
| 3-4 | Optimistic Updates | Instant UI feedback |
| 5-6 | Realtime (Optional) | Pusher integration |
| 7-8 | Deployment | Ship to Vercel |

**Key Files to Complete:**
- `app/dashboard/loading.tsx` — Loading UI
- `app/dashboard/error.tsx` — Error handling
- `components/OptimisticChores.tsx` — Optimistic updates

**Checkpoint:** Production app live on the internet!

---

## 🧠 React Concepts Deep Dive

### 1. Components — The Building Blocks

Everything in React is a component. Think of them as custom HTML elements.

```tsx
// A component is just a function that returns JSX
function Greeting({ name }) {
  return <h1>Hello, {name}!</h1>;
}

// Use it like HTML
<Greeting name="Colin" />
```

**Your Task:** Build `ChoreCard` that displays a single chore.

---

### 2. Props — Passing Data Down

Props are how parent components pass data to children. They're read-only!

```tsx
// Parent passes data
<ChoreCard 
  title="Wash dishes" 
  assignee="Colin" 
  isComplete={false} 
/>

// Child receives and uses it
function ChoreCard({ title, assignee, isComplete }) {
  return (
    <div>
      <h3>{title}</h3>
      <p>Assigned to: {assignee}</p>
    </div>
  );
}
```

**Your Task:** Pass chore data from `ChoreList` to `ChoreCard` components.

---

### 3. State — Making Things Dynamic

State is data that changes over time. When state changes, React re-renders.

```tsx
'use client'; // State requires client component

import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  
  return (
    <button onClick={() => setCount(count + 1)}>
      Clicked {count} times
    </button>
  );
}
```

**Key Rules:**
- `useState` returns `[currentValue, setterFunction]`
- NEVER modify state directly — always use the setter
- State changes trigger re-renders

**Your Task:** Add `isExpanded` state to ChoreCard for showing details.

---

### 4. Events — Responding to User Actions

React uses camelCase event handlers that receive functions.

```tsx
function Button() {
  const handleClick = (event) => {
    console.log('Button clicked!');
  };
  
  return <button onClick={handleClick}>Click Me</button>;
}
```

**Common Events:**
- `onClick` — Click handler
- `onChange` — Input changes
- `onSubmit` — Form submission
- `onKeyDown` — Keyboard events

**Your Task:** Add complete/uncomplete toggle to ChoreCard.

---

### 5. useEffect — Side Effects

Effects run after render. Perfect for fetching data, subscriptions, timers.

```tsx
'use client';

import { useEffect, useState } from 'react';

function Timer() {
  const [seconds, setSeconds] = useState(0);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds(s => s + 1);
    }, 1000);
    
    // Cleanup function runs on unmount
    return () => clearInterval(interval);
  }, []); // Empty array = run once on mount
  
  return <p>{seconds} seconds elapsed</p>;
}
```

**Dependency Array Rules:**
- `[]` — Run once on mount
- `[value]` — Run when `value` changes
- No array — Run after every render (usually wrong!)

---

### 6. Server vs Client Components

This is the big mental shift in Next.js 13+:

| Server Components (default) | Client Components ('use client') |
|-----------------------------|----------------------------------|
| Run on server only | Run in browser |
| Can access database directly | Can use hooks (useState, useEffect) |
| Can't use hooks | Can handle events |
| Great for static content | Needed for interactivity |
| Smaller JavaScript bundle | Adds to bundle size |

```tsx
// Server Component (default) — can fetch data directly
async function ChoreList() {
  const chores = await prisma.chore.findMany();
  return <ul>{chores.map(c => <li>{c.title}</li>)}</ul>;
}

// Client Component — can use state/effects
'use client';
function ToggleButton() {
  const [on, setOn] = useState(false);
  return <button onClick={() => setOn(!on)}>{on ? 'ON' : 'OFF'}</button>;
}
```

---

## 🏗️ Project Structure

```
choreboard/
├── app/                      # Next.js App Router
│   ├── layout.tsx           # Root layout (nav, providers)
│   ├── page.tsx             # Home page (/)
│   ├── globals.css          # Global styles
│   ├── dashboard/
│   │   ├── page.tsx         # Dashboard page
│   │   ├── loading.tsx      # Loading state
│   │   └── error.tsx        # Error boundary
│   └── api/
│       └── auth/[...nextauth]/route.ts  # Auth API
│
├── components/              # Reusable UI components
│   ├── ui/                  # Generic UI (buttons, cards)
│   ├── ChoreCard.tsx        # Single chore display
│   ├── ChoreList.tsx        # List wrapper
│   ├── AddChoreForm.tsx     # Creation form
│   └── Navbar.tsx           # Navigation
│
├── actions/                 # Server Actions
│   └── chores.ts            # Chore CRUD operations
│
├── lib/                     # Utilities & config
│   ├── db.ts                # Prisma client
│   ├── auth.ts              # NextAuth config
│   └── utils.ts             # Helper functions
│
├── prisma/
│   ├── schema.prisma        # Database schema
│   └── seed.ts              # Seed data
│
└── types/                   # TypeScript types
    └── index.ts
```

---

## 🧪 Exercises & Challenges

### Day 1 Exercises

1. **Component Composition**
   - Create a `Badge` component for chore status
   - Compose it inside `ChoreCard`

2. **State Practice**
   - Add a filter dropdown (All/Completed/Pending)
   - Filter the chore list based on selection

3. **Event Handling**
   - Add keyboard shortcuts (Enter to submit form)
   - Double-click to edit chore title

### Day 2 Exercises

1. **Data Fetching**
   - Add pagination to the chore list
   - Implement search functionality

2. **Auth Patterns**
   - Show different UI for logged-in vs anonymous users
   - Protect the dashboard route

3. **Form Validation**
   - Add client-side validation with helpful error messages
   - Prevent duplicate chore names

### Day 3 Exercises

1. **Loading States**
   - Add skeleton loaders for chores
   - Show spinner during form submission

2. **Error Handling**
   - Display toast notifications for errors
   - Add retry buttons for failed operations

---

## 📖 Recommended Resources

### Official Docs (Best Source!)
- [React Docs](https://react.dev) — Interactive tutorials
- [Next.js Docs](https://nextjs.org/docs) — App Router guide
- [Prisma Docs](https://www.prisma.io/docs) — Database guide

### Video Courses
- [React Foundations](https://nextjs.org/learn/react-foundations) — By Vercel
- [Theo's Next.js Course](https://www.youtube.com/c/TheoBrowne1017) — Practical patterns

### Practice
- [React Challenges](https://reactchallenges.com)
- [Frontend Mentor](https://frontendmentor.io) — Real UI challenges

---

## ✅ Progress Tracker

### Day 1
- [ ] Project setup complete
- [ ] Created first component
- [ ] Added props to component
- [ ] Used useState for interactivity
- [ ] Handled click events
- [ ] Created multiple routes
- [ ] Built navigation

### Day 2
- [ ] Database connected
- [ ] Fetching data in server component
- [ ] Auth working with Google
- [ ] Created first server action
- [ ] Full CRUD operations
- [ ] Protected routes

### Day 3
- [ ] Added loading states
- [ ] Error boundaries working
- [ ] Optimistic updates
- [ ] Deployed to Vercel
- [ ] 🎉 COMPLETE!

---

Happy coding! 🚀

