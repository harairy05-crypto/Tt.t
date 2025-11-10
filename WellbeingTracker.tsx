import React from 'react';
import { BedIcon } from './icons/BedIcon';
import { MugIcon } from './icons/MugIcon';

interface WellbeingTrackerProps {
  restHours: number;
  sleepHours: number;
  setRestHours: (hours: number) => void;
  setSleepHours: (hours: number) => void;
}

const WellbeingTracker: React.FC<WellbeingTrackerProps> = ({ restHours, sleepHours, setRestHours, setSleepHours }) => {
  const SLEEP_GOAL = 8;
  const REST_GOAL = 4;

  const sleepPercentage = Math.min(100, (sleepHours / SLEEP_GOAL) * 100);
  const restPercentage = Math.min(100, (restHours / REST_GOAL) * 100);

  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md h-full">
      <h2 className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-4">الراحة والنوم</h2>
      <div className="space-y-6">
        {/* Sleep Tracker */}
        <div>
          <div className="flex items-center gap-3">
            <div className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center bg-indigo-100 dark:bg-indigo-900/50">
              <BedIcon className="w-6 h-6 text-indigo-500" />
            </div>
            <label htmlFor="sleep-hours" className="flex-grow text-slate-700 dark:text-slate-300">ساعات النوم</label>
            <input
              id="sleep-hours"
              type="number"
              min="0"
              max="24"
              value={sleepHours}
              onChange={(e) => setSleepHours(parseInt(e.target.value) || 0)}
              className="w-20 bg-slate-100 dark:bg-slate-700 border-2 border-transparent focus:border-indigo-500 focus:ring-0 rounded-lg px-2 py-1.5 text-center text-slate-800 dark:text-slate-200"
              aria-label="عدد ساعات النوم"
            />
          </div>
          <div className="mt-2 pl-12 pr-1">
            <div className="flex justify-end text-xs text-slate-500 dark:text-slate-400 mb-1">
                <span>الهدف: {SLEEP_GOAL} ساعات</span>
            </div>
            <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2.5">
                <div
                    className="bg-indigo-500 h-2.5 rounded-full transition-all duration-500 ease-out"
                    style={{ width: `${sleepPercentage}%` }}
                ></div>
            </div>
          </div>
        </div>
        
        {/* Rest Tracker */}
        <div>
          <div className="flex items-center gap-3">
            <div className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center bg-green-100 dark:bg-green-900/50">
              <MugIcon className="w-6 h-6 text-green-500" />
            </div>
            <label htmlFor="rest-hours" className="flex-grow text-slate-700 dark:text-slate-300">ساعات الراحة</label>
            <input
              id="rest-hours"
              type="number"
              min="0"
              max="24"
              value={restHours}
              onChange={(e) => setRestHours(parseInt(e.target.value) || 0)}
              className="w-20 bg-slate-100 dark:bg-slate-700 border-2 border-transparent focus:border-green-500 focus:ring-0 rounded-lg px-2 py-1.5 text-center text-slate-800 dark:text-slate-200"
              aria-label="عدد ساعات الراحة"
            />
          </div>
          <div className="mt-2 pl-12 pr-1">
            <div className="flex justify-end text-xs text-slate-500 dark:text-slate-400 mb-1">
                <span>الهدف: {REST_GOAL} ساعات</span>
            </div>
            <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2.5">
                <div
                    className="bg-green-500 h-2.5 rounded-full transition-all duration-500 ease-out"
                    style={{ width: `${restPercentage}%` }}
                ></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WellbeingTracker;