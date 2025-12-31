/* ===========================================
   LEARNING: Form Component
   ===========================================
   
   📚 CONCEPT: Forms & Controlled Components
   
   In React, forms can be:
   1. Controlled: React state controls input values
   2. Uncontrolled: DOM controls input values (using ref)
   
   This form is CONTROLLED - we track each input in state.
   
   Day 2: We'll connect this to a Server Action for submission.
*/

'use client';

import { useState, FormEvent } from 'react';
import { Plus, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

export function AddChoreForm() {
  // ===========================================
  // LEARNING: Form State
  // ===========================================
  // Each form field has its own state variable
  // When the input changes, we update state, which re-renders
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [assignee, setAssignee] = useState('');
  const [points, setPoints] = useState(10);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // ===========================================
  // LEARNING: Form Submission Handler
  // ===========================================
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    // Prevent the default form behavior (page reload)
    e.preventDefault();
    
    // Validation
    if (!title.trim()) {
      toast.error('Title is required');
      return;
    }

    setIsSubmitting(true);

    try {
      // TODO (Day 2): Replace with server action call
      // await createChore({ title, description, assignee, points });
      
      // Simulate network delay for now
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Show success message
      toast.success('Chore added successfully!');
      
      // Reset form
      setTitle('');
      setDescription('');
      setAssignee('');
      setPoints(10);
      
    } catch (error) {
      toast.error('Failed to add chore');
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="card p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        Add New Chore
      </h3>

      {/* 
        LEARNING: Form Element
        - onSubmit handler runs when form is submitted
        - Submission can happen via button click OR Enter key
      */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* ===========================================
            LEARNING: Controlled Input
            ===========================================
            value={title} - Input displays state value
            onChange={...} - Updates state when user types
            
            This creates a "two-way binding" between state and input
        */}
        <div>
          <label
            htmlFor="title"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Title *
          </label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Wash the dishes"
            className="input"
            disabled={isSubmitting}
          />
        </div>

        <div>
          <label
            htmlFor="description"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Description
          </label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Add details..."
            rows={2}
            className="input resize-none"
            disabled={isSubmitting}
          />
        </div>

        <div>
          <label
            htmlFor="assignee"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Assign to
          </label>
          {/* 
            TODO (Day 2): Replace with select dropdown 
            populated from household members
          */}
          <input
            id="assignee"
            type="text"
            value={assignee}
            onChange={(e) => setAssignee(e.target.value)}
            placeholder="e.g., Colin"
            className="input"
            disabled={isSubmitting}
          />
        </div>

        {/* ===========================================
            LEARNING: Number Input
            ===========================================
            Number inputs need special handling:
            - e.target.value is always a string
            - We convert to number with Number() or parseInt()
        */}
        <div>
          <label
            htmlFor="points"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Points: {points}
          </label>
          <input
            id="points"
            type="range"
            min={5}
            max={50}
            step={5}
            value={points}
            onChange={(e) => setPoints(Number(e.target.value))}
            className="w-full accent-primary-500"
            disabled={isSubmitting}
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>Easy (5)</span>
            <span>Hard (50)</span>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full btn-primary flex items-center justify-center gap-2"
        >
          {/* 
            LEARNING: Conditional Content
            Show loading spinner while submitting
          */}
          {isSubmitting ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              Adding...
            </>
          ) : (
            <>
              <Plus size={18} />
              Add Chore
            </>
          )}
        </button>
      </form>

      {/* 
        EXERCISE: Add Form Validation!
        
        TODO: Display validation errors below inputs
        - Title must be at least 3 characters
        - Assignee is required
        
        Hint: Create an 'errors' state object:
        const [errors, setErrors] = useState<{title?: string; assignee?: string}>({})
      */}
    </div>
  );
}

// ===========================================
// LEARNING: Controlled vs Uncontrolled
// ===========================================
// 
// CONTROLLED (what we use):
// - React state is the "source of truth"
// - Input value always reflects state
// - More React-idiomatic, easier to validate
// 
// const [value, setValue] = useState('');
// <input value={value} onChange={e => setValue(e.target.value)} />
// 
// UNCONTROLLED (alternative):
// - DOM is the "source of truth"
// - Uses ref to read value when needed
// - Simpler for basic cases
// 
// const inputRef = useRef();
// <input ref={inputRef} />
// const value = inputRef.current.value;

