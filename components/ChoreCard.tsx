/* ===========================================
   LEARNING: ChoreCard Component
   ===========================================
   
   📚 CONCEPT: Components & Props
   
   This is a CLIENT COMPONENT because:
   - It handles click events (toggle completion)
   - It has local state (expanded details)
   
   EXERCISE: Complete the TODOs to practice React fundamentals!
*/

'use client';

import { useState } from 'react';
import { Check, Circle, Clock, User, ChevronDown, ChevronUp } from 'lucide-react';
import { clsx } from 'clsx';

// ===========================================
// LEARNING: TypeScript Interface
// ===========================================
// Define the shape of a Chore object
// This provides type safety and autocomplete!
export interface Chore {
  id: string;
  title: string;
  description?: string; // ? means optional
  isCompleted: boolean;
  assignee: string;
  dueDate: Date;
  points: number;
}

interface ChoreCardProps {
  chore: Chore;
  onToggle?: (id: string) => void; // Optional callback when toggled
}

export function ChoreCard({ chore, onToggle }: ChoreCardProps) {
  // ===========================================
  // LEARNING: useState for Local State
  // ===========================================
  // This state controls whether the details section is expanded
  // 
  // TODO: Add this state! 
  // const [isExpanded, setIsExpanded] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  
  // ===========================================
  // LEARNING: Event Handlers
  // ===========================================
  // Functions that run when events occur (clicks, etc.)
  const handleToggleComplete = () => {
    // TODO (Day 2): Call server action to update database
    // For now, just call the optional callback
    if (onToggle) {
      onToggle(chore.id);
    }
  };

  const handleToggleExpand = () => {
    // TODO: Toggle the isExpanded state
    // Hint: setIsExpanded(!isExpanded)
    setIsExpanded(!isExpanded);
  };

  // ===========================================
  // LEARNING: Helper Functions
  // ===========================================
  // Format the due date nicely
  const formatDueDate = (date: Date) => {
    const now = new Date();
    const due = new Date(date);
    const diffDays = Math.ceil((due.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return 'Overdue';
    if (diffDays === 0) return 'Due today';
    if (diffDays === 1) return 'Due tomorrow';
    return `Due in ${diffDays} days`;
  };

  return (
    <div
      className={clsx(
        'card p-4 transition-all duration-200 hover:shadow-md',
        {
          'opacity-60': chore.isCompleted,
          'border-l-4 border-l-primary-500': !chore.isCompleted,
        }
      )}
    >
      {/* Main Row */}
      <div className="flex items-center gap-4">
        {/* ===========================================
            LEARNING: Click Events
            =========================================== */}
        <button
          onClick={handleToggleComplete}
          className={clsx(
            'w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors',
            {
              'border-primary-500 bg-primary-500 text-white': chore.isCompleted,
              'border-gray-300 hover:border-primary-500': !chore.isCompleted,
            }
          )}
          aria-label={chore.isCompleted ? 'Mark incomplete' : 'Mark complete'}
        >
          {/* 
            LEARNING: Conditional Rendering
            Show checkmark if completed, empty circle if not
          */}
          {chore.isCompleted ? <Check size={14} /> : null}
        </button>

        {/* Chore Info */}
        <div className="flex-1 min-w-0">
          <h3
            className={clsx('font-medium text-gray-900', {
              'line-through': chore.isCompleted,
            })}
          >
            {chore.title}
          </h3>
          
          {/* Meta info row */}
          <div className="flex items-center gap-4 mt-1 text-sm text-gray-500">
            <span className="flex items-center gap-1">
              <User size={14} />
              {chore.assignee}
            </span>
            <span className="flex items-center gap-1">
              <Clock size={14} />
              {formatDueDate(chore.dueDate)}
            </span>
            <span className="text-primary-600 font-medium">
              +{chore.points} pts
            </span>
          </div>
        </div>

        {/* Expand Button */}
        {chore.description && (
          <button
            onClick={handleToggleExpand}
            className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
            aria-label={isExpanded ? 'Collapse details' : 'Expand details'}
          >
            {/* 
              TODO: Show ChevronUp when expanded, ChevronDown when collapsed
              Hint: {isExpanded ? <ChevronUp /> : <ChevronDown />}
            */}
            {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
          </button>
        )}
      </div>

      {/* ===========================================
          LEARNING: Conditional Rendering with &&
          Only render this section if isExpanded is true
          =========================================== */}
      {isExpanded && chore.description && (
        <div className="mt-4 pt-4 border-t border-gray-100 animate-fade-in">
          <p className="text-gray-600">{chore.description}</p>
          
          {/* 
            EXERCISE: Add action buttons here!
            
            TODO: Add "Edit" and "Delete" buttons
            - Use onClick handlers
            - Style with appropriate colors
            - Day 2: Connect to server actions
          */}
        </div>
      )}
    </div>
  );
}

// ===========================================
// LEARNING: Default Export vs Named Export
// ===========================================
// Named export: export function ChoreCard() {}
// - Import with: import { ChoreCard } from './ChoreCard'
// 
// Default export: export default function ChoreCard() {}
// - Import with: import ChoreCard from './ChoreCard'
// - Only one per file
//
// We use NAMED exports for components (recommended)

