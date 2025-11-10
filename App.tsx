import React, { useState, useMemo, useCallback, useEffect, useRef } from 'react';
import { Prayer, SpiritualTask, Lecture, TodoTask, DayOfWeek, HistoryEntry, Exam, AppNotification } from './types';
import Dashboard from './components/Dashboard';
import Header from './components/Header';
import NotificationCenter from './components/NotificationCenter';

const NOTIFICATION_SOUND_URL = `data:audio/ogg;base64,T2dnUwACAAAAAAAAAABnHAAAAAAAAAAAAAAAAG4gZvMBHgF2b3JiaXMAAAAAAoC7AAAAAAAAAGsBAAAAAAC4AU9nZ1MAAAAAAAAAAAAAAGccAAAAAAAAAAAAAAAAbiDmbwEAAQAAABoBAAABdm9yYmlzLQAAAAAAY212awAABtoAAAAAAAC4t7d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d-CAgICAgICAgICAgICAgICAgIHZtYm9yaXMBAAAAZW5jb2Rlcj1nb29nbGUAAAAAAAAAAABPQmdnUwAAAACZAAAAAABnHAAAAAAAAAAAAAAAAG4gZvMCAQABAAAAwAABAAAC7GNoYW5uZWxfbGF5b3V0PW1vbm8AAGRlY29kZV9sYXRlbmN5PTExMDAAAGVuY29kZV9sYXRlbmN5PTE1MDMAAGZyYW1ld29ya192ZXJzaW9uPTAuMy4yNAAAbGF5ZXJzX3NldHVwPS0xNTAsIC0yNTAsIC0zNTAsIC00NTAsIC01NTAsIC02NTAsIC03NTAsIC04NTAsIC05NTAsIC0xMDUwLCAtMTE1MCwgLTEyNTAAAG1vZGVsX2JpdHJhdGU9MjUwMDAAAG1vZGVsX3NhbXBsZV9yYXRlPTQ4MDAwAABuX3F1YW50aXplcnM9MQAAbnNfc2VlZD0yODcyOTU1MjU2AABwcmVwZW5kX3NhbXBsZXM9NjQwAABzZWVkPTQyOTQ5NjcBMAEBAQFoAgEBAQAAKQgBATECQkVTCyWAjEgAEgAAADFMU01UV05aY01KVkhWTEtKSVZISlZMQ0tLVk5KVk5KSk5KTkpKSk5LRklGRkZGRkZISEhKSkpGRkZKSkpKSkpKSkpOTkpKSk5KUlJSUlJSUlJSUlJSUlJSVFRUVFRUVFRUVFRVVVZWVlZWVlZWVlZWVlZWVlZXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dYWFhYWFhYWFhYWVhXV1dYWFhXV1dYWFhYWFhYWFhYWVhYWVlaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpaWltbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbdQgBQU5CDAAGp4HYT0xNTVNWV1haXl9hYmRlZ2hpamtsbW5vcHFyc3R1dnd4eXp7fH1+f4CBgoOEhYaHiImKi4yNjo+QkZKTlJWWl5iZmpucnZ6foKGio6SlpqeoqaqrrK2ur7CxsrO0tba3uLm6u7y9vr/AwcLDxMXGx8jJysvMzc7P0NHS09TV1tfa29zd3t/g4eLj5OXm5+jp6uvs7e7v8PHy8/T19vf4+fr7/P3+/wEBT1FSU1RVVldYWVpbXF1eX2BhYmNkZWZnaGlqa2xtbm9wcXJzdHV2d3h5ent8fX5/gIGCg4SFhoeIiYqLjI2Oj5CRkpOUlZaXmJmam5ydnp+goaKjpKWmp6ipqqusra6vsLGys7S1tre4ubq7vL2+v8DBwsPExcbHyMnKy8zNzs/Q0dLT1NXW19rb3N3e3+Dh4uPk5ebn6Onq6+zt7u/w8fLz9PX29/j5+vv8/f7/AQU2Njk7PD0+P0BBQkNERUZHSElKS0xNTk9QUVJTVFVWV1hZWltcXV5fYGFiY2RlZmdoaWprbG1ub3BxcnN0dXZ3eHl6e3x9fn+AgYKDhIWGh4iJiouMjY6PkJGSk5SVlpeYmZqbnJ2en6ChoqOkpaanqKmqq6ytrq+wsbKztLW2t7i5uru8vb6/wMHCw8TFxsfIycrLzM3Oz9DR0tPU1dbX2tvc3d7f4OHi4+Tl5ufo6err7O3u7/Dx8vP09fb3+Pn6+/z9/v8BBlBTVFVWV1hZWltcXV5fYGFiY2RlZmdoaWprbG1ub3BxcnN0dXZ3eHl6e3x9fn+AgYKDhIWGh4iJiouMjY6PkJGSk5SVlpeYmZqbnJ2en6ChoqOkpaanqKmqq6ytrq+wsbKztLW2t7i5uru8vb6/wMHCw8TFxsfIycrLzM3Oz9DR0tPU1dbX2tvc3d7f4OHi4+Tl5ufo6err7O3u7/Dx8vP09fb3+Pn6+/z9/v8BBSkNDg8QERITFBUWFxgZGhscHR4fICEiJCUnKCkqKywtLi8wMTIzNDU2Nzg5Ojs8PT4/QEFCQ0RFRkdISUpLTE1OT1BRUlNUVVZXWFlaW1xdXl9gYWJjZGVmZ2hpamtsbW5vcHFyc3R1dnd4eXp7fH1+f4CBgoOEhYaHiImKi4yNjo+QkZKTlJWWl5iZmpucnZ6foKGio6SlpqeoqaqrrK2ur7CxsrO0tba3uLm6u7y9vr/AwcLDxMXGx8jJysvMzc7P0NHS09TV1tfa29zd3t/g4eLj5OXm5+jp6uvs7e7v8PHy8/T19vf4+fr7/P3+/wEGCgoMDQ4PEBESExQVFhcYGRobHB0eHyAhIiQlJygoKiksLS4vMDEyMzQ1Njc4OTs8PT4/QEFCQ0RFRkdISUpLTE1OT1BRUlNUVVZXWFlaW1xdXl9gYWJjZGVmZ2hpamtsbW5vcHFyc3R1dnd4eXp7fH1+f4CBgoOEhYaHiImKi4yNjo+QkZKTlJWWl5iZmpucnZ6foKGio6SlpqeoqaqrrK2ur7CxsrO0tba3uLm6u7y9vr/AwcLDxMXGx8jJysvMzc7P0NHS09TV1tfa29zd3t/g4eLj5OXm5+jp6uvs7e7v8PHy8/T19vf4+fr7/P3+/wE=`;

