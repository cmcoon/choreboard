/* ===========================================
   LEARNING: Loading UI (Day 3)
   ===========================================
   
   📚 CONCEPT: Suspense & Loading States
   
   Next.js automatically wraps page.tsx in a Suspense boundary.
   While the page is loading, this loading.tsx is shown instead.
   
   This creates a smooth loading experience without extra code!
   
   How it works:
   1. User navigates to /dashboard
   2. loading.tsx renders immediately
   3. Once page.tsx finishes loading data, it replaces loading.tsx
   
   Best Practice: Create "skeleton" UIs that match your page layout
*/

export default function DashboardLoading() {
  return (
    <div className="space-y-8 animate-pulse">
      {/* Header Skeleton */}
      <div className="space-y-2">
        <div className="h-8 w-48 bg-gray-200 rounded skeleton" />
        <div className="h-4 w-64 bg-gray-200 rounded skeleton" />
      </div>

      {/* Stats Cards Skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="card p-6 space-y-3">
            <div className="h-4 w-24 bg-gray-200 rounded skeleton" />
            <div className="h-8 w-16 bg-gray-200 rounded skeleton" />
            <div className="h-3 w-20 bg-gray-200 rounded skeleton" />
          </div>
        ))}
      </div>

      {/* Content Skeleton */}
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="card p-4 flex gap-4">
              <div className="w-6 h-6 bg-gray-200 rounded-full skeleton" />
              <div className="flex-1 space-y-2">
                <div className="h-5 w-48 bg-gray-200 rounded skeleton" />
                <div className="h-4 w-32 bg-gray-200 rounded skeleton" />
              </div>
            </div>
          ))}
        </div>
        
        <div className="card p-6 space-y-4">
          <div className="h-6 w-32 bg-gray-200 rounded skeleton" />
          <div className="h-10 w-full bg-gray-200 rounded skeleton" />
          <div className="h-10 w-full bg-gray-200 rounded skeleton" />
          <div className="h-10 w-full bg-gray-200 rounded skeleton" />
        </div>
      </div>
    </div>
  );
}

