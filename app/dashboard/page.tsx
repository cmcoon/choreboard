/* ===========================================
   LEARNING: Dashboard Page
   ===========================================
   
   📚 CONCEPT: Nested Routes
   
   This file is at app/dashboard/page.tsx
   So it renders at the URL: /dashboard
   
   DAY 1 VERSION: Uses hardcoded mock data
   DAY 2 VERSION: Will fetch from database
   
   This is a SERVER COMPONENT that:
   1. Fetches data (or uses mock data)
   2. Passes data down to child components
*/

import { ChoreList } from '@/components/ChoreList';
import { AddChoreForm } from '@/components/AddChoreForm';
import { StatsCard } from '@/components/StatsCard';

// ===========================================
// LEARNING: Mock Data (Replace in Day 2)
// ===========================================
// This simulates what we'll get from the database later
const MOCK_CHORES = [
  {
    id: '1',
    title: 'Wash the dishes',
    description: 'Clean all dishes in the sink',
    isCompleted: false,
    assignee: 'Colin',
    dueDate: new Date('2024-12-10'),
    points: 10,
  },
  {
    id: '2',
    title: 'Take out trash',
    description: 'Empty all trash cans and take to curb',
    isCompleted: true,
    assignee: 'Alex',
    dueDate: new Date('2024-12-08'),
    points: 5,
  },
  {
    id: '3',
    title: 'Vacuum living room',
    description: 'Vacuum carpet and under furniture',
    isCompleted: false,
    assignee: 'Colin',
    dueDate: new Date('2024-12-12'),
    points: 15,
  },
  {
    id: '4',
    title: 'Water plants',
    description: 'Water all indoor plants',
    isCompleted: false,
    assignee: 'Sam',
    dueDate: new Date('2024-12-09'),
    points: 5,
  },
];

// ===========================================
// LEARNING: Server Component with Data
// ===========================================
export default async function DashboardPage() {
  // DAY 2: Replace with real database fetch
  // const chores = await prisma.chore.findMany({
  //   orderBy: { createdAt: 'desc' }
  // });
  
  const chores = MOCK_CHORES;
  
  // Calculate stats from the data
  const totalChores = chores.length;
  const completedChores = chores.filter(c => c.isCompleted).length;
  const totalPoints = chores
    .filter(c => c.isCompleted)
    .reduce((sum, c) => sum + c.points, 0);

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">
            Manage your household chores
          </p>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatsCard
          title="Total Chores"
          value={totalChores}
          subtitle="Active tasks"
        />
        <StatsCard
          title="Completed"
          value={completedChores}
          subtitle={`${Math.round((completedChores / totalChores) * 100)}% done`}
          variant="success"
        />
        <StatsCard
          title="Points Earned"
          value={totalPoints}
          subtitle="Keep it up!"
          variant="accent"
        />
      </div>

      {/* Main Content */}
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Chore List - takes up 2 columns */}
        <div className="lg:col-span-2">
          <ChoreList chores={chores} />
        </div>

        {/* Sidebar - Add Chore Form */}
        <div className="space-y-6">
          <AddChoreForm />
          
          {/* 
            LEARNING: Exercise!
            
            TODO: Add a "Quick Filters" component here
            - Buttons: All | Pending | Completed
            - When clicked, filter the chores list
            
            Hint: This needs to be a Client Component with useState!
          */}
        </div>
      </div>
    </div>
  );
}

