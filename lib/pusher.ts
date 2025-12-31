/* ===========================================
   LEARNING: Pusher Setup (Day 3 - Optional)
   ===========================================
   
   📚 CONCEPT: Realtime Updates
   
   Pusher enables real-time communication between clients.
   When one user completes a chore, all connected users see it instantly!
   
   How it works:
   1. Server triggers an event on a channel
   2. All subscribed clients receive the event
   3. Clients update their UI
*/

import Pusher from 'pusher';

// ===========================================
// Server-side Pusher Client
// ===========================================
// Use this in Server Actions to broadcast events

let pusherInstance: Pusher | null = null;

export function getPusher(): Pusher | null {
  // Only initialize if credentials are configured
  if (
    !process.env.PUSHER_APP_ID ||
    !process.env.PUSHER_SECRET ||
    !process.env.NEXT_PUBLIC_PUSHER_KEY ||
    !process.env.PUSHER_CLUSTER
  ) {
    console.warn('Pusher not configured - realtime features disabled');
    return null;
  }

  if (!pusherInstance) {
    pusherInstance = new Pusher({
      appId: process.env.PUSHER_APP_ID,
      key: process.env.NEXT_PUBLIC_PUSHER_KEY,
      secret: process.env.PUSHER_SECRET,
      cluster: process.env.PUSHER_CLUSTER,
      useTLS: true,
    });
  }

  return pusherInstance;
}

// ===========================================
// Channel Names
// ===========================================
export const CHANNELS = {
  CHORES: 'chores',
  HOUSEHOLD: (id: string) => `household-${id}`,
} as const;

// ===========================================
// Event Names
// ===========================================
export const EVENTS = {
  CHORE_CREATED: 'chore-created',
  CHORE_UPDATED: 'chore-updated',
  CHORE_COMPLETED: 'chore-completed',
  CHORE_DELETED: 'chore-deleted',
} as const;

// ===========================================
// Helper to broadcast events
// ===========================================
export async function broadcastChoreEvent(
  event: keyof typeof EVENTS,
  data: { id: string; [key: string]: unknown }
) {
  const pusher = getPusher();
  
  if (!pusher) {
    return; // Gracefully skip if not configured
  }

  try {
    await pusher.trigger(CHANNELS.CHORES, EVENTS[event], data);
  } catch (error) {
    console.error('Failed to broadcast event:', error);
    // Don't throw - realtime is optional
  }
}

// ===========================================
// LEARNING: Usage in Server Actions
// ===========================================
// 
// // actions/chores.ts
// import { broadcastChoreEvent } from '@/lib/pusher';
// 
// export async function completeChore(id: string) {
//   await prisma.chore.update({...});
//   
//   // Broadcast to all connected clients
//   await broadcastChoreEvent('CHORE_COMPLETED', { id });
//   
//   revalidatePath('/dashboard');
// }

