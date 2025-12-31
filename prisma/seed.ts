/* ===========================================
   LEARNING: Database Seeding (Day 2)
   ===========================================
   
   This script populates your database with sample data.
   Run it with: npm run db:seed
   
   Useful for:
   - Development testing
   - Demo environments
   - Resetting to known state
*/

import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create a test user
  const user = await prisma.user.upsert({
    where: { email: 'demo@example.com' },
    update: {},
    create: {
      email: 'demo@example.com',
      name: 'Demo User',
      points: 150,
    },
  });

  console.log(`Created user: ${user.name}`);

  // Create sample chores
  const chores = [
    {
      title: 'Wash the dishes',
      description: 'Clean all dishes, pots, and pans in the sink',
      points: 10,
      isCompleted: false,
      dueDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000), // Tomorrow
    },
    {
      title: 'Take out the trash',
      description: 'Empty all trash cans and take to curb',
      points: 5,
      isCompleted: true,
      dueDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // Yesterday
      completedAt: new Date(),
    },
    {
      title: 'Vacuum living room',
      description: 'Vacuum carpet, including under the couch',
      points: 15,
      isCompleted: false,
      dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days
    },
    {
      title: 'Water indoor plants',
      description: 'Water all houseplants, check for dead leaves',
      points: 5,
      isCompleted: false,
      dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days
    },
    {
      title: 'Clean bathroom',
      description: 'Scrub toilet, sink, and shower. Mop floor.',
      points: 25,
      isCompleted: false,
      dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // 5 days
    },
    {
      title: 'Organize pantry',
      description: 'Sort items, check expiration dates, make shopping list',
      points: 20,
      isCompleted: true,
      dueDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
      completedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    },
  ];

  for (const choreData of chores) {
    const chore = await prisma.chore.create({
      data: {
        ...choreData,
        createdById: user.id,
        assigneeId: user.id,
      },
    });
    console.log(`Created chore: ${chore.title}`);
  }

  console.log('✅ Seeding complete!');
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

