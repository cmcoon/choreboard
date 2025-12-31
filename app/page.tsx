/* ===========================================
   LEARNING: Home Page (Server Component)
   ===========================================
   
   📚 CONCEPT: Pages in App Router
   
   In Next.js App Router:
   - page.tsx files define routes
   - app/page.tsx = "/" (home)
   - app/about/page.tsx = "/about"
   - app/dashboard/page.tsx = "/dashboard"
   
   This is a SERVER COMPONENT:
   - Runs on the server during request
   - Can directly access database
   - Can use async/await at component level
   - CANNOT use hooks like useState, useEffect
   - CANNOT handle click events directly
*/

import Link from 'next/link';
import { ArrowRight, CheckCircle, Users, Zap } from 'lucide-react';

// ===========================================
// LEARNING: This is a Server Component
// ===========================================
// Notice: No 'use client' at the top
// Notice: It's an async function (we can await data fetches!)
export default async function HomePage() {
  // TODO (Day 2): Fetch real data here
  // const stats = await prisma.chore.count();
  
  return (
    <div className="space-y-16 py-8">
      {/* Hero Section */}
      <section className="text-center space-y-6">
        <h1 className="text-5xl font-bold tracking-tight text-gray-900">
          Household Chores,{' '}
          <span className="text-primary-600">Simplified</span>
        </h1>
        
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Keep your family organized and accountable. Assign chores, 
          track progress, and celebrate wins together.
        </p>
        
        {/* 
          LEARNING: The Link Component
          - Link is Next.js's version of <a> tags
          - It enables client-side navigation (no full page reload)
          - Prefetches pages on hover for instant navigation
        */}
        <div className="flex gap-4 justify-center">
          <Link
            href="/dashboard"
            className="btn-primary inline-flex items-center gap-2 text-lg"
          >
            Get Started
            <ArrowRight size={20} />
          </Link>
          
          <Link
            href="/learn/components"
            className="btn-secondary inline-flex items-center gap-2 text-lg"
          >
            Learn React
          </Link>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        <FeatureCard
          icon={<CheckCircle className="text-primary-500" size={32} />}
          title="Track Chores"
          description="Create and manage household tasks with due dates and assignments."
        />
        <FeatureCard
          icon={<Users className="text-primary-500" size={32} />}
          title="Family Collaboration"
          description="Invite family members and distribute responsibilities fairly."
        />
        <FeatureCard
          icon={<Zap className="text-primary-500" size={32} />}
          title="Earn Points"
          description="Gamify chores with a points system and friendly competition."
        />
      </section>

      {/* 
        LEARNING: Exercise for You!
        
        TODO: Add a "Recent Activity" section here that shows:
        - Last 3 completed chores (hardcoded for now)
        - Use the ChoreCard component you'll build
        
        Hint: Create an array of mock chores and .map() over them
      */}
    </div>
  );
}

// ===========================================
// LEARNING: Helper Components
// ===========================================
// You can define multiple components in one file!
// These are still server components (no 'use client')
// 
// Props are typed with TypeScript for safety
interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <div className="card p-6 text-center space-y-4 hover:shadow-md transition-shadow">
      <div className="flex justify-center">{icon}</div>
      <h3 className="text-xl font-semibold text-gray-900">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}

