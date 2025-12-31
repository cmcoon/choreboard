/* ===========================================
   LEARNING: Error Boundary (Day 3)
   ===========================================
   
   📚 CONCEPT: Error Handling
   
   If page.tsx throws an error, this error.tsx catches it
   instead of crashing the whole app.
   
   IMPORTANT: This MUST be a Client Component ('use client')
   because it uses hooks (useEffect) and event handlers.
   
   Props:
   - error: The error that was thrown
   - reset: Function to retry rendering the page
*/

'use client';

import { useEffect } from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function DashboardError({ error, reset }: ErrorProps) {
  // ===========================================
  // LEARNING: useEffect for Side Effects
  // ===========================================
  // We use useEffect to log errors when they occur.
  // The [error] dependency means this runs when 'error' changes.
  useEffect(() => {
    // Log the error to an error reporting service
    console.error('Dashboard error:', error);
    
    // In production, you'd send this to Sentry, LogRocket, etc.
    // logErrorToService(error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] space-y-6">
      <div className="text-red-500">
        <AlertCircle size={64} />
      </div>
      
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-semibold text-gray-900">
          Something went wrong!
        </h2>
        <p className="text-gray-600 max-w-md">
          We encountered an error loading the dashboard. 
          This has been logged and we're looking into it.
        </p>
        
        {/* Show error message in development */}
        {process.env.NODE_ENV === 'development' && (
          <pre className="mt-4 p-4 bg-red-50 rounded-lg text-left text-sm text-red-700 overflow-auto max-w-lg">
            {error.message}
          </pre>
        )}
      </div>

      {/* 
        LEARNING: Event Handlers
        onClick takes a function - when clicked, it calls reset()
        reset() will re-attempt to render the page
      */}
      <button
        onClick={() => reset()}
        className="btn-primary inline-flex items-center gap-2"
      >
        <RefreshCw size={18} />
        Try Again
      </button>
    </div>
  );
}

