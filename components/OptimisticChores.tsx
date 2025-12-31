/* ===========================================
   LEARNING: Optimistic Updates (Day 3)
   ===========================================
   
   📚 CONCEPT: useOptimistic Hook
   
   Optimistic updates show changes immediately in the UI
   before the server confirms them. This makes the app feel faster!
   
   React 19+ includes useOptimistic hook for this pattern.
*/

'use client';

import { useOptimistic, useTransition } from 'react';
import { Chore } from './ChoreCard';
import { toggleChore } from '@/actions/chores';
import { Check, Circle, Loader2 } from 'lucide-react';
import { clsx } from 'clsx';

interface OptimisticChoreListProps {
  chores: Chore[];
}

export function OptimisticChoreList({ chores }: OptimisticChoreListProps) {
  // ===========================================
  // LEARNING: useOptimistic
  // ===========================================
  // Creates an optimistic version of state that updates immediately,
  // then syncs with the real data when the server responds.
  // 
  // Syntax: useOptimistic(initialState, reducerFunction)
  const [optimisticChores, addOptimisticUpdate] = useOptimistic(
    chores,
    // This reducer applies the optimistic update
    (currentChores, choreId: string) =>
      currentChores.map((chore) =>
        chore.id === choreId
          ? { ...chore, isCompleted: !chore.isCompleted }
          : chore
      )
  );

  // ===========================================
  // LEARNING: useTransition
  // ===========================================
  // Marks a state update as non-urgent, showing pending state
  const [isPending, startTransition] = useTransition();

  const handleToggle = (choreId: string) => {
    startTransition(async () => {
      // 1. Apply optimistic update immediately
      addOptimisticUpdate(choreId);
      
      // 2. Call server action (might take time)
      await toggleChore(choreId);
      
      // 3. When done, React reconciles optimistic state with real data
    });
  };

  return (
    <div className="space-y-3">
      {/* Pending indicator */}
      {isPending && (
        <div className="flex items-center gap-2 text-sm text-gray-500 py-2">
          <Loader2 size={16} className="animate-spin" />
          Saving changes...
        </div>
      )}

      {/* Chore list with optimistic state */}
      {optimisticChores.map((chore) => (
        <div
          key={chore.id}
          className={clsx(
            'card p-4 flex items-center gap-4 transition-all duration-200',
            {
              'opacity-60 bg-gray-50': chore.isCompleted,
            }
          )}
        >
          {/* Toggle Button */}
          <button
            onClick={() => handleToggle(chore.id)}
            className={clsx(
              'w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all',
              {
                'border-primary-500 bg-primary-500 text-white': chore.isCompleted,
                'border-gray-300 hover:border-primary-400': !chore.isCompleted,
              }
            )}
          >
            {chore.isCompleted && <Check size={14} />}
          </button>

          {/* Chore Info */}
          <div className="flex-1">
            <p
              className={clsx('font-medium', {
                'line-through text-gray-500': chore.isCompleted,
                'text-gray-900': !chore.isCompleted,
              })}
            >
              {chore.title}
            </p>
            <p className="text-sm text-gray-500">{chore.assignee}</p>
          </div>

          {/* Points */}
          <span className="text-primary-600 font-medium">
            +{chore.points} pts
          </span>
        </div>
      ))}
    </div>
  );
}

// ===========================================
// LEARNING: Optimistic Update Pattern
// ===========================================
// 
// Without optimistic updates:
// 1. User clicks → Loading spinner
// 2. Wait for server (500ms+)
// 3. UI updates
// → Feels slow!
// 
// With optimistic updates:
// 1. User clicks → UI updates IMMEDIATELY
// 2. Server processes in background
// 3. If error, revert UI
// → Feels instant!
// 
// When to use:
// ✅ Toggle actions (like/complete/favorite)
// ✅ Adding items to lists
// ✅ Simple updates with low failure rate
// 
// When NOT to use:
// ❌ Complex validations
// ❌ Actions that frequently fail
// ❌ Actions where wrong state is very bad

