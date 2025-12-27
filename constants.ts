
import { HabitCategory } from './types';

export const CATEGORIES: HabitCategory[] = ['Health', 'Work', 'Personal', 'Fitness', 'Mindset'];

export const CATEGORY_COLORS: Record<HabitCategory, string> = {
  Health: 'bg-emerald-100 text-emerald-700',
  Work: 'bg-blue-100 text-blue-700',
  Personal: 'bg-purple-100 text-purple-700',
  Fitness: 'bg-orange-100 text-orange-700',
  Mindset: 'bg-amber-100 text-amber-700',
};

// Helper untuk mendapatkan string YYYY-MM-DD berdasarkan waktu lokal
export const getLocalDateString = (date: Date = new Date()): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export const DEFAULT_HABITS = [
  {
    id: '1',
    name: 'Morning Meditation',
    category: 'Mindset',
    description: '10 minutes of mindfulness',
    completedDates: [],
    streak: 0,
    goal: 7,
    createdAt: new Date().toISOString(),
    icon: '🧘'
  },
  {
    id: '2',
    name: 'Read 20 Pages',
    category: 'Personal',
    description: 'Daily reading habit',
    completedDates: [],
    streak: 0,
    goal: 5,
    createdAt: new Date().toISOString(),
    icon: '📚'
  }
];
