/* ===========================================
   LEARNING: NextAuth API Route (Day 2)
   ===========================================
   
   📚 CONCEPT: API Routes in App Router
   
   This file creates the authentication API endpoints:
   - /api/auth/signin
   - /api/auth/signout
   - /api/auth/callback/google
   - /api/auth/session
   - etc.
   
   The [...nextauth] is a "catch-all" route that handles
   all paths under /api/auth/
   
   Route Handler Pattern:
   - Named exports for HTTP methods (GET, POST, etc.)
   - NextAuth provides handlers for both GET and POST
*/

import NextAuth from 'next-auth';
import { authOptions } from '@/lib/auth';

// Create the NextAuth handler with our config
const handler = NextAuth(authOptions);

// Export for both GET and POST requests
// NextAuth uses both methods for different operations
export { handler as GET, handler as POST };

