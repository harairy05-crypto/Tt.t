import React, { useState } from 'react';
import { Exam, DayOfWeek } from '../types';
import { CalendarIcon } from './icons/CalendarIcon';
import { PlusIcon } from './icons/PlusIcon';
import { TrashIcon } from './icons/TrashIcon';

interface ExamsProps {
  exams: Exam[];
  addExam: (name: string, day: DayOfWeek, time: string) => void;
  deleteExam: (id: string) => void;
  daysOfWeek: DayOfWeek[];
}

const Exams: React.FC<ExamsProps> = ({ exams, addExam, deleteExam, daysOfWeek }) => {
  const [name, setName] = useState('');
  const [day, setDay] = useState<DayOfWeek>('الأحد');
  const [time, setTime] = useState('10:00');
  const [showForm, setShowForm] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addExam(name, day, time);
    setName('');
    setDay('الأحد');
    setTime('10:00');
    setShowForm(false);
  };

  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md">
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center">
            <CalendarIcon className="w-6 h-6 text-teal-500" />
            <h2 className="text-xl font-bold text-slate-800 dark:text-slate-200 mr-3">مواعيد الامتحانات</h2>
        </div>
        <button 
            onClick={() => setShowForm(!showForm)}
            className="p-2 rounded-full text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
            aria-label="إضافة امتحان جديد"
        >
            <PlusIcon className="w-5 h-5" />
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6 p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="اسم المادة"
            required
            className="sm:col-span-3 bg-slate-100 dark:bg-slate-700 border-2 border-transparent focus:border-teal-500 focus:ring-0 rounded-lg px-4 py-2"
          />
          <select value={day} onChange={(e) => setDay(e.target.value as DayOfWeek)} className="bg-slate-100 dark:bg-slate-700 border-2 border-transparent focus:border-teal-500 focus:ring-0 rounded-lg px-4 py-2">
            {daysOfWeek.filter(d => d !== 'الجمعة').map(d => <option key={d} value={d}>{d}</option>)}
          </select>
          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            required
            className="bg-slate-100 dark:bg-slate-700 border-2 border-transparent focus:border-teal-500 focus:ring-0 rounded-lg px-4 py-2"
          />
          <button type="submit" className="bg-teal-500 text-white rounded-lg px-4 py-2 hover:bg-teal-600 transition-colors disabled:opacity-50" disabled={!name.trim()}>
            إضافة امتحان
          </button>
        </form>
      )}

      <div className="space-y-3">
        {exams.length > 0 ? (
          exams.map(exam => (
            <div key={exam.id} className="flex items-center justify-between p-3 rounded-lg bg-slate-50 dark:bg-slate-700 group">
              <div className="flex items-center">
                <div className="font-mono text-sm px-2 py-1 rounded bg-rose-100 dark:bg-rose-900/50 text-rose-700 dark:text-rose-300">
                  {exam.time}
                </div>
                <div className="mr-4">
                  <p className="text-slate-800 dark:text-slate-200">{exam.name}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{exam.day}</p>
                </div>
              </div>
              <button 
                onClick={() => deleteExam(exam.id)}
                className="text-slate-400 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100 p-1"
                aria-label="حذف الامتحان"
              >
                <TrashIcon className="w-5 h-5" />
              </button>
            </div>
          ))
        ) : (
          <p className="text-center text-slate-400 dark:text-slate-500 py-4">لا توجد امتحانات مجدولة.</p>
        )}
      </div>
    </div>
  );
};

export default Exams;
