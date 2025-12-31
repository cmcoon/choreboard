/* ===========================================
   LEARNING: Auth Button Component (Day 2)
   ===========================================
   
   📚 CONCEPT: Client-Side Auth State
   
   This component uses next-auth/react hooks to show
   the current authentication state and provide sign in/out.
*/

'use client';

import { useSession, signIn, signOut } from 'next-auth/react';
import Image from 'next/image';
import { LogIn, LogOut, Loader2, User } from 'lucide-react';

export function AuthButton() {
  // ===========================================
  // LEARNING: useSession Hook
  // ===========================================
  // Returns { data: session, status: 'loading' | 'authenticated' | 'unauthenticated' }
  const { data: session, status } = useSession();

  // Loading state
  if (status === 'loading') {
    return (
      <div className="flex items-center gap-2 text-gray-400">
        <Loader2 size={18} className="animate-spin" />
        <span className="text-sm">Loading...</span>
      </div>
    );
  }

  // Authenticated - show user info
  if (session?.user) {
    return (
      <div className="flex items-center gap-3">
        {/* User Avatar */}
        <div className="flex items-center gap-2">
          {session.user.image ? (
            <Image
              src={session.user.image}
              alt={session.user.name || 'User'}
              width={32}
              height={32}
              className="rounded-full"
            />
          ) : (
            <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center">
              <User size={16} className="text-primary-600" />
            </div>
          )}
          
          <span className="text-sm font-medium text-gray-700 hidden md:block">
            {session.user.name?.split(' ')[0]}
          </span>
        </div>

        {/* Sign Out Button */}
        <button
          onClick={() => signOut({ callbackUrl: '/' })}
          className="flex items-center gap-1 px-3 py-1.5 text-sm text-gray-600 
                     hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <LogOut size={16} />
          <span className="hidden md:inline">Sign out</span>
        </button>
      </div>
    );
  }

  // Not authenticated - show sign in button
  return (
    <button
      onClick={() => signIn()}
      className="btn-primary flex items-center gap-2"
    >
      <LogIn size={18} />
      Sign In
    </button>
  );
}

// ===========================================
// LEARNING: Session Provider
// ===========================================
// To use useSession, wrap your app in SessionProvider.
// Add this to your root layout:
// 
// import { SessionProvider } from 'next-auth/react';
// 
// export default function Layout({ children }) {
//   return (
//     <SessionProvider>
//       {children}
//     </SessionProvider>
//   );
// }

