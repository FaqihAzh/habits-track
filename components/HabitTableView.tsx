
import React, { useState } from 'react';
import { Habit } from '../types';
import { CATEGORY_COLORS, getLocalDateString } from '../constants';

interface HabitTableViewProps {
  habits: Habit[];
  onToggle: (id: string, date: string) => void;
  onEdit: (habit: Habit) => void;
  onDelete: (id: string) => void;
  onExtend: (id: string) => void;
}

const HabitTableView: React.FC<HabitTableViewProps> = ({ habits, onToggle, onEdit, onDelete, onExtend }) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const monthName = currentDate.toLocaleString('default', { month: 'long' });
  
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysArray = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  const navigateMonth = (direction: number) => {
    setCurrentDate(new Date(year, month + direction, 1));
  };

  const isToday = (day: number) => {
    const today = new Date();
    return today.getDate() === day && today.getMonth() === month && today.getFullYear() === year;
  };

  const getFormatDate = (day: number) => {
    const d = new Date(year, month, day);
    return getLocalDateString(d);
  };

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden animate-fade-in">
      <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Monthly Log</h2>
          <p className="text-sm text-slate-500">Deep dive into your historical data</p>
        </div>
        
        <div className="flex items-center gap-4 bg-slate-50 p-1.5 rounded-xl border border-slate-200">
          <button 
            onClick={() => navigateMonth(-1)}
            className="p-2 hover:bg-white hover:shadow-sm rounded-lg transition-all"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <span className="text-sm font-bold text-slate-700 min-w-[120px] text-center">
            {monthName} {year}
          </span>
          <button 
            onClick={() => navigateMonth(1)}
            className="p-2 hover:bg-white hover:shadow-sm rounded-lg transition-all"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead className="bg-slate-50/50">
            <tr>
              <th className="sticky left-0 z-20 bg-slate-50/90 backdrop-blur-sm p-4 text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100 min-w-[240px]">
                Habit Details
              </th>
              {daysArray.map(day => (
                <th 
                  key={day} 
                  className={`p-2 text-center text-xs font-bold border-b border-slate-100 min-w-[40px] ${isToday(day) ? 'text-indigo-600 bg-indigo-50/50 font-black' : 'text-slate-400 font-medium'}`}
                >
                  {day}
                </th>
              ))}
              <th className="p-4 text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100 min-w-[100px] text-center">
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            {habits.map((habit) => {
              const isGoalReached = habit.completedDates.length >= habit.goal;
              return (
                <tr key={habit.id} className="hover:bg-slate-50/30 transition-colors group">
                  <td className="sticky left-0 z-10 bg-white/90 backdrop-blur-sm p-4 border-b border-slate-100">
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{habit.icon}</span>
                      <div className="min-w-0">
                        <div className="font-semibold text-slate-800 text-sm truncate">{habit.name}</div>
                        <div className="flex gap-2 items-center">
                          <div className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full inline-block ${CATEGORY_COLORS[habit.category]}`}>
                            {habit.category}
                          </div>
                          <div className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full inline-block ${isGoalReached ? 'bg-amber-100 text-amber-600' : 'bg-slate-100 text-slate-500'}`}>
                            Goal: {habit.goal}d
                          </div>
                        </div>
                      </div>
                    </div>
                  </td>
                  {daysArray.map(day => {
                    const dateStr = getFormatDate(day);
                    const isCompleted = habit.completedDates.includes(dateStr);
                    return (
                      <td 
                        key={day} 
                        className={`p-1 border-b border-slate-100 text-center ${isToday(day) ? 'bg-indigo-50/20' : ''}`}
                      >
                        <button
                          onClick={() => onToggle(habit.id, dateStr)}
                          className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all ${
                            isCompleted 
                            ? 'bg-emerald-500 text-white shadow-sm' 
                            : 'bg-slate-100 text-slate-300 hover:bg-slate-200'
                          }`}
                        >
                          {isCompleted ? (
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          ) : null}
                        </button>
                      </td>
                    );
                  })}
                  <td className="p-2 border-b border-slate-100 text-center">
                    <div className="flex justify-center gap-1">
                      {isGoalReached && (
                        <button onClick={() => onExtend(habit.id)} className="p-1.5 text-amber-500 hover:bg-amber-50 rounded-lg transition-colors" title="Extend Goal">
                           🚀
                        </button>
                      )}
                      <button onClick={() => onEdit(habit)} className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                          <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                        </svg>
                      </button>
                      <button onClick={() => onDelete(habit.id)} className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      
      {habits.length === 0 && (
        <div className="p-20 text-center">
          <p className="text-slate-500">No data to display. Create a habit first!</p>
        </div>
      )}
    </div>
  );
};

export default HabitTableView;
