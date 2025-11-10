export interface Prayer {
  id: string;
  name: string;
  completed: boolean;
}

export interface SpiritualTask {
  id: string;
  name: string;
  completed: boolean;
}

export type DayOfWeek = 'الأحد' | 'الإثنين' | 'الثلاثاء' | 'الأربعاء' | 'الخميس' | 'الجمعة' | 'السبت';

export interface Lecture {
  id: string;
  name: string;
  time: string;
  day: DayOfWeek;
  completed: boolean;
}

export interface TodoTask {
  id: string;
  text: string;
  completed: boolean;
  important: boolean;
}

export interface StatsData {
  worship: number;
  lectures: number;
  todos: number;
}

export interface HistoryEntry {
  id: string;
  text: string;
  timestamp: Date;
  type: 'worship' | 'lecture' | 'todo';
}

export interface Exam {
  id: string;
  name: string;
  time: string;
  day: DayOfWeek;
}

export interface AppNotification {
  id: string;
  message: string;
  type: 'lecture' | 'exam' | 'info';
}
