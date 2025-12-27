
export type HabitCategory = 'Health' | 'Work' | 'Personal' | 'Fitness' | 'Mindset';
export type AppView = 'dashboard' | 'list';

export interface Habit {
  id: string;
  name: string;
  category: HabitCategory;
  description: string;
  completedDates: string[]; // ISO Strings (YYYY-MM-DD)
  streak: number;
  goal: number; // target days per week
  createdAt: string;
  icon: string;
}

export interface InsightData {
  summary: string;
  suggestions: string[];
  motivationalQuote: string;
}

export interface WeeklyData {
  day: string;
  completed: number;
}
