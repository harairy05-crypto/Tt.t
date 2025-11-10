import React from 'react';
import { Prayer, SpiritualTask } from '../types';
import { PrayerIcon } from './icons/PrayerIcon';
import { MoonIcon } from './icons/MoonIcon';

interface CheckboxItemProps {
  item: { id: string; name: string; completed: boolean };
  onToggle: (id: string) => void;
}

const CheckboxItem: React.FC<CheckboxItemProps> = ({ item, onToggle }) => (
  <label
    htmlFor={item.id}
    className="flex items-center space-x-3 rtl:space-x-reverse cursor-pointer p-3 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
  >
    <input
      id={item.id}
      type="checkbox"
      checked={item.completed}
      onChange={() => onToggle(item.id)}
      className="h-5 w-5 rounded border-gray-300 text-teal-600 focus:ring-teal-500 dark:bg-slate-600 dark:border-slate-500"
    />
    <span className={`flex-grow text-slate-700 dark:text-slate-300 ${item.completed ? 'line-through text-slate-400 dark:text-slate-500' : ''}`}>
      {item.name}
    </span>
  </label>
);

interface WorshipTrackerProps {
  prayers: Prayer[];
  spiritualTasks: SpiritualTask[];
  togglePrayer: (id: string) => void;
  toggleSpiritualTask: (id: string) => void;
  qiyamRakats: number;
  setQiyamRakats: (count: number) => void;
}

const WorshipTracker: React.FC<WorshipTrackerProps> = ({ prayers, spiritualTasks, togglePrayer, toggleSpiritualTask, qiyamRakats, setQiyamRakats }) => {
  const qiyamTask = spiritualTasks.find(t => t.id === 'qiyam');
  const otherSpiritualTasks = spiritualTasks.filter(t => t.id !== 'qiyam');

  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md h-full">
      <div className="flex items-center mb-4">
        <PrayerIcon className="w-6 h-6 text-teal-500" />
        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-200 mr-3">متابعة العبادات</h2>
      </div>
      
      <div className="space-y-2">
        {prayers.map(prayer => (
          <CheckboxItem key={prayer.id} item={prayer} onToggle={togglePrayer} />
        ))}
      </div>

      <hr className="my-4 border-slate-200 dark:border-slate-700" />

      <div className="flex items-center mb-4">
        <MoonIcon className="w-6 h-6 text-indigo-500" />
        <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200 mr-3">مهام روحانية</h3>
      </div>
      
      <div className="space-y-2">
        {otherSpiritualTasks.map(task => (
          <CheckboxItem key={task.id} item={task} onToggle={toggleSpiritualTask} />
        ))}
        {qiyamTask && (
          <div className="p-3 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
            <div className="flex items-center justify-between">
              <label htmlFor={qiyamTask.id} className="flex items-center space-x-3 rtl:space-x-reverse cursor-pointer flex-grow">
                <input
                  id={qiyamTask.id}
                  type="checkbox"
                  checked={qiyamTask.completed}
                  onChange={() => toggleSpiritualTask(qiyamTask.id)}
                  className="h-5 w-5 rounded border-gray-300 text-teal-600 focus:ring-teal-500 dark:bg-slate-600 dark:border-slate-500"
                />
                <span className={`text-slate-700 dark:text-slate-300 ${qiyamTask.completed ? 'line-through text-slate-400 dark:text-slate-500' : ''}`}>
                  {qiyamTask.name}
                </span>
              </label>
              {!qiyamTask.completed && (
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min="0"
                    step="2"
                    value={qiyamRakats}
                    onChange={(e) => setQiyamRakats(parseInt(e.target.value, 10) || 0)}
                    className="w-16 bg-slate-100 dark:bg-slate-700 border-2 border-transparent focus:border-teal-500 focus:ring-0 rounded-lg px-2 py-1 text-center text-slate-800 dark:text-slate-200"
                    aria-label="عدد ركعات قيام الليل"
                  />
                   <span className="text-sm text-slate-500 dark:text-slate-400">ركعات</span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WorshipTracker;
