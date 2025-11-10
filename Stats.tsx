import React from 'react';
import { StatsData } from '../types';

interface StatsProps {
  stats: StatsData;
}

const StatBar: React.FC<{ label: string; value: number; color: string }> = ({ label, value, color }) => (
  <div className="flex-1">
    <div className="flex justify-between items-baseline mb-1">
      <span className="text-sm font-semibold text-slate-600 dark:text-slate-300">{label}</span>
      <span className={`text-sm font-bold ${color}`}>{value}%</span>
    </div>
    <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2.5">
      <div className={`bg-gradient-to-r ${color.replace('text-', 'from-').replace('-500', '-400')} ${color.replace('text-', 'to-')}`} style={{ width: `${value}%`, height: '100%', borderRadius: 'inherit', transition: 'width 0.5s ease-in-out' }}></div>
    </div>
  </div>
);

const Stats: React.FC<StatsProps> = ({ stats }) => {
  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md">
       <h2 className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-4">إحصائيات الإنجاز</h2>
      <div className="flex flex-col sm:flex-row gap-6">
        <StatBar label="العبادات" value={stats.worship} color="text-teal-500" />
        <StatBar label="الدراسة" value={stats.lectures} color="text-indigo-500" />
        <StatBar label="المهام" value={stats.todos} color="text-amber-500" />
      </div>
    </div>
  );
};

export default Stats;
