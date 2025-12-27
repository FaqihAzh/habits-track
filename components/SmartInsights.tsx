
import React, { useState } from 'react';
import { Habit, InsightData } from '../types';
import { getHabitInsights } from '../services/geminiService';

interface SmartInsightsProps {
  habits: Habit[];
}

const SmartInsights: React.FC<SmartInsightsProps> = ({ habits }) => {
  const [insights, setInsights] = useState<InsightData | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchInsights = async () => {
    setLoading(true);
    const data = await getHabitInsights(habits);
    setInsights(data);
    setLoading(false);
  };

  return (
    <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden mb-8">
      <div className="relative z-10">
        <div className="flex items-center gap-2 mb-4">
          <div className="p-2 bg-white/20 rounded-lg backdrop-blur-md">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <h2 className="text-xl font-bold">Smart Coach</h2>
        </div>

        {!insights && !loading ? (
          <div>
            <p className="text-indigo-100 mb-6 max-w-lg">Get personalized habit coaching powered by AI. We'll analyze your patterns and help you stay on track.</p>
            <button 
              onClick={fetchInsights}
              className="px-6 py-3 bg-white text-indigo-600 font-bold rounded-xl hover:bg-indigo-50 transition-colors shadow-lg"
            >
              Generate Insights
            </button>
          </div>
        ) : loading ? (
          <div className="flex flex-col items-center py-8">
            <div className="w-10 h-10 border-4 border-white/30 border-t-white rounded-full animate-spin mb-4"></div>
            <p className="text-indigo-100 font-medium">Analyzing your progress...</p>
          </div>
        ) : (
          <div className="animate-fade-in">
            <p className="text-lg font-medium text-white mb-6 leading-relaxed italic">
              "{insights?.summary}"
            </p>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-widest text-indigo-200 mb-3">Key Suggestions</h4>
                <ul className="space-y-3">
                  {insights?.suggestions.map((s, i) => (
                    <li key={i} className="flex gap-3 items-start text-sm bg-white/10 p-3 rounded-xl backdrop-blur-sm">
                      <span className="text-indigo-200">✨</span>
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-white/10 p-6 rounded-2xl border border-white/10 backdrop-blur-sm">
                <h4 className="text-xs font-bold uppercase tracking-widest text-indigo-200 mb-3">Today's Wisdom</h4>
                <p className="text-xl font-serif leading-tight">"{insights?.motivationalQuote}"</p>
              </div>
            </div>
            
            <button 
              onClick={fetchInsights}
              className="mt-8 text-sm font-bold text-indigo-200 hover:text-white transition-colors"
            >
              Refresh Analysis
            </button>
          </div>
        )}
      </div>

      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-48 h-48 bg-purple-400/20 rounded-full blur-3xl"></div>
    </div>
  );
};

export default SmartInsights;
