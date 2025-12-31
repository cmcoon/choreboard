/* ===========================================
   LEARNING: Server Actions (Day 2)
   ===========================================
   
   📚 CONCEPT: Server Actions
   
   Server Actions are async functions that run on the server.
   They can be called directly from Client Components!
   
   Benefits:
   - No need to create API routes
   - Type-safe function calls
   - Automatic form handling
   - Works with React's form state
   
   The 'use server' directive marks these as server-only code.
*/

'use server';

import { revalidatePath } from 'next/cache';
import { prisma } from '@/lib/db';
import { requireAuth } from '@/lib/auth';

// ===========================================
// Type Definitions
// ===========================================
interface CreateChoreInput {
  title: string;
  description?: string;
  assigneeId?: string;
  points?: number;
  dueDate?: Date;
}

interface UpdateChoreInput {
  title?: string;
  description?: string;
  assigneeId?: string;
  points?: number;
  dueDate?: Date;
  isCompleted?: boolean;
}

// ===========================================
// LEARNING: Create Action
// ===========================================
export async function createChore(input: CreateChoreInput) {
  // 1. Authenticate - throws error if not logged in
  const session = await requireAuth();
  
  // 2. Validate input
  if (!input.title || input.title.trim().length === 0) {
    throw new Error('Title is required');
  }
  
  if (input.title.length > 100) {
    throw new Error('Title must be less than 100 characters');
  }

  // 3. Create in database
  const chore = await prisma.chore.create({
    data: {
      title: input.title.trim(),
      description: input.description?.trim(),
      points: input.points ?? 10,
      dueDate: input.dueDate,
      createdById: session.user.id,
      assigneeId: input.assigneeId ?? session.user.id,
    },
  });

  // 4. Revalidate the page to show new data
  // This tells Next.js to re-fetch data for this path
  revalidatePath('/dashboard');

  return chore;
}

// ===========================================
// LEARNING: Update Action
// ===========================================
export async function updateChore(id: string, input: UpdateChoreInput) {
  const session = await requireAuth();

  // Verify the chore exists and belongs to user's household
  const existing = await prisma.chore.findUnique({
    where: { id },
  });

  if (!existing) {
    throw new Error('Chore not found');
  }

  // Update in database
  const chore = await prisma.chore.update({
    where: { id },
    data: {
      ...input,
      title: input.title?.trim(),
      description: input.description?.trim(),
    },
  });

  revalidatePath('/dashboard');

  return chore;
}

// ===========================================
// LEARNING: Toggle Completion
// ===========================================
export async function toggleChore(id: string) {
  const session = await requireAuth();

  // Get current state
  const existing = await prisma.chore.findUnique({
    where: { id },
  });

  if (!existing) {
    throw new Error('Chore not found');
  }

  const isNowComplete = !existing.isCompleted;

  // Update chore and potentially award points
  const [chore] = await prisma.$transaction([
    // Toggle completion
    prisma.chore.update({
      where: { id },
      data: {
        isCompleted: isNowComplete,
        completedAt: isNowComplete ? new Date() : null,
      },
    }),
    // Award/remove points if assigned to current user
    ...(existing.assigneeId === session.user.id
      ? [
          prisma.user.update({
            where: { id: session.user.id },
            data: {
              points: {
                increment: isNowComplete ? existing.points : -existing.points,
              },
            },
          }),
        ]
      : []),
  ]);

  revalidatePath('/dashboard');

  return chore;
}

// ===========================================
// LEARNING: Delete Action
// ===========================================
export async function deleteChore(id: string) {
  const session = await requireAuth();

  // Verify ownership before delete
  const existing = await prisma.chore.findUnique({
    where: { id },
  });

  if (!existing) {
    throw new Error('Chore not found');
  }

  // Only creator can delete
  if (existing.createdById !== session.user.id) {
    throw new Error('Not authorized to delete this chore');
  }

  await prisma.chore.delete({
    where: { id },
  });

  revalidatePath('/dashboard');

  return { success: true };
}

// ===========================================
// LEARNING: Batch Operations
// ===========================================
export async function completeMultipleChores(ids: string[]) {
  const session = await requireAuth();

  await prisma.chore.updateMany({
    where: {
      id: { in: ids },
      isCompleted: false,
    },
    data: {
      isCompleted: true,
      completedAt: new Date(),
    },
  });

  revalidatePath('/dashboard');

  return { success: true };
}

// ===========================================
// LEARNING: How to Call Server Actions
// ===========================================
// 
// From a Client Component:
// 
// 'use client';
// import { createChore } from '@/actions/chores';
// 
// function MyForm() {
//   const handleSubmit = async (formData) => {
//     await createChore({
//       title: formData.get('title'),
//       description: formData.get('description'),
//     });
//   };
//   
//   return <form action={handleSubmit}>...</form>;
// }
// 
// Or programmatically:
// 
// const handleClick = async () => {
//   await toggleChore(choreId);
// };

