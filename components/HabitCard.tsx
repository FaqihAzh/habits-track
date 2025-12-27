
import React from 'react';
import { Habit } from '../types';
import { CATEGORY_COLORS } from '../constants';

interface HabitCardProps {
  habit: Habit;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (habit: Habit) => void;
  onExtend: (id: string) => void;
}

const HabitCard: React.FC<HabitCardProps> = ({ habit, onToggle, onDelete, onEdit, onExtend }) => {
  const today = new Date().toISOString().split('T')[0];
  const isCompletedToday = habit.completedDates.includes(today);
  const completionCount = habit.completedDates.length;
  const isGoalReached = completionCount >= habit.goal;

  return (
    <div className={`relative bg-white rounded-2xl p-5 shadow-sm border transition-all group animate-fade-in flex flex-col justify-between ${isGoalReached ? 'border-amber-200 ring-2 ring-amber-50' : 'border-slate-100 hover:shadow-md'}`}>
      {isGoalReached && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-400 text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full shadow-sm z-10 animate-bounce">
          Target Reached! 🎯
        </div>
      )}

      <div>
        <div className="flex justify-between items-start mb-4">
          <span className="text-3xl">{habit.icon}</span>
          <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <button 
              onClick={() => onEdit(habit)}
              className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
              title="Edit Habit"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
              </svg>
            </button>
            <button 
              onClick={() => onDelete(habit.id)}
              className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              title="Delete Habit"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        </div>
        
        <h3 className="font-semibold text-lg text-slate-800">{habit.name}</h3>
        <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium mt-1 ${CATEGORY_COLORS[habit.category]}`}>
          {habit.category}
        </span>
        <p className="text-sm text-slate-500 mt-2 line-clamp-2">{habit.description}</p>
      </div>

      <div className="mt-4 space-y-4">
        <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
          <div 
            className={`h-full transition-all duration-500 ${isGoalReached ? 'bg-amber-400' : 'bg-indigo-500'}`}
            style={{ width: `${Math.min(100, (completionCount / habit.goal) * 100)}%` }}
          />
        </div>

        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Progress</span>
            <span className="text-sm font-bold text-slate-700">{completionCount} / {habit.goal} days</span>
          </div>
          
          {isGoalReached ? (
            <button
              onClick={() => onExtend(habit.id)}
              className="px-4 py-2 bg-amber-500 text-white text-xs font-bold rounded-xl hover:bg-amber-600 shadow-sm shadow-amber-200 transition-all flex items-center gap-1.5"
            >
              Extend Goal 🚀
            </button>
          ) : (
            <button
              onClick={() => onToggle(habit.id)}
              className={`px-6 py-2 rounded-xl text-xs font-bold transition-all ${
                isCompletedToday 
                ? 'bg-emerald-500 text-white shadow-sm' 
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {isCompletedToday ? 'Done' : 'Check'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default HabitCard;
