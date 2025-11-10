import React from 'react';
import { Lecture, DayOfWeek } from '../types';
import { BookOpenIcon } from './icons/BookOpenIcon';
import { CheckIcon } from './icons/CheckIcon';

interface StudyScheduleProps {
  schedule: Lecture[];
  daysOfWeek: DayOfWeek[];
  toggleLecture: (id: string) => void;
}

const StudySchedule: React.FC<StudyScheduleProps> = ({ schedule, daysOfWeek, toggleLecture }) => {
  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md">
      <div className="flex items-center mb-6">
        <BookOpenIcon className="w-6 h-6 text-teal-500" />
        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-200 mr-3">الجدول الدراسي</h2>
      </div>
      <div className="space-y-6">
        {daysOfWeek.map(day => {
          const lecturesForDay = schedule.filter(lec => lec.day === day);
          if (lecturesForDay.length === 0) return null;

          return (
            <div key={day}>
              <h3 className="font-bold text-lg text-teal-600 dark:text-teal-400 mb-2">{day}</h3>
              <div className="space-y-3">
                {lecturesForDay.map(lecture => (
                  <div 
                    key={lecture.id}
                    className={`flex items-center justify-between p-3 rounded-lg transition-all ${lecture.completed ? 'bg-slate-100 dark:bg-slate-700/50' : 'bg-slate-50 dark:bg-slate-700'}`}
                  >
                    <div className="flex items-center">
                      <div className={`font-mono text-sm px-2 py-1 rounded ${lecture.completed ? 'bg-slate-200 dark:bg-slate-600 text-slate-500' : 'bg-teal-100 dark:bg-teal-900/50 text-teal-700 dark:text-teal-300'}`}>
                        {lecture.time}
                      </div>
                      <p className={`mr-4 ${lecture.completed ? 'line-through text-slate-500' : 'text-slate-800 dark:text-slate-200'}`}>
                        {lecture.name}
                      </p>
                    </div>
                    <button 
                      onClick={() => toggleLecture(lecture.id)}
                      className={`w-8 h-8 flex items-center justify-center rounded-full transition-colors ${lecture.completed ? 'bg-teal-500 text-white' : 'bg-slate-200 dark:bg-slate-600 text-slate-500 dark:text-slate-400 hover:bg-teal-200 dark:hover:bg-teal-800'}`}
                      aria-label={lecture.completed ? 'إلغاء إكمال المحاضرة' : 'إكمال المحاضرة'}
                    >
                      {lecture.completed && <CheckIcon className="w-5 h-5" />}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default StudySchedule;
