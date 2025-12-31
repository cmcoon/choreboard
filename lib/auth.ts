/* ===========================================
   LEARNING: NextAuth Configuration (Day 2)
   ===========================================
   
   📚 CONCEPT: Authentication Setup
   
   NextAuth.js handles:
   - OAuth providers (Google, GitHub, etc.)
   - Session management
   - Database integration
   - JWT or database sessions
   
   This file configures the authentication system.
*/

import { PrismaAdapter } from '@auth/prisma-adapter';
import { NextAuthOptions, getServerSession } from 'next-auth';
import GoogleProvider from 'next-auth/providers/google';
import { prisma } from './db';

// ===========================================
// LEARNING: Auth Configuration
// ===========================================
export const authOptions: NextAuthOptions = {
  // Connect NextAuth to our Prisma database
  adapter: PrismaAdapter(prisma),
  
  // Configure OAuth providers
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
    // TODO: Add more providers as needed
    // GitHubProvider({
    //   clientId: process.env.GITHUB_CLIENT_ID!,
    //   clientSecret: process.env.GITHUB_CLIENT_SECRET!,
    // }),
  ],
  
  // Session configuration
  session: {
    strategy: 'jwt', // Use JWT for sessions (faster, stateless)
  },
  
  // Custom pages (optional)
  pages: {
    signIn: '/auth/signin', // Custom sign-in page
    // error: '/auth/error',
    // signOut: '/auth/signout',
  },
  
  // Callbacks to customize behavior
  callbacks: {
    // Add user ID to the session
    async session({ session, token }) {
      if (token.sub && session.user) {
        session.user.id = token.sub;
      }
      return session;
    },
    
    // Add user ID to the JWT
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
      }
      return token;
    },
  },
};

// ===========================================
// LEARNING: Auth Helpers
// ===========================================

/**
 * Get the current session on the server.
 * Use this in Server Components and Server Actions.
 */
export async function getSession() {
  return await getServerSession(authOptions);
}

/**
 * Require authentication - throws redirect if not authenticated.
 * Use this at the top of protected Server Actions.
 */
export async function requireAuth() {
  const session = await getSession();
  
  if (!session?.user) {
    throw new Error('Unauthorized');
  }
  
  return session;
}

/**
 * Get the current user from the database.
 * Includes additional user data like points.
 */
export async function getCurrentUser() {
  const session = await getSession();
  
  if (!session?.user?.email) {
    return null;
  }
  
  return prisma.user.findUnique({
    where: { email: session.user.email },
  });
}

// ===========================================
// LEARNING: Type Extensions
// ===========================================
// Extend the NextAuth types to include our custom fields

declare module 'next-auth' {
  interface Session {
    user: {
      id: string;
      name?: string | null;
      email?: string | null;
      image?: string | null;
    };
  }
}

