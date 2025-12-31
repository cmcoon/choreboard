/* ===========================================
   LEARNING: Reusable Button Component
   ===========================================
   
   📚 CONCEPT: Component Composition & Reusability
   
   This is a generic button component that can be customized
   through props. It handles different variants, sizes, etc.
   
   Pattern: This is called a "Primitive Component" or "Design System Component"
*/

import { forwardRef, ButtonHTMLAttributes } from 'react';
import { clsx } from 'clsx';
import { Loader2 } from 'lucide-react';

// ===========================================
// LEARNING: TypeScript Interfaces
// ===========================================
// We extend HTML button attributes so our component
// accepts all standard button props (onClick, disabled, etc.)
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

// ===========================================
// LEARNING: forwardRef
// ===========================================
// forwardRef allows parent components to get a ref to the button element.
// This is useful for focus management and integrating with form libraries.
// 
// Don't worry too much about this for now - it's an advanced pattern!
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      isLoading = false,
      leftIcon,
      rightIcon,
      children,
      className,
      disabled,
      ...props // Spread remaining props to the button
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={clsx(
          // Base styles
          'inline-flex items-center justify-center font-medium rounded-lg',
          'transition-all duration-200',
          'focus:outline-none focus:ring-2 focus:ring-offset-2',
          'disabled:opacity-60 disabled:cursor-not-allowed',
          
          // Size variants
          {
            'text-sm px-3 py-1.5 gap-1.5': size === 'sm',
            'text-base px-4 py-2 gap-2': size === 'md',
            'text-lg px-6 py-3 gap-2': size === 'lg',
          },
          
          // Color variants
          {
            'bg-primary-500 hover:bg-primary-600 text-white focus:ring-primary-500':
              variant === 'primary',
            'bg-gray-100 hover:bg-gray-200 text-gray-800 focus:ring-gray-500':
              variant === 'secondary',
            'bg-transparent hover:bg-gray-100 text-gray-700 focus:ring-gray-500':
              variant === 'ghost',
            'bg-red-500 hover:bg-red-600 text-white focus:ring-red-500':
              variant === 'danger',
          },
          
          className // Allow custom classes to override
        )}
        {...props}
      >
        {/* Loading spinner replaces left icon */}
        {isLoading ? (
          <Loader2 size={size === 'sm' ? 14 : 18} className="animate-spin" />
        ) : (
          leftIcon
        )}
        
        {children}
        
        {rightIcon && !isLoading && rightIcon}
      </button>
    );
  }
);

// Required for React DevTools when using forwardRef
Button.displayName = 'Button';

// ===========================================
// LEARNING: How to Use This Component
// ===========================================
// 
// Basic:
// <Button>Click Me</Button>
// 
// With variants:
// <Button variant="secondary">Cancel</Button>
// <Button variant="danger">Delete</Button>
// 
// With loading:
// <Button isLoading>Saving...</Button>
// 
// With icons:
// <Button leftIcon={<Plus size={18} />}>Add Item</Button>
// 
// Different sizes:
// <Button size="sm">Small</Button>
// <Button size="lg">Large</Button>

