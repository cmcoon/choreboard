/* ===========================================
   LEARNING MODULE: Effects & Lifecycle
   ===========================================
   
   useEffect is React's way to handle "side effects" -
   things that happen outside the React render cycle.
*/

import { EffectDemo } from './EffectDemo';

export default function EffectsLearnPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-12">
      {/* Header */}
      <div className="space-y-4">
        <h1 className="text-3xl font-bold text-gray-900">
          Effects & Lifecycle
        </h1>
        <p className="text-lg text-gray-600">
          useEffect lets you synchronize a component with external systems -
          like APIs, timers, or subscriptions.
        </p>
      </div>

      {/* Concept 1: What is useEffect? */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold text-gray-900">
          1. What is useEffect?
        </h2>
        
        <div className="card p-6 bg-gray-50">
          <p className="text-gray-700 mb-4">
            Effects run <strong>after render</strong>. They're for operations 
            that can't happen during rendering, like fetching data or setting up subscriptions.
          </p>
          
          <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg text-sm overflow-x-auto">
{`useEffect(() => {
  // This code runs AFTER the component renders
  
  // Setup: runs when effect fires
  const subscription = api.subscribe(handleData);
  
  // Cleanup: runs before next effect or unmount
  return () => {
    subscription.unsubscribe();
  };
}, [dependencies]); // Only re-run if these change`}
          </pre>
        </div>
      </section>

      {/* Concept 2: Dependencies */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold text-gray-900">
          2. The Dependency Array
        </h2>
        
        <div className="grid md:grid-cols-3 gap-4">
          <div className="card p-5">
            <h4 className="font-medium text-gray-900 mb-2">
              <code className="bg-purple-100 text-purple-700 px-2 py-1 rounded">[]</code>
              <span className="ml-2">Empty Array</span>
            </h4>
            <p className="text-sm text-gray-600 mb-3">Run once on mount only</p>
            <pre className="text-xs bg-gray-100 p-2 rounded">
{`useEffect(() => {
  // Like componentDidMount
  fetchInitialData();
}, []);`}
            </pre>
          </div>
          
          <div className="card p-5">
            <h4 className="font-medium text-gray-900 mb-2">
              <code className="bg-blue-100 text-blue-700 px-2 py-1 rounded">[dep]</code>
              <span className="ml-2">With Dependencies</span>
            </h4>
            <p className="text-sm text-gray-600 mb-3">Run when deps change</p>
            <pre className="text-xs bg-gray-100 p-2 rounded">
{`useEffect(() => {
  // Runs when userId changes
  fetchUser(userId);
}, [userId]);`}
            </pre>
          </div>
          
          <div className="card p-5 border-red-200 bg-red-50">
            <h4 className="font-medium text-gray-900 mb-2">
              <code className="bg-red-100 text-red-700 px-2 py-1 rounded">none</code>
              <span className="ml-2">No Array ⚠️</span>
            </h4>
            <p className="text-sm text-red-600 mb-3">Run every render (usually wrong!)</p>
            <pre className="text-xs bg-red-100 p-2 rounded">
{`useEffect(() => {
  // Runs EVERY render
  // Usually causes bugs!
});`}
            </pre>
          </div>
        </div>
      </section>

      {/* Interactive Demo */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold text-gray-900">
          3. Try It Yourself
        </h2>
        
        <EffectDemo />
      </section>

      {/* Common Patterns */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold text-gray-900">
          4. Common Patterns
        </h2>

        <div className="space-y-4">
          <div className="card p-5">
            <h4 className="font-medium text-gray-900 mb-3">Data Fetching</h4>
            <pre className="bg-gray-100 p-3 rounded text-sm">
{`useEffect(() => {
  let cancelled = false;
  
  async function fetchData() {
    const res = await fetch(\`/api/user/\${userId}\`);
    const data = await res.json();
    
    // Only update if not cancelled
    if (!cancelled) {
      setUser(data);
    }
  }
  
  fetchData();
  
  // Cleanup: prevent state updates after unmount
  return () => { cancelled = true; };
}, [userId]);`}
            </pre>
          </div>

          <div className="card p-5">
            <h4 className="font-medium text-gray-900 mb-3">Event Listeners</h4>
            <pre className="bg-gray-100 p-3 rounded text-sm">
{`useEffect(() => {
  function handleResize() {
    setWindowWidth(window.innerWidth);
  }
  
  window.addEventListener('resize', handleResize);
  
  // Cleanup: remove listener on unmount
  return () => {
    window.removeEventListener('resize', handleResize);
  };
}, []);`}
            </pre>
          </div>

          <div className="card p-5">
            <h4 className="font-medium text-gray-900 mb-3">Timers</h4>
            <pre className="bg-gray-100 p-3 rounded text-sm">
{`useEffect(() => {
  const timer = setInterval(() => {
    setSeconds(s => s + 1);
  }, 1000);
  
  // Cleanup: clear timer on unmount
  return () => clearInterval(timer);
}, []);`}
            </pre>
          </div>
        </div>
      </section>

      {/* Warning */}
      <section className="card p-6 bg-amber-50 border-amber-200 space-y-4">
        <h2 className="text-xl font-semibold text-amber-900">
          ⚠️ Common Mistakes
        </h2>
        
        <ul className="space-y-3 text-amber-800">
          <li className="flex gap-2">
            <span>❌</span>
            <span><strong>Missing dependencies:</strong> Always include all values 
            from the component that the effect uses.</span>
          </li>
          <li className="flex gap-2">
            <span>❌</span>
            <span><strong>Infinite loops:</strong> Don't update state that's in 
            the dependency array without guards.</span>
          </li>
          <li className="flex gap-2">
            <span>❌</span>
            <span><strong>Forgotten cleanup:</strong> Always clean up subscriptions, 
            timers, and listeners!</span>
          </li>
          <li className="flex gap-2">
            <span>✅</span>
            <span><strong>Modern alternative:</strong> In Next.js, prefer Server 
            Components for data fetching - no useEffect needed!</span>
          </li>
        </ul>
      </section>

      {/* Navigation */}
      <div className="flex justify-between items-center pt-8 border-t">
        <a 
          href="/learn/state" 
          className="text-gray-600 hover:text-gray-900 transition-colors"
        >
          ← State & Events
        </a>
        <a 
          href="/learn/forms" 
          className="btn-primary"
        >
          Next: Forms & Validation →
        </a>
      </div>
    </div>
  );
}

