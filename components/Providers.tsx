/* ===========================================
   LEARNING: Client Providers (Day 2)
   ===========================================
   
   📚 CONCEPT: Provider Components
   
   Many libraries require a "Provider" component to wrap your app.
   Since providers often use React Context (client-only), we create
   a separate client component to wrap them all.
   
   This keeps the root layout as a Server Component while
   still providing client-side context where needed.
*/

'use client';

import { SessionProvider } from 'next-auth/react';

interface ProvidersProps {
  children: React.ReactNode;
}

export function Providers({ children }: ProvidersProps) {
  return (
    // ===========================================
    // LEARNING: SessionProvider
    // ===========================================
    // Provides authentication context to the entire app.
    // Enables useSession() hook in any client component.
    <SessionProvider>
      {/* 
        Add more providers here as needed:
        
        <ThemeProvider>
          <QueryClientProvider client={queryClient}>
            {children}
          </QueryClientProvider>
        </ThemeProvider>
      */}
      {children}
    </SessionProvider>
  );
}

// ===========================================
// LEARNING: Usage in Root Layout
// ===========================================
// 
// // app/layout.tsx
// import { Providers } from '@/components/Providers';
// 
// export default function RootLayout({ children }) {
//   return (
//     <html>
//       <body>
//         <Providers>
//           {children}
//         </Providers>
//       </body>
//     </html>
//   );
// }

