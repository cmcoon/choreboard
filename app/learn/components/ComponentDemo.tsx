/* ===========================================
   LEARNING: Interactive Component Demo
   ===========================================
   
   This client component provides a live, interactive
   demonstration of how props work.
*/

'use client';

import { useState } from 'react';

export function ComponentDemo() {
  // State to control the demo props
  const [name, setName] = useState('Colin');
  const [role, setRole] = useState('Developer');
  const [isActive, setIsActive] = useState(true);

  return (
    <div className="card p-6 space-y-6">
      {/* Controls */}
      <div className="grid md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            name prop
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="input"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            role prop
          </label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="input"
          >
            <option>Developer</option>
            <option>Designer</option>
            <option>Manager</option>
            <option>Student</option>
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            isActive prop
          </label>
          <button
            onClick={() => setIsActive(!isActive)}
            className={`w-full py-2 px-4 rounded-lg border-2 transition-colors ${
              isActive
                ? 'bg-primary-100 border-primary-500 text-primary-700'
                : 'bg-gray-100 border-gray-300 text-gray-700'
            }`}
          >
            {isActive ? 'true ✓' : 'false'}
          </button>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-200" />

      {/* The rendered component */}
      <div className="space-y-2">
        <p className="text-sm text-gray-500">Rendered output:</p>
        
        <div className="p-4 border-2 border-dashed border-gray-300 rounded-lg">
          <UserCard name={name} role={role} isActive={isActive} />
        </div>
      </div>

      {/* Code view */}
      <div className="space-y-2">
        <p className="text-sm text-gray-500">Props being passed:</p>
        
        <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg text-sm overflow-x-auto">
{`<UserCard 
  name="${name}"
  role="${role}"
  isActive={${isActive}}
/>`}
        </pre>
      </div>
    </div>
  );
}

// ===========================================
// LEARNING: Example Component
// ===========================================
// This is the component receiving props
interface UserCardProps {
  name: string;
  role: string;
  isActive: boolean;
}

function UserCard({ name, role, isActive }: UserCardProps) {
  return (
    <div className="flex items-center gap-4 p-4 bg-white rounded-lg border shadow-sm">
      {/* Avatar placeholder */}
      <div className="w-12 h-12 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-semibold text-lg">
        {name.charAt(0).toUpperCase()}
      </div>
      
      {/* Info */}
      <div className="flex-1">
        <h3 className="font-semibold text-gray-900">{name}</h3>
        <p className="text-sm text-gray-600">{role}</p>
      </div>
      
      {/* Status badge - conditional rendering! */}
      {isActive && (
        <span className="px-2 py-1 bg-green-100 text-green-700 text-sm rounded-full font-medium">
          Active
        </span>
      )}
    </div>
  );
}

