/* ===========================================
   LEARNING: Learning Hub Page
   ===========================================
   
   This page serves as the entry point for interactive
   React learning modules. It links to hands-on exercises
   for each core concept.
*/

import Link from 'next/link';
import { 
  Blocks, 
  ArrowRightLeft, 
  Sparkles, 
  RefreshCw, 
  FormInput,
  Database,
  Shield,
  Zap 
} from 'lucide-react';

const LEARNING_MODULES = [
  {
    day: 1,
    title: 'React Fundamentals',
    modules: [
      {
        slug: 'components',
        title: 'Components & Props',
        description: 'Building blocks of React UIs',
        icon: Blocks,
        concepts: ['JSX', 'Props', 'Composition'],
      },
      {
        slug: 'state',
        title: 'State & Events',
        description: 'Making things interactive',
        icon: Sparkles,
        concepts: ['useState', 'onClick', 'Controlled inputs'],
      },
      {
        slug: 'effects',
        title: 'Effects & Lifecycle',
        description: 'Side effects and data fetching',
        icon: RefreshCw,
        concepts: ['useEffect', 'Dependencies', 'Cleanup'],
      },
    ],
  },
  {
    day: 2,
    title: 'Data & Auth',
    modules: [
      {
        slug: 'forms',
        title: 'Forms & Validation',
        description: 'Handling user input',
        icon: FormInput,
        concepts: ['Controlled inputs', 'Validation', 'Submission'],
      },
      {
        slug: 'data',
        title: 'Data Fetching',
        description: 'Server Components & Prisma',
        icon: Database,
        concepts: ['async components', 'Prisma queries', 'Loading states'],
      },
      {
        slug: 'auth',
        title: 'Authentication',
        description: 'NextAuth.js integration',
        icon: Shield,
        concepts: ['OAuth', 'Sessions', 'Protected routes'],
      },
    ],
  },
  {
    day: 3,
    title: 'Advanced Patterns',
    modules: [
      {
        slug: 'server-actions',
        title: 'Server Actions',
        description: 'Mutations without API routes',
        icon: ArrowRightLeft,
        concepts: ['use server', 'revalidatePath', 'Optimistic UI'],
      },
      {
        slug: 'optimistic',
        title: 'Optimistic Updates',
        description: 'Instant UI feedback',
        icon: Zap,
        concepts: ['useOptimistic', 'Pending states', 'Rollback'],
      },
    ],
  },
];

export default function LearnPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-12">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-gray-900">
          Learn React & Next.js
        </h1>
        <p className="text-lg text-gray-600">
          Interactive exercises to master each concept. 
          Work through the modules in order or jump to what interests you.
        </p>
      </div>

      {/* Module Grid by Day */}
      {LEARNING_MODULES.map((day) => (
        <section key={day.day} className="space-y-6">
          <div className="flex items-center gap-3">
            <span className="bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm font-medium">
              Day {day.day}
            </span>
            <h2 className="text-2xl font-semibold text-gray-900">
              {day.title}
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {day.modules.map((module) => (
              <Link
                key={module.slug}
                href={`/learn/${module.slug}`}
                className="card p-6 hover:shadow-lg transition-all duration-200 group"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary-50 rounded-lg text-primary-600 group-hover:bg-primary-100 transition-colors">
                    <module.icon size={24} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">
                      {module.title}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">
                      {module.description}
                    </p>
                    <div className="flex flex-wrap gap-1 mt-3">
                      {module.concepts.map((concept) => (
                        <span
                          key={concept}
                          className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded"
                        >
                          {concept}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      ))}

      {/* Quick Tips */}
      <section className="card p-6 bg-primary-50 border-primary-200">
        <h3 className="font-semibold text-primary-900 mb-3">
          💡 Learning Tips
        </h3>
        <ul className="space-y-2 text-primary-800">
          <li>• Each module has interactive exercises - don't just read!</li>
          <li>• Complete the TODOs in the code stubs</li>
          <li>• Use React DevTools to inspect component state</li>
          <li>• Break things on purpose to understand error messages</li>
        </ul>
      </section>
    </div>
  );
}

