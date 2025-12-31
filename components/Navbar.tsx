/* ===========================================
   LEARNING: Navigation Component
   ===========================================
   
   📚 CONCEPT: Client vs Server Components
   
   This navbar is a CLIENT COMPONENT because:
   - It tracks "active" state for mobile menu
   - It handles click events (menu toggle)
   
   Rule of Thumb:
   - Need interactivity (clicks, state)? → 'use client'
   - Just displaying data? → Server Component (default)
*/

'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Home, LayoutDashboard, BookOpen } from 'lucide-react';
import { clsx } from 'clsx';

// ===========================================
// LEARNING: Navigation Links Data
// ===========================================
// Defining routes as data makes it easy to add/modify links
const NAV_LINKS = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/learn', label: 'Learn', icon: BookOpen },
];

export function Navbar() {
  // ===========================================
  // LEARNING: useState Hook
  // ===========================================
  // useState creates a piece of state and a setter function
  // [currentValue, setterFunction] = useState(initialValue)
  const [isOpen, setIsOpen] = useState(false);
  
  // ===========================================
  // LEARNING: usePathname Hook
  // ===========================================
  // This Next.js hook tells us the current URL path
  // We use it to highlight the active nav link
  const pathname = usePathname();

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl">🏠</span>
            <span className="font-bold text-xl text-gray-900">ChoreBoard</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.href}
                href={link.href}
                icon={link.icon}
                isActive={pathname === link.href}
              >
                {link.label}
              </NavLink>
            ))}
            
            {/* 
              TODO (Day 2): Add auth button here
              - Show "Sign In" if not authenticated
              - Show user avatar + "Sign Out" if authenticated
              
              You'll use the useSession() hook from next-auth
            */}
            <button className="btn-primary">Sign In</button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {/* 
              LEARNING: Conditional Rendering
              Show X icon if menu is open, Menu icon if closed
            */}
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {/* 
          LEARNING: Conditional Rendering with &&
          This div only renders if isOpen is true
        */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col gap-2">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.href}
                  href={link.href}
                  icon={link.icon}
                  isActive={pathname === link.href}
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </NavLink>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

// ===========================================
// LEARNING: Typed Props with TypeScript
// ===========================================
// Define the shape of props this component accepts
interface NavLinkProps {
  href: string;
  icon: React.ElementType; // A component type (like Home, Menu)
  isActive: boolean;
  children: React.ReactNode; // Text or elements inside
  onClick?: () => void; // Optional callback
}

function NavLink({ href, icon: Icon, isActive, children, onClick }: NavLinkProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={clsx(
        // ===========================================
        // LEARNING: clsx for Conditional Classes
        // ===========================================
        // clsx() combines class names and handles conditionals
        // Much cleaner than string concatenation!
        'flex items-center gap-2 px-3 py-2 rounded-lg transition-colors',
        {
          'bg-primary-50 text-primary-700': isActive,
          'text-gray-600 hover:bg-gray-100': !isActive,
        }
      )}
    >
      <Icon size={18} />
      {children}
    </Link>
  );
}

