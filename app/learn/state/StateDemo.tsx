/* ===========================================
   LEARNING: Interactive State Demo
   ===========================================
*/

'use client';

import { useState } from 'react';

export function StateDemo() {
  // Multiple pieces of state
  const [count, setCount] = useState(0);
  const [name, setName] = useState('');
  const [items, setItems] = useState<string[]>(['Apple', 'Banana']);
  
  // Derived state (calculated from existing state)
  const itemCount = items.length;
  const greeting = name ? `Hello, ${name}!` : 'Enter your name above';

  // Add item to list
  const addItem = () => {
    if (name.trim()) {
      // For arrays, create a new array with spread operator
      setItems([...items, name]);
      setName(''); // Clear input
    }
  };

  // Remove item from list
  const removeItem = (indexToRemove: number) => {
    setItems(items.filter((_, index) => index !== indexToRemove));
  };

  return (
    <div className="card p-6 space-y-8">
      {/* Counter Demo */}
      <div className="space-y-4">
        <h3 className="font-semibold text-gray-900">Counter Example</h3>
        
        <div className="flex items-center gap-4">
          <button
            onClick={() => setCount(count - 1)}
            className="btn-secondary px-4 py-2"
          >
            -
          </button>
          
          <span className="text-3xl font-bold text-gray-900 w-16 text-center">
            {count}
          </span>
          
          <button
            onClick={() => setCount(count + 1)}
            className="btn-primary px-4 py-2"
          >
            +
          </button>
          
          <button
            onClick={() => setCount(0)}
            className="text-gray-500 hover:text-gray-700 text-sm"
          >
            Reset
          </button>
        </div>
        
        <p className="text-sm text-gray-500">
          State value: <code className="bg-gray-100 px-2 py-1 rounded">count = {count}</code>
        </p>
      </div>

      <hr className="border-gray-200" />

      {/* Text Input Demo */}
      <div className="space-y-4">
        <h3 className="font-semibold text-gray-900">Text Input Example</h3>
        
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Type your name..."
          className="input max-w-sm"
        />
        
        <p className="text-lg">{greeting}</p>
        
        <p className="text-sm text-gray-500">
          State value: <code className="bg-gray-100 px-2 py-1 rounded">name = "{name}"</code>
        </p>
      </div>

      <hr className="border-gray-200" />

      {/* Array State Demo */}
      <div className="space-y-4">
        <h3 className="font-semibold text-gray-900">Array State Example</h3>
        
        <div className="flex gap-2">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addItem()}
            placeholder="Add an item..."
            className="input flex-1 max-w-sm"
          />
          <button onClick={addItem} className="btn-primary">
            Add
          </button>
        </div>
        
        <ul className="space-y-2">
          {items.map((item, index) => (
            <li 
              key={index} 
              className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
            >
              <span>{item}</span>
              <button
                onClick={() => removeItem(index)}
                className="text-red-500 hover:text-red-700 text-sm"
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
        
        <p className="text-sm text-gray-500">
          State value: <code className="bg-gray-100 px-2 py-1 rounded">
            items = [{items.map(i => `"${i}"`).join(', ')}]
          </code>
          <br />
          Derived: <code className="bg-gray-100 px-2 py-1 rounded">
            itemCount = {itemCount}
          </code>
        </p>
      </div>
    </div>
  );
}

