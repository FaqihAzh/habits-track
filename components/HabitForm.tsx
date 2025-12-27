
import React, { useState, useEffect } from 'react';
import { Habit, HabitCategory } from '../types';
import { CATEGORIES } from '../constants';

interface HabitFormProps {
  onSubmit: (habit: { name: string, category: HabitCategory, description: string, goal: number, icon: string }) => void;
  onCancel: () => void;
  initialData?: Habit | null;
}

const ICONS = ['🧘', '📚', '💧', '🏃', '🥦', '💻', '☀️', '😴', '🧠', '🎹', '🐕', '💰', '🔥', '✨', '🎯'];

const HabitForm: React.FC<HabitFormProps> = ({ onSubmit, onCancel, initialData }) => {
  const [name, setName] = useState('');
  const [category, setCategory] = useState<HabitCategory>('Health');
  const [description, setDescription] = useState('');
  const [goal, setGoal] = useState(7);
  const [icon, setIcon] = useState('🧘');

  useEffect(() => {
    if (initialData) {
      setName(initialData.name);
      setCategory(initialData.category);
      setDescription(initialData.description);
      setGoal(initialData.goal);
      setIcon(initialData.icon);
    }
  }, [initialData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return;
    onSubmit({ name, category, description, goal, icon });
  };

  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl w-full max-w-lg p-8 shadow-2xl animate-fade-in border border-white/20">
        <h2 className="text-2xl font-bold text-slate-800 mb-6">
          {initialData ? 'Edit Habit' : 'Create New Habit'}
        </h2>
        
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Habit Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
              placeholder="e.g. Daily Meditation"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as HabitCategory)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white outline-none"
              >
                {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Initial Goal (Days)</label>
              <input
                type="number"
                min="1"
                value={goal}
                onChange={(e) => setGoal(parseInt(e.target.value))}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Select Icon</label>
            <div className="flex flex-wrap gap-2 p-2 bg-slate-50 rounded-xl max-h-32 overflow-y-auto">
              {ICONS.map(i => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setIcon(i)}
                  className={`text-2xl p-2 rounded-lg transition-all ${icon === i ? 'bg-white shadow-sm scale-110' : 'hover:bg-white/50'}`}
                >
                  {i}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none h-24 resize-none"
              placeholder="Tell us more about this habit..."
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 py-3 rounded-xl font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-3 rounded-xl font-semibold text-white bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all"
            >
              {initialData ? 'Update Habit' : 'Create Habit'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default HabitForm;
