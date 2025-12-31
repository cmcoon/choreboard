/* ===========================================
   LEARNING: Custom Sign In Page (Day 2)
   ===========================================
   
   📚 CONCEPT: Custom Auth Pages
   
   NextAuth provides default pages, but you can customize them.
   This page is specified in auth.ts as pages.signIn
*/

'use client';

import { signIn } from 'next-auth/react';
import { useState } from 'react';
import { Chrome, Github, Mail, Loader2 } from 'lucide-react';

export default function SignInPage() {
  const [isLoading, setIsLoading] = useState<string | null>(null);

  const handleSignIn = async (provider: string) => {
    setIsLoading(provider);
    await signIn(provider, { callbackUrl: '/dashboard' });
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center">
      <div className="w-full max-w-md space-y-8">
        {/* Header */}
        <div className="text-center space-y-2">
          <span className="text-5xl">🏠</span>
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome to ChoreBoard
          </h1>
          <p className="text-gray-600">
            Sign in to manage your household chores
          </p>
        </div>

        {/* Sign In Options */}
        <div className="card p-8 space-y-4">
          {/* Google Sign In */}
          <button
            onClick={() => handleSignIn('google')}
            disabled={isLoading !== null}
            className="w-full flex items-center justify-center gap-3 px-4 py-3 
                       border border-gray-300 rounded-lg hover:bg-gray-50 
                       transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isLoading === 'google' ? (
              <Loader2 size={20} className="animate-spin" />
            ) : (
              <Chrome size={20} className="text-red-500" />
            )}
            <span className="font-medium text-gray-700">
              Continue with Google
            </span>
          </button>

          {/* GitHub Sign In (optional) */}
          <button
            onClick={() => handleSignIn('github')}
            disabled={isLoading !== null}
            className="w-full flex items-center justify-center gap-3 px-4 py-3 
                       border border-gray-300 rounded-lg hover:bg-gray-50 
                       transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isLoading === 'github' ? (
              <Loader2 size={20} className="animate-spin" />
            ) : (
              <Github size={20} />
            )}
            <span className="font-medium text-gray-700">
              Continue with GitHub
            </span>
          </button>

          {/* Divider */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">
                or continue with email
              </span>
            </div>
          </div>

          {/* Email Sign In (for development) */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const email = new FormData(e.currentTarget).get('email') as string;
              signIn('email', { email, callbackUrl: '/dashboard' });
            }}
            className="space-y-3"
          >
            <input
              name="email"
              type="email"
              placeholder="name@example.com"
              className="input"
              required
            />
            <button
              type="submit"
              disabled={isLoading !== null}
              className="w-full btn-primary flex items-center justify-center gap-2"
            >
              <Mail size={18} />
              Sign in with Email
            </button>
          </form>
        </div>

        {/* Terms */}
        <p className="text-center text-sm text-gray-500">
          By signing in, you agree to our{' '}
          <a href="#" className="text-primary-600 hover:underline">
            Terms of Service
          </a>{' '}
          and{' '}
          <a href="#" className="text-primary-600 hover:underline">
            Privacy Policy
          </a>
        </p>

        {/* Demo Note */}
        <div className="card p-4 bg-amber-50 border-amber-200">
          <p className="text-sm text-amber-800">
            <strong>📚 Learning Note:</strong> To enable Google sign-in, you'll 
            need to set up OAuth credentials in the{' '}
            <a
              href="https://console.cloud.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              Google Cloud Console
            </a>{' '}
            and add them to your <code>.env</code> file.
          </p>
        </div>
      </div>
    </div>
  );
}

