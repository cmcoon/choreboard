/* ===========================================
   LEARNING: ChoreList Component
   ===========================================
   
   📚 CONCEPT: Lists & Keys
   
   When rendering arrays in React, each item needs a unique "key" prop.
   This helps React track which items changed, added, or removed.
   
   This is a CLIENT COMPONENT because:
   - It uses optimistic updates (Day 3)
   - It handles toggle callbacks
*/

'use client';

import { useState, useOptimistic } from 'react';
import { ChoreCard, Chore } from './ChoreCard';
import { ListTodo } from 'lucide-react';

interface ChoreListProps {
  chores: Chore[];
}

export function ChoreList({ chores: initialChores }: ChoreListProps) {
  // ===========================================
  // LEARNING: Local State from Props
  // ===========================================
  // We create local state initialized from props
  // This allows us to update the UI optimistically
  const [chores, setChores] = useState(initialChores);

  // ===========================================
  // LEARNING: useOptimistic (Day 3 - Advanced)
  // ===========================================
  // This hook enables instant UI updates while server action runs
  // Skip this for now, come back on Day 3!
  // 
  // const [optimisticChores, addOptimisticChore] = useOptimistic(
  //   chores,
  //   (state, updatedChore: Chore) =>
  //     state.map(c => c.id === updatedChore.id ? updatedChore : c)
  // );

  // ===========================================
  // LEARNING: Handler Functions
  // ===========================================
  const handleToggle = (id: string) => {
    // Update local state immediately (optimistic update)
    setChores(prevChores =>
      prevChores.map(chore =>
        chore.id === id
          ? { ...chore, isCompleted: !chore.isCompleted }
          : chore
      )
    );
    
    // TODO (Day 2): Call server action to persist
    // toggleChore(id);
  };

  // ===========================================
  // LEARNING: Empty State
  // ===========================================
  // Always handle the case when there's no data!
  if (chores.length === 0) {
    return (
      <div className="card p-12 text-center space-y-4">
        <ListTodo size={48} className="mx-auto text-gray-400" />
        <h3 className="text-lg font-medium text-gray-900">No chores yet</h3>
        <p className="text-gray-600">
          Add your first chore to get started!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-gray-900">Your Chores</h2>
        <span className="text-sm text-gray-500">
          {chores.filter(c => c.isCompleted).length} of {chores.length} completed
        </span>
      </div>

      {/* ===========================================
          LEARNING: Rendering Lists with .map()
          ===========================================
          We use .map() to transform each chore into a ChoreCard
          
          KEY RULE: Always provide a unique "key" prop!
          - Use a unique ID (best)
          - Don't use array index as key (causes bugs with reordering)
      */}
      <div className="space-y-3">
        {chores.map((chore) => (
          <ChoreCard
            key={chore.id} // REQUIRED: Unique key for React
            chore={chore}
            onToggle={handleToggle}
          />
        ))}
      </div>

      {/* 
        EXERCISE: Add Sorting & Filtering!
        
        TODO: Add buttons to sort by:
        - Due date
        - Points
        - Completion status
        
        Hint: Create a sortedChores variable:
        const sortedChores = [...chores].sort((a, b) => {...})
        
        Then map over sortedChores instead of chores
      */}
    </div>
  );
}

// ===========================================
// LEARNING: Why Keys Matter
// ===========================================
// Without keys, React can't tell items apart when the list changes.
// This leads to:
// - Performance issues (re-rendering everything)
// - Bugs with component state (wrong item updates)
// 
// Example of what NOT to do:
// {chores.map((chore, index) => (
//   <ChoreCard key={index} ... />  // ❌ BAD: index can change
// ))}
//
// Always use unique, stable IDs:
// {chores.map((chore) => (
//   <ChoreCard key={chore.id} ... />  // ✅ GOOD: id is stable
// ))}

