/* ===========================================
   LEARNING MODULE: Components & Props
   ===========================================
   
   This interactive page teaches React component fundamentals
   with live examples you can modify.
*/

import { ComponentDemo } from './ComponentDemo';

export default function ComponentsLearnPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-12">
      {/* Header */}
      <div className="space-y-4">
        <h1 className="text-3xl font-bold text-gray-900">
          Components & Props
        </h1>
        <p className="text-lg text-gray-600">
          Components are the building blocks of React. They're reusable pieces
          of UI that can accept data through props.
        </p>
      </div>

      {/* Concept 1: What is a Component? */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold text-gray-900">
          1. What is a Component?
        </h2>
        
        <div className="card p-6 bg-gray-50">
          <p className="text-gray-700 mb-4">
            A React component is a <strong>function that returns JSX</strong>. 
            JSX looks like HTML but is actually JavaScript.
          </p>
          
          <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm">
{`// The simplest component
function Greeting() {
  return <h1>Hello, World!</h1>;
}

// Use it like an HTML tag
<Greeting />`}
          </pre>
        </div>

        <div className="card p-6 border-l-4 border-l-primary-500">
          <h4 className="font-medium text-gray-900 mb-2">Key Rules:</h4>
          <ul className="space-y-2 text-gray-700">
            <li>✅ Component names must start with UPPERCASE</li>
            <li>✅ Must return a single root element (or use Fragment)</li>
            <li>✅ Use className instead of class for CSS</li>
            <li>✅ JavaScript expressions go in curly braces: {'{expression}'}</li>
          </ul>
        </div>
      </section>

      {/* Concept 2: Props */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold text-gray-900">
          2. Passing Data with Props
        </h2>
        
        <div className="card p-6 bg-gray-50">
          <p className="text-gray-700 mb-4">
            Props are how you pass data from parent to child components.
            Think of them like function arguments.
          </p>
          
          <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm">
{`// Component that accepts props
function UserCard({ name, role, isActive }) {
  return (
    <div className="card">
      <h3>{name}</h3>
      <p>Role: {role}</p>
      {isActive && <span className="badge">Active</span>}
    </div>
  );
}

// Parent passes data as attributes
<UserCard 
  name="Colin" 
  role="Developer" 
  isActive={true} 
/>`}
          </pre>
        </div>

        <div className="card p-6 border-l-4 border-l-amber-500 bg-amber-50">
          <h4 className="font-medium text-amber-900 mb-2">⚠️ Props are Read-Only!</h4>
          <p className="text-amber-800">
            Never modify props inside a component. If you need to change data,
            use state (covered in the next module).
          </p>
        </div>
      </section>

      {/* Interactive Demo */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold text-gray-900">
          3. Try It Yourself
        </h2>
        
        <p className="text-gray-600">
          Here's a live demo. The component below receives different props
          and renders accordingly:
        </p>
        
        <ComponentDemo />
      </section>

      {/* Exercise */}
      <section className="card p-6 bg-primary-50 border-primary-200 space-y-4">
        <h2 className="text-xl font-semibold text-primary-900">
          📝 Exercise: Build a ChoreCard
        </h2>
        
        <p className="text-primary-800">
          Open <code className="bg-primary-100 px-2 py-1 rounded">components/ChoreCard.tsx</code> and:
        </p>
        
        <ol className="list-decimal list-inside space-y-2 text-primary-800">
          <li>Read through the existing code and comments</li>
          <li>Find the TODO for adding an "Edit" button</li>
          <li>Create a new Badge component for chore status</li>
          <li>Import and use it inside ChoreCard</li>
        </ol>
        
        <div className="pt-4">
          <p className="text-sm text-primary-700">
            When done, run <code className="bg-primary-100 px-2 py-1 rounded">npm run dev</code> and 
            check <code className="bg-primary-100 px-2 py-1 rounded">localhost:3000/dashboard</code>
          </p>
        </div>
      </section>

      {/* Common Patterns */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold text-gray-900">
          4. Common Patterns
        </h2>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="card p-5">
            <h4 className="font-medium text-gray-900 mb-3">Destructuring Props</h4>
            <pre className="bg-gray-100 p-3 rounded text-sm">
{`// Instead of
function Card(props) {
  return <h1>{props.title}</h1>
}

// Do this
function Card({ title }) {
  return <h1>{title}</h1>
}`}
            </pre>
          </div>

          <div className="card p-5">
            <h4 className="font-medium text-gray-900 mb-3">Default Props</h4>
            <pre className="bg-gray-100 p-3 rounded text-sm">
{`function Button({ 
  label = "Click me",
  size = "md" 
}) {
  return (
    <button className={size}>
      {label}
    </button>
  );
}`}
            </pre>
          </div>

          <div className="card p-5">
            <h4 className="font-medium text-gray-900 mb-3">Children Prop</h4>
            <pre className="bg-gray-100 p-3 rounded text-sm">
{`function Card({ children }) {
  return (
    <div className="card">
      {children}
    </div>
  );
}

// Usage
<Card>
  <h1>Any content here!</h1>
</Card>`}
            </pre>
          </div>

          <div className="card p-5">
            <h4 className="font-medium text-gray-900 mb-3">Conditional Rendering</h4>
            <pre className="bg-gray-100 p-3 rounded text-sm">
{`function Status({ isOnline }) {
  return (
    <span>
      {isOnline 
        ? "🟢 Online" 
        : "⚫ Offline"}
    </span>
  );
}`}
            </pre>
          </div>
        </div>
      </section>

      {/* Next Steps */}
      <div className="flex justify-between items-center pt-8 border-t">
        <a 
          href="/learn" 
          className="text-gray-600 hover:text-gray-900 transition-colors"
        >
          ← Back to modules
        </a>
        <a 
          href="/learn/state" 
          className="btn-primary"
        >
          Next: State & Events →
        </a>
      </div>
    </div>
  );
}

