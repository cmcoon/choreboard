/* ===========================================
   LEARNING: Interactive useEffect Demo
   ===========================================
*/

'use client';

import { useState, useEffect } from 'react';

export function EffectDemo() {
  const [userId, setUserId] = useState(1);
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const [loading, setLoading] = useState(false);
  const [renderCount, setRenderCount] = useState(0);

  // ===========================================
  // LEARNING: Data Fetching Effect
  // ===========================================
  // This effect runs whenever userId changes
  useEffect(() => {
    let cancelled = false;
    
    async function fetchUser() {
      setLoading(true);
      
      // Simulate API call
      await new Promise(r => setTimeout(r, 500));
      
      // Mock user data
      const mockUsers = [
        { name: 'Alice Johnson', email: 'alice@example.com' },
        { name: 'Bob Smith', email: 'bob@example.com' },
        { name: 'Charlie Brown', email: 'charlie@example.com' },
        { name: 'Diana Ross', email: 'diana@example.com' },
        { name: 'Eve Wilson', email: 'eve@example.com' },
      ];
      
      if (!cancelled) {
        setUser(mockUsers[userId - 1] || mockUsers[0]);
        setLoading(false);
      }
    }
    
    fetchUser();
    
    // Cleanup function
    return () => {
      cancelled = true;
    };
  }, [userId]); // Dependency: runs when userId changes

  // ===========================================
  // LEARNING: Render Counter Effect
  // ===========================================
  // This effect runs on EVERY render (no deps) - usually not what you want!
  useEffect(() => {
    setRenderCount(c => c + 1);
  });

  // ===========================================
  // LEARNING: Mount-only Effect
  // ===========================================
  // Empty deps = runs once on mount
  useEffect(() => {
    console.log('Component mounted! This only runs once.');
    
    return () => {
      console.log('Component unmounting! Cleanup here.');
    };
  }, []);

  return (
    <div className="card p-6 space-y-6">
      {/* User Selector */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">
          Select User ID to Fetch:
        </label>
        <div className="flex gap-2">
          {[1, 2, 3, 4, 5].map((id) => (
            <button
              key={id}
              onClick={() => setUserId(id)}
              className={`w-10 h-10 rounded-lg font-medium transition-colors ${
                userId === id
                  ? 'bg-primary-500 text-white'
                  : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
              }`}
            >
              {id}
            </button>
          ))}
        </div>
      </div>

      {/* User Display */}
      <div className="p-4 bg-gray-50 rounded-lg">
        {loading ? (
          <div className="flex items-center gap-3">
            <div className="w-5 h-5 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" />
            <span className="text-gray-600">Loading user {userId}...</span>
          </div>
        ) : user ? (
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-semibold">
              {user.name.charAt(0)}
            </div>
            <div>
              <p className="font-semibold text-gray-900">{user.name}</p>
              <p className="text-sm text-gray-600">{user.email}</p>
            </div>
          </div>
        ) : null}
      </div>

      {/* Effect Explanation */}
      <div className="space-y-3 text-sm">
        <div className="flex items-center gap-2 text-gray-600">
          <span className="w-3 h-3 rounded-full bg-primary-500"></span>
          <span>Effect runs when <code className="bg-gray-100 px-1 rounded">userId</code> changes</span>
        </div>
        <div className="flex items-center gap-2 text-gray-600">
          <span className="w-3 h-3 rounded-full bg-amber-500"></span>
          <span>Component has rendered <strong>{renderCount}</strong> times</span>
        </div>
      </div>

      {/* Code View */}
      <details className="group">
        <summary className="cursor-pointer text-sm text-gray-500 hover:text-gray-700">
          View the effect code
        </summary>
        <pre className="mt-3 bg-gray-900 text-gray-100 p-4 rounded-lg text-xs overflow-x-auto">
{`useEffect(() => {
  let cancelled = false;
  
  async function fetchUser() {
    setLoading(true);
    await fetch(\`/api/users/\${userId}\`);
    
    if (!cancelled) {
      setUser(data);
      setLoading(false);
    }
  }
  
  fetchUser();
  
  return () => { cancelled = true; };
}, [userId]); // Re-runs when userId changes`}
        </pre>
      </details>
    </div>
  );
}

