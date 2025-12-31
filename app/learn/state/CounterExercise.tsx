/* ===========================================
   LEARNING EXERCISE: Build a Counter
   ===========================================
   
   Complete this component by following the TODOs!
*/

'use client';

import { useState } from 'react';

export function CounterExercise() {
  // ===========================================
  // TODO 1: Create state for the counter
  // ===========================================
  // Hint: const [count, setCount] = useState(0);
  const [count, setCount] = useState(0);
  
  // ===========================================
  // TODO 2: Create state for the step size
  // ===========================================
  // This controls how much to increment/decrement by
  // Hint: const [step, setStep] = useState(1);
  const [step, setStep] = useState(1);

  // ===========================================
  // TODO 3: Implement increment function
  // ===========================================
  const increment = () => {
    // Hint: setCount(count + step)
    setCount(count + step);
  };

  // ===========================================
  // TODO 4: Implement decrement function
  // ===========================================
  const decrement = () => {
    // Your code here
    setCount(count - step);
  };

  // ===========================================
  // TODO 5: Implement reset function
  // ===========================================
  const reset = () => {
    // Reset both count and step to initial values
    setCount(0);
    setStep(1);
  };

  return (
    <div className="card p-6 space-y-6 bg-gradient-to-br from-primary-50 to-white">
      {/* Counter Display */}
      <div className="text-center">
        <p className="text-sm text-gray-500 mb-2">Current Count</p>
        <p className="text-6xl font-bold text-primary-600">{count}</p>
      </div>

      {/* Control Buttons */}
      <div className="flex justify-center gap-4">
        <button
          onClick={decrement}
          className="w-14 h-14 rounded-full bg-gray-200 hover:bg-gray-300 
                     text-2xl font-bold transition-colors"
        >
          -
        </button>
        
        <button
          onClick={increment}
          className="w-14 h-14 rounded-full bg-primary-500 hover:bg-primary-600 
                     text-white text-2xl font-bold transition-colors"
        >
          +
        </button>
      </div>

      {/* Step Size Control */}
      <div className="text-center space-y-2">
        <label className="text-sm text-gray-600">
          Step Size: <strong>{step}</strong>
        </label>
        {/* 
          TODO 6: Add onChange handler to update step state
          Hint: onChange={(e) => setStep(Number(e.target.value))}
        */}
        <input
          type="range"
          min={1}
          max={10}
          value={step}
          onChange={(e) => setStep(Number(e.target.value))}
          className="w-full max-w-xs accent-primary-500"
        />
      </div>

      {/* Reset Button */}
      <div className="text-center">
        <button
          onClick={reset}
          className="text-sm text-gray-500 hover:text-gray-700 underline"
        >
          Reset to 0
        </button>
      </div>

      {/* Bonus Challenge */}
      <div className="border-t border-primary-100 pt-4 mt-4">
        <p className="text-sm text-primary-700">
          <strong>Bonus Challenge:</strong> Add a "double" button that doubles 
          the current count. What happens with negative numbers?
        </p>
      </div>
    </div>
  );
}

