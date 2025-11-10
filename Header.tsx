import React from 'react';
import { MoonIcon } from './icons/MoonIcon';
import { SunIcon } from './icons/SunIcon';

interface HeaderProps {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

const Header: React.FC<HeaderProps> = ({ isDarkMode, toggleDarkMode }) => {
  return (
    <header className="bg-white dark:bg-slate-800 shadow-md sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex justify-between items-center">
        <h1 className="text-2xl sm:text-3xl font-bold text-teal-600 dark:text-teal-400">
          DailyFlow <span className="text-slate-500 dark:text-slate-400 text-xl font-normal hidden sm:inline">- منظم يومك الدراسي والعبادي</span>
        </h1>
        <button
          onClick={toggleDarkMode}
          className="p-2 rounded-full text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
          aria-label={isDarkMode ? 'تفعيل الوضع المضيء' : 'تفعيل الوضع الداكن'}
        >
          {isDarkMode ? (
            <SunIcon className="w-6 h-6 text-amber-400" />
          ) : (
            <MoonIcon className="w-6 h-6 text-indigo-500" />
          )}
        </button>
      </div>
    </header>
  );
};

export default Header;
