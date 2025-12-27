
import React, { useState, useEffect, useMemo } from 'react';
import { Habit, HabitCategory, WeeklyData, AppView } from './types';
import { DEFAULT_HABITS, CATEGORIES, getLocalDateString } from './constants';
import HabitCard from './components/HabitCard';
import HabitForm from './components/HabitForm';
import SmartInsights from './components/SmartInsights';
import HabitTableView from './components/HabitTableView';
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const App: React.FC = () => {
  const [habits, setHabits] = useState<Habit[]>(() => {
    const saved = localStorage.getItem('habitpulse_data');
    return saved ? JSON.parse(saved) : DEFAULT_HABITS;
  });
  const [showForm, setShowForm] = useState(false);
  const [editingHabit, setEditingHabit] = useState<Habit | null>(null);
  const [activeView, setActiveView] = useState<AppView>('dashboard');
  const [filter, setFilter] = useState<HabitCategory | 'All'>('All');

  useEffect(() => {
    localStorage.setItem('habitpulse_data', JSON.stringify(habits));
  }, [habits]);

  const toggleHabit = (id: string, specificDate?: string) => {
    // Gunakan getLocalDateString untuk memastikan tanggal hari ini sama dengan di tabel
    const todayStr = getLocalDateString();
    const dateToToggle = specificDate || todayStr;
    
    setHabits(prev => prev.map(habit => {
      if (habit.id === id) {
        const isCompleted = habit.completedDates.includes(dateToToggle);
        let newDates = [...habit.completedDates];
        
        if (isCompleted) {
          newDates = newDates.filter(d => d !== dateToToggle);
        } else {
          newDates.push(dateToToggle);
        }

        // Kalkulasi ulang streak berdasarkan history terbaru
        // (Sederhananya kita cek apakah hari ini selesai)
        const completedToday = newDates.includes(todayStr);
        let newStreak = habit.streak;
        if (!isCompleted && dateToToggle === todayStr) {
          newStreak = habit.streak + 1;
        } else if (isCompleted && dateToToggle === todayStr) {
          newStreak = Math.max(0, habit.streak - 1);
        }

        return { ...habit, completedDates: newDates, streak: newStreak };
      }
      return habit;
    }));
  };

  const deleteHabit = (id: string) => {
    if (window.confirm('Are you sure you want to delete this habit? All progress will be lost.')) {
      setHabits(prev => prev.filter(h => h.id !== id));
    }
  };

  const saveHabit = (data: { name: string, category: HabitCategory, description: string, goal: number, icon: string }) => {
    if (editingHabit) {
      setHabits(prev => prev.map(h => h.id === editingHabit.id ? { ...h, ...data } : h));
      setEditingHabit(null);
    } else {
      const newHabit: Habit = {
        id: Date.now().toString(),
        ...data,
        completedDates: [],
        streak: 0,
        createdAt: new Date().toISOString()
      };
      setHabits(prev => [...prev, newHabit]);
    }
    setShowForm(false);
  };

  const extendGoal = (id: string) => {
    setHabits(prev => prev.map(h => {
      if (h.id === id) {
        const progression = [7, 14, 21, 30, 60, 90, 180, 365];
        let nextGoal = h.goal + 7;
        const currentIdx = progression.findIndex(p => p >= h.goal);
        if (currentIdx !== -1 && currentIdx < progression.length - 1) {
          nextGoal = progression[currentIdx + 1];
        } else if (currentIdx === progression.length - 1) {
          nextGoal = h.goal + 30;
        }
        return { ...h, goal: nextGoal };
      }
      return h;
    }));
  };

  const handleEdit = (habit: Habit) => {
    setEditingHabit(habit);
    setShowForm(true);
  };

  const filteredHabits = habits.filter(h => filter === 'All' || h.category === filter);

  const weeklyStats: WeeklyData[] = useMemo(() => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const today = new Date();
    return days.map((day, idx) => {
      const d = new Date();
      d.setDate(today.getDate() - (today.getDay() - idx));
      const dateStr = getLocalDateString(d);
      const completed = habits.filter(h => h.completedDates.includes(dateStr)).length;
      return { day, completed };
    });
  }, [habits]);

  const totalCompletion = habits.reduce((acc, h) => acc + h.completedDates.length, 0);

  return (
    <div className="min-h-screen pb-20 flex bg-slate-50">
      <aside className="w-20 md:w-64 bg-white border-r border-slate-200 hidden md:flex flex-col h-screen sticky top-0 shadow-sm z-50">
        <div className="p-6 border-b border-slate-100 flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-indigo-200">H</div>
          <h1 className="text-xl font-bold text-slate-800 tracking-tight hidden md:block">HabitPulse</h1>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          <button 
            onClick={() => setActiveView('dashboard')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium ${activeView === 'dashboard' ? 'bg-indigo-50 text-indigo-600 shadow-sm' : 'text-slate-500 hover:bg-slate-50'}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
            <span className="hidden md:block">Dashboard</span>
          </button>
          
          <button 
            onClick={() => setActiveView('list')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium ${activeView === 'list' ? 'bg-indigo-50 text-indigo-600 shadow-sm' : 'text-slate-500 hover:bg-slate-50'}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
            </svg>
            <span className="hidden md:block">Consistency Log</span>
          </button>
        </nav>

        <div className="p-4 border-t border-slate-100">
           <button 
            onClick={() => { setEditingHabit(null); setShowForm(true); }}
            className="w-full bg-slate-900 text-white px-4 py-3 rounded-xl font-semibold text-sm hover:bg-slate-800 transition-all flex items-center justify-center gap-2 shadow-lg"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
            </svg>
            <span className="hidden md:block">New Habit</span>
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-white/80 backdrop-blur-md sticky top-0 z-40 border-b border-slate-100 py-4 px-6 md:hidden">
          <div className="flex justify-between items-center">
             <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">H</div>
              <h1 className="text-lg font-bold text-slate-800 tracking-tight">HabitPulse</h1>
            </div>
            <div className="flex gap-2">
              <button onClick={() => setActiveView('dashboard')} className={`p-2 rounded-lg transition-colors ${activeView === 'dashboard' ? 'bg-indigo-50 text-indigo-600' : 'text-slate-400 hover:bg-slate-50'}`}>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
              </button>
              <button onClick={() => setActiveView('list')} className={`p-2 rounded-lg transition-colors ${activeView === 'list' ? 'bg-indigo-50 text-indigo-600' : 'text-slate-400 hover:bg-slate-50'}`}>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                </svg>
              </button>
              <button onClick={() => { setEditingHabit(null); setShowForm(true); }} className="p-2 rounded-lg bg-slate-900 text-white shadow-sm hover:bg-slate-800">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-6 py-8 w-full flex-1 min-w-0">
          {activeView === 'dashboard' ? (
            <div className="animate-fade-in">
              <div className="mb-8 flex justify-between items-end">
                <div>
                  <h2 className="text-3xl font-extrabold text-slate-900">Dashboard</h2>
                  <p className="text-slate-500 mt-1">Consistency is the key to mastery.</p>
                </div>
              </div>

              <div className="grid lg:grid-cols-3 gap-8 mb-8">
                <div className="lg:col-span-2">
                  <SmartInsights habits={habits} />
                </div>
                
                <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 flex flex-col justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Weekly Intensity</h3>
                    <div className="h-48 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={weeklyStats}>
                          <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
                          <Tooltip 
                            cursor={{fill: '#f1f5f9'}}
                            contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)'}}
                          />
                          <Bar dataKey="completed" radius={[6, 6, 6, 6]}>
                            {weeklyStats.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.completed > 0 ? '#6366f1' : '#e2e8f0'} />
                            ))}
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                  <div className="mt-6 flex justify-between items-end border-t border-slate-50 pt-4">
                    <div>
                      <p className="text-2xl font-bold text-slate-800">{totalCompletion}</p>
                      <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Milestones Met</p>
                    </div>
                    <div className="text-right">
                      <p className="text-emerald-600 font-bold text-sm">Building Momentum ✨</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mb-6 flex justify-between items-center">
                <h3 className="text-xl font-bold text-slate-800">Track Progress</h3>
                <div className="flex gap-2 overflow-x-auto pb-1 max-w-sm md:max-w-full no-scrollbar">
                  {['All', ...CATEGORIES].map(cat => (
                    <button
                      key={cat}
                      onClick={() => setFilter(cat as any)}
                      className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all whitespace-nowrap ${
                        filter === cat 
                        ? 'bg-indigo-600 text-white shadow-md shadow-indigo-100' 
                        : 'bg-white text-slate-500 border border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="habit-grid">
                {filteredHabits.length > 0 ? (
                  filteredHabits.map(habit => (
                    <HabitCard 
                      key={habit.id} 
                      habit={habit} 
                      onToggle={(id) => toggleHabit(id)} 
                      onDelete={deleteHabit} 
                      onEdit={handleEdit}
                      onExtend={extendGoal}
                    />
                  ))
                ) : (
                  <div className="col-span-full py-20 text-center bg-white rounded-3xl border border-dashed border-slate-300">
                    <span className="text-5xl mb-4 block">🌱</span>
                    <h3 className="text-xl font-bold text-slate-800">Your garden is empty</h3>
                    <p className="text-slate-500 mt-2">Plant a new habit today and watch it grow.</p>
                    <button 
                      onClick={() => { setEditingHabit(null); setShowForm(true); }}
                      className="mt-6 px-6 py-2.5 bg-indigo-600 text-white rounded-xl font-bold text-sm shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all"
                    >
                      Add Habit
                    </button>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="animate-fade-in">
              <div className="mb-8">
                <h2 className="text-3xl font-extrabold text-slate-900">Consistency Log</h2>
                <p className="text-slate-500 mt-1">Your journey mapped out day by day.</p>
              </div>
              <HabitTableView 
                habits={habits} 
                onToggle={toggleHabit} 
                onEdit={handleEdit} 
                onDelete={deleteHabit} 
                onExtend={extendGoal}
              />
            </div>
          )}
        </main>
      </div>

      {showForm && (
        <HabitForm 
          onSubmit={saveHabit} 
          onCancel={() => { setShowForm(false); setEditingHabit(null); }} 
          initialData={editingHabit}
        />
      )}
    </div>
  );
};

export default App;
