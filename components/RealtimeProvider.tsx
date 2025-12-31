/* ===========================================
   LEARNING: Realtime Provider (Day 3 - Optional)
   ===========================================
   
   📚 CONCEPT: Client-side Realtime Subscription
   
   This component listens for real-time events from Pusher
   and refreshes the page data when changes occur.
*/

'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Pusher from 'pusher-js';
import { toast } from 'sonner';

interface RealtimeProviderProps {
  children: React.ReactNode;
}

export function RealtimeProvider({ children }: RealtimeProviderProps) {
  const router = useRouter();

  useEffect(() => {
    // Skip if Pusher isn't configured
    const pusherKey = process.env.NEXT_PUBLIC_PUSHER_KEY;
    if (!pusherKey) {
      console.log('Pusher not configured - realtime disabled');
      return;
    }

    // ===========================================
    // LEARNING: Initialize Pusher Client
    // ===========================================
    const pusher = new Pusher(pusherKey, {
      cluster: process.env.NEXT_PUBLIC_PUSHER_CLUSTER || 'us2',
    });

    // Subscribe to the chores channel
    const channel = pusher.subscribe('chores');

    // ===========================================
    // LEARNING: Event Handlers
    // ===========================================
    
    channel.bind('chore-completed', (data: { id: string }) => {
      // Show notification
      toast.success('A chore was completed!');
      
      // Refresh server data
      router.refresh();
    });

    channel.bind('chore-created', (data: { title: string }) => {
      toast.info(`New chore: ${data.title}`);
      router.refresh();
    });

    channel.bind('chore-deleted', () => {
      toast.info('A chore was deleted');
      router.refresh();
    });

    // ===========================================
    // LEARNING: Cleanup Function
    // ===========================================
    // IMPORTANT: Always unsubscribe when component unmounts!
    return () => {
      channel.unbind_all();
      channel.unsubscribe();
      pusher.disconnect();
    };
  }, [router]);

  // This is a "wrapper" component - just renders children
  return <>{children}</>;
}

// ===========================================
// LEARNING: Usage
// ===========================================
// 
// Wrap your layout or page with this provider:
// 
// // app/dashboard/layout.tsx
// export default function DashboardLayout({ children }) {
//   return (
//     <RealtimeProvider>
//       {children}
//     </RealtimeProvider>
//   );
// }
// 
// Now any changes from other users will trigger a refresh!

// ===========================================
// LEARNING: Alternative - Server-Sent Events
// ===========================================
// 
// Pusher requires a third-party service. Alternatives:
// 
// 1. Server-Sent Events (SSE)
//    - Built into browsers
//    - One-way: server → client
//    - Simpler setup
// 
// 2. WebSockets
//    - Two-way communication
//    - More complex
//    - Need WebSocket server
// 
// 3. Polling
//    - Simplest to implement
//    - Not true realtime
//    - More server load
// 
// For learning, Pusher's free tier is great to start with!

