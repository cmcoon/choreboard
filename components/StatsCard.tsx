/* ===========================================
   LEARNING: StatsCard Component
   ===========================================
   
   📚 CONCEPT: Simple Presentational Component
   
   This is a "dumb" component - it just displays data.
   No state, no effects, no events.
   
   This is a SERVER COMPONENT (no 'use client')
   - It could be client, but doesn't need to be
   - Server components have smaller bundle size
*/

import { clsx } from 'clsx';

interface StatsCardProps {
  title: string;
  value: number | string;
  subtitle: string;
  variant?: 'default' | 'success' | 'accent';
}

export function StatsCard({
  title,
  value,
  subtitle,
  variant = 'default',
}: StatsCardProps) {
  return (
    <div
      className={clsx(
        'card p-6 transition-all duration-200 hover:shadow-md',
        // ===========================================
        // LEARNING: Variant Patterns
        // ===========================================
        // Using a 'variant' prop is a common pattern
        // It lets you have different visual styles
        // while keeping the same component structure
        {
          'border-l-4 border-l-gray-400': variant === 'default',
          'border-l-4 border-l-primary-500 bg-primary-50/30': variant === 'success',
          'border-l-4 border-l-accent-400 bg-accent-50/30': variant === 'accent',
        }
      )}
    >
      <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">
        {title}
      </p>
      
      <p
        className={clsx('text-3xl font-bold mt-2', {
          'text-gray-900': variant === 'default',
          'text-primary-700': variant === 'success',
          'text-accent-600': variant === 'accent',
        })}
      >
        {value}
      </p>
      
      <p className="text-sm text-gray-500 mt-1">{subtitle}</p>
    </div>
  );
}

// ===========================================
// LEARNING: When to Use Server Components
// ===========================================
// 
// Use SERVER components when:
// ✅ Just displaying static/fetched data
// ✅ No user interactivity needed
// ✅ No hooks (useState, useEffect)
// ✅ Data comes from database/API
// 
// Use CLIENT components when:
// ❌ User can click, type, interact
// ❌ Need useState or useEffect
// ❌ Using browser APIs (localStorage, etc.)
// ❌ Event handlers needed