const App: React.FC = () => {
  const [prayers, setPrayers] = useState<Prayer[]>([
    { id: 'fajr', name: 'الفجر', completed: false },
    { id: 'dhuhr', name: 'الظهر', completed: false },
    { id: 'asr', name: 'العصر', completed: false },
    { id: 'maghrib', name: 'المغرب', completed: false },
    { id: 'isha', name: 'العشاء', completed: false },
  ]);

  const [spiritualTasks, setSpiritualTasks] = useState<SpiritualTask[]>([
    { id: 'quran', name: 'الورد اليومي', completed: false },
    { id: 'yasin', name: 'سورة يس', completed: false },
    { id: 'qiyam', name: 'قيام الليل', completed: false },
  ]);

  const [schedule, setSchedule] = useState<Lecture[]>([
    // السبت
    { id: 'lec_sat_1', name: 'كيمياء', time: '10:00', day: 'السبت', completed: false },
    { id: 'lec_sat_2', name: 'فيزياء', time: '12:00', day: 'السبت', completed: false },
    { id: 'lec_sat_3', name: 'لغة إنجليزية', time: '18:00', day: 'السبت', completed: false },
    
    // الأحد
    { id: 'lec_sun_1', name: 'أحياء', time: '09:30', day: 'الأحد', completed: false },
    { id: 'lec_sun_2', name: 'لغة عربية', time: '12:00', day: 'الأحد', completed: false },

    // الإثنين
    { id: 'lec_mon_1', name: 'فيزياء', time: '12:00', day: 'الإثنين', completed: false },
    { id: 'lec_mon_2', name: 'لغة إنجليزية', time: '18:00', day: 'الإثنين', completed: false },

    // الثلاثاء
    { id: 'lec_tue_1', name: 'أحياء', time: '09:30', day: 'الثلاثاء', completed: false },
    { id: 'lec_tue_2', name: 'لغة عربية', time: '12:00', day: 'الثلاثاء', completed: false },

    // الأربعاء
    { id: 'lec_wed_1', name: 'كيمياء', time: '10:00', day: 'الأربعاء', completed: false },
    { id: 'lec_wed_2', name: 'فيزياء', time: '12:00', day: 'الأربعاء', completed: false },
    { id: 'lec_wed_3', name: 'لغة إنجليزية', time: '18:00', day: 'الأربعاء', completed: false },
    
    // الخميس
    { id: 'lec_thu_1', name: 'أحياء', time: '09:30', day: 'الخميس', completed: false },
    { id: 'lec_thu_2', name: 'لغة عربية', time: '12:00', day: 'الخميس', completed: false },
  ]);

  const [todos, setTodos] = useState<TodoTask[]>([
    { id: 'todo1', text: 'حل واجب الكيمياء', completed: true, important: false },
    { id: 'todo2', text: 'التحضير لاختبار الفيزياء', completed: false, important: true },
    { id: 'todo3', text: 'مراجعة درس الأحياء', completed: false, important: false },
  ]);
  
  const [exams, setExams] = useState<Exam[]>([
    { id: 'exam1', name: 'امتحان فيزياء الشهر الأول', day: 'الأحد', time: '10:00' },
    { id: 'exam2', name: 'امتحان كيمياء نصف الفصل', day: 'الأربعاء', time: '13:00' },
  ]);

  const [qiyamRakats, setQiyamRakats] = useState<number>(2);
  const [restHours, setRestHours] = useState<number>(1);
  const [sleepHours, setSleepHours] = useState<number>(8);
  
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('theme');
      if (savedTheme === 'dark') return true;
      if (savedTheme === 'light') return false;
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  const [isFocusMode, setIsFocusMode] = useState<boolean>(false);
  
  const [history, setHistory] = useState<HistoryEntry[]>(() => {
    try {
        const savedHistory = localStorage.getItem('dailyflow_history');
        if (savedHistory) {
            const parsed = JSON.parse(savedHistory);
            return parsed.map((item: any) => ({ ...item, timestamp: new Date(item.timestamp) }));
        }
    } catch (error) {
        console.error("Failed to parse history from localStorage", error);
    }
    return [];
  });
  
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [notifiedEventIds, setNotifiedEventIds] = useState<Set<string>>(new Set());
  const [lastCheckedDay, setLastCheckedDay] = useState(new Date().getDay());
  const notificationSoundRef = useRef<HTMLAudioElement>(null);

  const daysOfWeek: DayOfWeek[] = useMemo(() => ['السبت', 'الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'], []);
  const arabicDays: DayOfWeek[] = useMemo(() => ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'], []);

  const addNotification = useCallback((message: string, type: AppNotification['type']) => {
    const newNotification: AppNotification = {
      id: `notif_${Date.now()}`,
      message,
      type,
    };
    setNotifications(prev => [newNotification, ...prev]);
    notificationSoundRef.current?.play().catch(e => console.error("Error playing sound:", e));
  }, []);

  const removeNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };


  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const currentDayIndex = now.getDay();
      const currentDayName = arabicDays[currentDayIndex];
      const currentTime = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;

      // Reset notified events list at midnight
      if (currentDayIndex !== lastCheckedDay) {
        setNotifiedEventIds(new Set());
        setLastCheckedDay(currentDayIndex);
      }

      schedule.forEach(lecture => {
        if (lecture.day === currentDayName && lecture.time === currentTime && !lecture.completed && !notifiedEventIds.has(lecture.id)) {
          addNotification(`حان الآن موعد محاضرة: ${lecture.name}`, 'lecture');
          setNotifiedEventIds(prev => new Set(prev).add(lecture.id));
        }
      });
      
      exams.forEach(exam => {
        if (exam.day === currentDayName && exam.time === currentTime && !notifiedEventIds.has(exam.id)) {
          addNotification(`تذكير بموعد امتحان: ${exam.name}`, 'exam');
          setNotifiedEventIds(prev => new Set(prev).add(exam.id));
        }
      });

    }, 60000); // Check every minute

    return () => clearInterval(timer);
  }, [schedule, exams, addNotification, arabicDays, notifiedEventIds, lastCheckedDay]);


  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  useEffect(() => {
    try {
        localStorage.setItem('dailyflow_history', JSON.stringify(history));
    } catch (error) {
        console.error("Failed to save history to localStorage", error);
    }
  }, [history]);

  const toggleDarkMode = () => setIsDarkMode(prev => !prev);
  const toggleFocusMode = () => setIsFocusMode(prev => !prev);

  const handleToggle = useCallback(<T extends { id: string; completed: boolean }>(
    items: T[], 
    setter: React.Dispatch<React.SetStateAction<T[]>>, 
    id: string
  ) => {
    setter(items.map(item => item.id === id ? { ...item, completed: !item.completed } : item));
  }, []);
  
  const addToHistory = (name: string, type: 'worship' | 'lecture' | 'todo') => {
    const newEntry: HistoryEntry = {
      id: `hist_${Date.now()}`,
      text: name,
      timestamp: new Date(),
      type,
    };
    setHistory(prev => [newEntry, ...prev.slice(0, 49)]);
  };

  const togglePrayer = (id: string) => {
    const item = prayers.find(p => p.id === id);
    if (item && !item.completed) {
      addToHistory(item.name, 'worship');
    }
    handleToggle(prayers, setPrayers, id);
  };
  
  const toggleSpiritualTask = (id: string) => {
    const item = spiritualTasks.find(t => t.id === id);
    if (item && !item.completed) {
      addToHistory(item.name, 'worship');
    }
    handleToggle(spiritualTasks, setSpiritualTasks, id);
  };
  
  const toggleLecture = (id: string) => {
    const item = schedule.find(l => l.id === id);
    if (item && !item.completed) {
      addToHistory(item.name, 'lecture');
    }
    handleToggle(schedule, setSchedule, id);
  };
  
  const toggleTodo = (id: string) => {
    const item = todos.find(t => t.id === id);
    if (item && !item.completed) {
      addToHistory(item.text, 'todo');
    }
    handleToggle(todos, setTodos, id);
  };
  
  const handleSetQiyamRakats = (count: number) => {
    if (count >= 0) {
      setQiyamRakats(count);
    }
  };

  const addTodo = (text: string) => {
    if (text.trim()) {
      const newTodo: TodoTask = {
        id: `todo${Date.now()}`,
        text,
        completed: false,
        important: false,
      };
      setTodos(prev => [newTodo, ...prev]);
    }
  };

  const deleteTodo = (id: string) => {
    setTodos(prev => prev.filter(todo => todo.id !== id));
  };

  const toggleTodoImportance = (id: string) => {
    setTodos(todos.map(todo => todo.id === id ? { ...todo, important: !todo.important } : todo));
  };

  const handleSetRestHours = (hours: number) => {
    if (hours >= 0 && hours <= 24) setRestHours(hours);
  };

  const handleSetSleepHours = (hours: number) => {
    if (hours >= 0 && hours <= 24) setSleepHours(hours);
  };

  const addExam = (name: string, day: DayOfWeek, time: string) => {
    if (name.trim() && day && time) {
      const newExam: Exam = {
        id: `exam_${Date.now()}`,
        name,
        day,
        time,
      };
      setExams(prev => [...prev, newExam].sort((a,b) => daysOfWeek.indexOf(a.day) - daysOfWeek.indexOf(b.day) || a.time.localeCompare(b.time)));
    }
  };

  const deleteExam = (id: string) => {
    setExams(prev => prev.filter(exam => exam.id !== id));
  };

  const stats = useMemo(() => {
    const totalWorship = prayers.length + spiritualTasks.length;
    const completedWorship = prayers.filter(p => p.completed).length + spiritualTasks.filter(t => t.completed).length;
    const totalLectures = schedule.length;
    const completedLectures = schedule.filter(l => l.completed).length;
    const totalTodos = todos.length;
    const completedTodos = todos.filter(t => t.completed).length;

    return {
      worship: totalWorship > 0 ? Math.round((completedWorship / totalWorship) * 100) : 0,
      lectures: totalLectures > 0 ? Math.round((completedLectures / totalLectures) * 100) : 0,
      todos: totalTodos > 0 ? Math.round((completedTodos / totalTodos) * 100) : 0,
    };
  }, [prayers, spiritualTasks, schedule, todos]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 transition-colors duration-300">
      <Header isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} />
      <NotificationCenter notifications={notifications} onDismiss={removeNotification} />
      <audio ref={notificationSoundRef} src={NOTIFICATION_SOUND_URL} preload="auto"></audio>
      <main className="p-4 sm:p-6 lg:p-8">
        <Dashboard
          prayers={prayers}
          spiritualTasks={spiritualTasks}
          schedule={schedule}
          todos={todos}
          daysOfWeek={daysOfWeek}
          stats={stats}
          qiyamRakats={qiyamRakats}
          history={history}
          togglePrayer={togglePrayer}
          toggleSpiritualTask={toggleSpiritualTask}
          toggleLecture={toggleLecture}
          addTodo={addTodo}
          toggleTodo={toggleTodo}
          deleteTodo={deleteTodo}
          toggleTodoImportance={toggleTodoImportance}
          setQiyamRakats={handleSetQiyamRakats}
          isFocusMode={isFocusMode}
          toggleFocusMode={toggleFocusMode}
          restHours={restHours}
          sleepHours={sleepHours}
          setRestHours={handleSetRestHours}
          setSleepHours={handleSetSleepHours}
          exams={exams}
          addExam={addExam}
          deleteExam={deleteExam}
        />
      </main>
    </div>
  );
};

export default App;
