/* ===========================================
   LEARNING: Root Layout
   ===========================================
   
   📚 CONCEPT: Layout Components
   
   This is the ROOT LAYOUT - it wraps every page in your app.
   Think of it as the "shell" or "frame" that contains all pages.
   
   Key Points:
   1. This file is REQUIRED in the app directory
   2. It must include <html> and <body> tags
   3. Children are the page content that changes between routes
   4. This is a SERVER COMPONENT by default (no 'use client')
   
   Common uses:
   - Global navigation
   - Providers (auth, theme, etc.)
   - Metadata (title, description)
   - Global styles
*/

import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Toaster } from 'sonner';

// ===========================================
// LEARNING: Font Loading
// ===========================================
// Next.js optimizes fonts automatically - no FOUT (flash of unstyled text)
// The font is loaded at build time and self-hosted
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-geist-sans',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
});

// ===========================================
// LEARNING: Metadata
// ===========================================
// This object defines SEO metadata for your pages
// It gets rendered as <title>, <meta> tags, etc.
export const metadata: Metadata = {
  title: 'ChoreBoard - Family Task Manager',
  description: 'Manage household chores and keep everyone accountable',
};

// ===========================================
// LEARNING: The Layout Component
// ===========================================
// - 'children' is a special prop that contains the current page
// - As you navigate, only 'children' changes - the layout persists
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
        {/* 
          LEARNING: Component Composition
          The Navbar is included here so it appears on EVERY page.
          Move it to individual pages if you want different navbars.
        */}
        <Navbar />
        
        {/* Main content area */}
        <main className="container mx-auto px-4 py-8">
          {children}
        </main>
        
        {/* 
          LEARNING: Toast Notifications
          This component from 'sonner' library enables toast notifications.
          Call toast.success('Message') anywhere in your app!
        */}
        <Toaster position="bottom-right" richColors />
      </body>
    </html>
  );
}

