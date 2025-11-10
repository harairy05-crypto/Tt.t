import React from 'react';
import { HistoryEntry } from '../types';
import { HistoryIcon } from './icons/HistoryIcon';
import { PrayerIcon } from './icons/PrayerIcon';
import { BookOpenIcon } from './icons/BookOpenIcon';
import { CheckCircleIcon } from './icons/CheckCircleIcon';

const formatTimeAgo = (date: Date): string => {
  const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);

  let interval = seconds / 31536000;
  if (interval > 1) return `منذ ${Math.floor(interval)} سنوات`;
  
  interval = seconds / 2592000;
  if (interval > 1) return `منذ ${Math.floor(interval)} أشهر`;
  
  interval = seconds / 86400;
  if (interval > 1) return `منذ ${Math.floor(interval)} أيام`;
  
  interval = seconds / 3600;
  if (interval > 1) return `منذ ${Math.floor(interval)} ساعات`;
  
  interval = seconds / 60;
  if (interval > 1) return `منذ ${Math.floor(interval)} دقائق`;

  return 'الآن';
};

const typeDetails = {
    worship: {
        icon: PrayerIcon,
        color: 'text-teal-500',
        bgColor: 'bg-teal-50 dark:bg-teal-900/20'
    },
    lecture: {
        icon: BookOpenIcon,
        color: 'text-indigo-500',
        bgColor: 'bg-indigo-50 dark:bg-indigo-900/20'
    },
    todo: {
        icon: CheckCircleIcon,
        color: 'text-amber-500',
        bgColor: 'bg-amber-50 dark:bg-amber-900/20'
    }
}


interface HistoryLogProps {
  history: HistoryEntry[];
}

const HistoryLog: React.FC<HistoryLogProps> = ({ history }) => {
  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md h-full">
      <div className="flex items-center mb-4">
        <HistoryIcon className="w-6 h-6 text-teal-500" />
        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-200 mr-3">سجل الإنجازات</h2>
      </div>

      <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
        {history.length > 0 ? (
          history.map(entry => {
            const details = typeDetails[entry.type];
            const Icon = details.icon;
            return (
                <div key={entry.id} className={`flex items-start p-3 rounded-lg ${details.bgColor}`}>
                    <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center mr-3 rtl:mr-0 rtl:ml-3`}>
                        <Icon className={`w-5 h-5 ${details.color}`} />
                    </div>
                    <div className="flex-grow">
                        <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                           أنجزت: <span className="font-bold">{entry.text}</span>
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                            {formatTimeAgo(entry.timestamp)}
                        </p>
                    </div>
                </div>
            )
          })
        ) : (
          <div className="text-center py-10">
            <p className="text-slate-500 dark:text-slate-400">لا توجد إنجازات مسجلة بعد.</p>
            <p className="text-sm text-slate-400 dark:text-slate-500 mt-1">أكمل مهمة لتبدأ!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default HistoryLog;
