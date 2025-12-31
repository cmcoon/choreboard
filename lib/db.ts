/* ===========================================
   LEARNING: Prisma Client Setup (Day 2)
   ===========================================
   
   📚 CONCEPT: Database Connection Management
   
   In development, hot reloading can create multiple Prisma instances.
   This pattern ensures we reuse the same instance.
   
   This is a common pattern you'll see in Next.js + Prisma projects.
*/

import { PrismaClient } from '@prisma/client';

// ===========================================
// LEARNING: Global Singleton Pattern
// ===========================================
// We store the Prisma client on the global object in development
// This prevents creating new connections on every hot reload

// Declare the global type
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

// Create client or reuse existing
export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    // Log queries in development for debugging
    log: process.env.NODE_ENV === 'development' 
      ? ['query', 'error', 'warn'] 
      : ['error'],
  });

// In development, save to global object
if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma;
}

// ===========================================
// LEARNING: How to Use
// ===========================================
// 
// import { prisma } from '@/lib/db';
// 
// // Query data
// const chores = await prisma.chore.findMany();
// 
// // Create data
// const chore = await prisma.chore.create({
//   data: { title: 'New chore', createdById: userId }
// });
// 
// // Update data
// await prisma.chore.update({
//   where: { id: choreId },
//   data: { isCompleted: true }
// });
// 
// // Delete data
// await prisma.chore.delete({
//   where: { id: choreId }
// });

