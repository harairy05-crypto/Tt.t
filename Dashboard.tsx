import React from 'react';
import { Prayer, SpiritualTask, Lecture, TodoTask, DayOfWeek, StatsData, HistoryEntry, Exam } from '../types';
import MotivationalQuote from './MotivationalQuote';
import WorshipTracker from './WorshipTracker';
import StudySchedule from './StudySchedule';
import TodoList from './TodoList';
import Stats from './Stats';
import HistoryLog from './HistoryLog';
import WellbeingTracker from './WellbeingTracker';
import Exams from './Exams';


interface DashboardProps {
  prayers: Prayer[];
  spiritualTasks: SpiritualTask[];
  schedule: Lecture[];
  todos: TodoTask[];
  daysOfWeek: DayOfWeek[];
  stats: StatsData;
  qiyamRakats: number;
  history: HistoryEntry[];
  togglePrayer: (id: string) => void;
  toggleSpiritualTask: (id: string) => void;
  toggleLecture: (id: string) => void;
  addTodo: (text: string) => void;
  toggleTodo: (id: string) => void;
  deleteTodo: (id: string) => void;
  toggleTodoImportance: (id: string) => void;
  setQiyamRakats: (count: number) => void;
  isFocusMode: boolean;
  toggleFocusMode: () => void;
  restHours: number;
  sleepHours: number;
  setRestHours: (hours: number) => void;
  setSleepHours: (hours: number) => void;
  exams: Exam[];
  addExam: (name: string, day: DayOfWeek, time: string) => void;
  deleteExam: (id: string) => void;
}

const Dashboard: React.FC<DashboardProps> = (props) => {
  const focusClasses = 'transition-all duration-500 ease-in-out';
  const nonFocusClasses = props.isFocusMode ? 'opacity-10 blur-sm pointer-events-none' : 'opacity-100';

  return (
    <div className="space-y-6">
      <div className={`${focusClasses} ${nonFocusClasses}`}>
        <MotivationalQuote />
        <Stats stats={props.stats} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Column 1: Academic & Tasks */}
        <div className="space-y-6">
          <TodoList
            todos={props.todos}
            addTodo={props.addTodo}
            toggleTodo={props.toggleTodo}
            deleteTodo={props.deleteTodo}
            toggleTodoImportance={props.toggleTodoImportance}
            isFocusMode={props.isFocusMode}
            toggleFocusMode={props.toggleFocusMode}
          />
          <div className={`${focusClasses} ${nonFocusClasses}`}>
            <StudySchedule
              schedule={props.schedule}
              daysOfWeek={props.daysOfWeek}
              toggleLecture={props.toggleLecture}
            />
            <div className="mt-6">
                <Exams
                    exams={props.exams}
                    addExam={props.addExam}
                    deleteExam={props.deleteExam}
                    daysOfWeek={props.daysOfWeek}
                />
            </div>
          </div>
        </div>

        {/* Column 2: Spiritual & Wellbeing */}
        <div className={`space-y-6 ${focusClasses} ${nonFocusClasses}`}>
           <WorshipTracker
            prayers={props.prayers}
            spiritualTasks={props.spiritualTasks}
            togglePrayer={props.togglePrayer}
            toggleSpiritualTask={props.toggleSpiritualTask}
            qiyamRakats={props.qiyamRakats}
            setQiyamRakats={props.setQiyamRakats}
          />
          <WellbeingTracker
            restHours={props.restHours}
            sleepHours={props.sleepHours}
            setRestHours={props.setRestHours}
            setSleepHours={props.setSleepHours}
          />
          <HistoryLog history={props.history} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;