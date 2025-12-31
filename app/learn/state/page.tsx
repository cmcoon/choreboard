/* ===========================================
   LEARNING MODULE: State & Events
   ===========================================
   
   This module covers useState and event handling -
   the core of making React apps interactive.
*/

import { StateDemo } from './StateDemo';
import { CounterExercise } from './CounterExercise';

export default function StateLearnPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-12">
      {/* Header */}
      <div className="space-y-4">
        <h1 className="text-3xl font-bold text-gray-900">
          State & Events
        </h1>
        <p className="text-lg text-gray-600">
          State is data that changes over time. When state changes, 
          React automatically re-renders the component to reflect the new data.
        </p>
      </div>

      {/* Concept 1: What is State? */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold text-gray-900">
          1. What is State?
        </h2>
        
        <div className="card p-6 bg-gray-50">
          <p className="text-gray-700 mb-4">
            State is <strong>component memory</strong>. Unlike regular variables 
            that reset on every render, state persists and triggers re-renders when changed.
          </p>
          
          <div className="grid md:grid-cols-2 gap-4 mt-6">
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
              <h4 className="font-medium text-red-800 mb-2">❌ Regular Variable</h4>
              <pre className="text-sm text-red-700">
{`function Counter() {
  let count = 0; // Resets every render!
  
  function handleClick() {
    count++; // Won't cause re-render
  }
  
  return <button>{count}</button>;
}`}
              </pre>
            </div>
            
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <h4 className="font-medium text-green-800 mb-2">✅ State Variable</h4>
              <pre className="text-sm text-green-700">
{`function Counter() {
  const [count, setCount] = useState(0);
  
  function handleClick() {
    setCount(count + 1); // Triggers re-render!
  }
  
  return <button>{count}</button>;
}`}
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Demo */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold text-gray-900">
          2. useState in Action
        </h2>
        
        <StateDemo />
      </section>

      {/* Concept 2: Events */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold text-gray-900">
          3. Handling Events
        </h2>
        
        <div className="card p-6 bg-gray-50">
          <p className="text-gray-700 mb-4">
            React uses camelCase event handlers. Pass a function reference, 
            not a function call!
          </p>
          
          <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg text-sm overflow-x-auto">
{`// ✅ CORRECT: Pass function reference
<button onClick={handleClick}>Click</button>

// ❌ WRONG: This calls it immediately!
<button onClick={handleClick()}>Click</button>

// ✅ CORRECT: Inline arrow function for arguments
<button onClick={() => deleteItem(id)}>Delete</button>`}
          </pre>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="card p-5">
            <h4 className="font-medium text-gray-900 mb-2">Common Events</h4>
            <ul className="space-y-1 text-sm text-gray-700">
              <li><code className="bg-gray-100 px-1 rounded">onClick</code> - Click handler</li>
              <li><code className="bg-gray-100 px-1 rounded">onChange</code> - Input changes</li>
              <li><code className="bg-gray-100 px-1 rounded">onSubmit</code> - Form submission</li>
              <li><code className="bg-gray-100 px-1 rounded">onKeyDown</code> - Key press</li>
              <li><code className="bg-gray-100 px-1 rounded">onFocus/onBlur</code> - Focus events</li>
            </ul>
          </div>
          
          <div className="card p-5">
            <h4 className="font-medium text-gray-900 mb-2">Event Object</h4>
            <pre className="text-sm bg-gray-100 p-3 rounded">
{`function handleChange(e) {
  // e is the event object
  console.log(e.target.value);
  
  // Prevent default behavior
  e.preventDefault();
}`}
            </pre>
          </div>
        </div>
      </section>

      {/* Exercise */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold text-gray-900">
          4. Exercise: Build a Counter
        </h2>
        
        <p className="text-gray-600">
          Complete the counter below by filling in the TODO comments:
        </p>
        
        <CounterExercise />
      </section>

      {/* State Rules */}
      <section className="card p-6 bg-amber-50 border-amber-200 space-y-4">
        <h2 className="text-xl font-semibold text-amber-900">
          ⚡ State Update Rules
        </h2>
        
        <ul className="space-y-3 text-amber-800">
          <li className="flex gap-2">
            <span>1.</span>
            <span><strong>State updates are asynchronous.</strong> Don't expect 
            the new value immediately after calling setState.</span>
          </li>
          <li className="flex gap-2">
            <span>2.</span>
            <span><strong>Updates trigger re-renders.</strong> Be careful not to 
            update state in an infinite loop!</span>
          </li>
          <li className="flex gap-2">
            <span>3.</span>
            <span><strong>State is immutable.</strong> Never modify state directly. 
            Always use the setter function.</span>
          </li>
          <li className="flex gap-2">
            <span>4.</span>
            <span><strong>Use functional updates for previous state:</strong>
            <code className="bg-amber-100 px-1 rounded ml-1">setCount(prev =&gt; prev + 1)</code>
            </span>
          </li>
        </ul>
      </section>

      {/* Navigation */}
      <div className="flex justify-between items-center pt-8 border-t">
        <a 
          href="/learn/components" 
          className="text-gray-600 hover:text-gray-900 transition-colors"
        >
          ← Components & Props
        </a>
        <a 
          href="/learn/effects" 
          className="btn-primary"
        >
          Next: Effects & Lifecycle →
        </a>
      </div>
    </div>
  );
}

