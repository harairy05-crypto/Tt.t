import React, { useEffect, useState } from 'react';
import { AppNotification } from '../types';
import { BellIcon } from './icons/BellIcon';
import { XIcon } from './icons/XIcon';
import { BookOpenIcon } from './icons/BookOpenIcon';
import { CalendarIcon } from './icons/CalendarIcon';

interface NotificationCenterProps {
  notifications: AppNotification[];
  onDismiss: (id: string) => void;
}

const typeDetails = {
  lecture: {
    icon: BookOpenIcon,
    color: 'bg-indigo-500',
    iconColor: 'text-indigo-500'
  },
  exam: {
    icon: CalendarIcon,
    color: 'bg-rose-500',
    iconColor: 'text-rose-500'
  },
  info: {
    icon: BellIcon,
    color: 'bg-teal-500',
    iconColor: 'text-teal-500'
  }
};


const NotificationToast: React.FC<{ notification: AppNotification; onDismiss: (id: string) => void }> = ({ notification, onDismiss }) => {
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      handleClose();
    }, 7000); // Auto-dismiss after 7 seconds
    return () => clearTimeout(timer);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  
  const handleClose = () => {
    setIsExiting(true);
    setTimeout(() => onDismiss(notification.id), 300); // Wait for exit animation
  };

  const details = typeDetails[notification.type] || typeDetails.info;
  const Icon = details.icon;
  
  const animationClasses = isExiting 
    ? 'opacity-0 translate-x-full' 
    : 'opacity-100 translate-x-0';

  return (
    <div
      className={`relative w-full max-w-sm bg-white dark:bg-slate-800 shadow-2xl rounded-xl ring-1 ring-black ring-opacity-5 overflow-hidden transform transition-all duration-300 ease-in-out ${animationClasses}`}
      role="alert"
    >
      <div className={`absolute top-0 right-0 h-full w-1.5 ${details.color}`}></div>
      <div className="p-4 flex items-start">
        <div className="flex-shrink-0 pt-0.5">
           <div className={`w-10 h-10 rounded-full flex items-center justify-center bg-slate-100 dark:bg-slate-700`}>
              <Icon className={`w-6 h-6 ${details.iconColor}`} aria-hidden="true" />
            </div>
        </div>
        <div className="ml-3 mr-auto w-0 flex-1">
          <p className="text-sm font-bold text-slate-800 dark:text-slate-100">
            تذكير بالجدول
          </p>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            {notification.message}
          </p>
        </div>
        <div className="ml-4 flex-shrink-0 flex">
          <button
            onClick={handleClose}
            className="inline-flex text-slate-400 dark:text-slate-500 rounded-md hover:text-slate-500 dark:hover:text-slate-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500"
            aria-label="إغلاق الإشعار"
          >
            <XIcon className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
};


const NotificationCenter: React.FC<NotificationCenterProps> = ({ notifications, onDismiss }) => {
  return (
    <div aria-live="assertive" className="fixed inset-0 flex items-start px-4 py-6 pointer-events-none sm:p-6 z-50">
      <div className="w-full flex flex-col items-end space-y-3">
        {notifications.map((notification) => (
          <NotificationToast key={notification.id} notification={notification} onDismiss={onDismiss} />
        ))}
      </div>
    </div>
  );
};

export default NotificationCenter;
