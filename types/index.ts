/* ===========================================
   LEARNING: TypeScript Types
   ===========================================
   
   📚 CONCEPT: Centralized Type Definitions
   
   Keep shared types in one place for:
   - Consistency across the app
   - Easy updates when data shape changes
   - Better IntelliSense/autocomplete
*/

// ===========================================
// Database Model Types
// ===========================================

export interface User {
  id: string;
  name: string | null;
  email: string | null;
  image: string | null;
  points: number;
  householdId: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface Chore {
  id: string;
  title: string;
  description: string | null;
  isCompleted: boolean;
  points: number;
  dueDate: Date | null;
  assigneeId: string | null;
  assignee?: User | null;
  createdById: string;
  createdBy?: User;
  householdId: string | null;
  createdAt: Date;
  updatedAt: Date;
  completedAt: Date | null;
}

export interface Household {
  id: string;
  name: string;
  inviteCode: string;
  members?: User[];
  chores?: Chore[];
  createdAt: Date;
  updatedAt: Date;
}

// ===========================================
// Form Input Types
// ===========================================

export interface CreateChoreInput {
  title: string;
  description?: string;
  assigneeId?: string;
  points?: number;
  dueDate?: Date;
}

export interface UpdateChoreInput {
  title?: string;
  description?: string;
  assigneeId?: string;
  points?: number;
  dueDate?: Date;
  isCompleted?: boolean;
}

// ===========================================
// Component Prop Types
// ===========================================

export type ChoreFilter = 'all' | 'pending' | 'completed';

export type SortOption = 'dueDate' | 'points' | 'createdAt' | 'title';

export interface PaginationParams {
  page: number;
  limit: number;
}

// ===========================================
// API Response Types
// ===========================================

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  error?: string;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}

// ===========================================
// LEARNING: Type vs Interface
// ===========================================
// 
// INTERFACE - Use for object shapes (extensible)
// interface User { name: string }
// interface Admin extends User { role: string }
// 
// TYPE - Use for unions, primitives, complex types
// type Status = 'pending' | 'completed' | 'cancelled'
// type ID = string | number
// type Handler = (e: Event) => void
// 
// Both work similarly for objects; interfaces are slightly preferred
// for their extensibility and clearer error messages.

