import React, { useState } from 'react';
import { TodoTask } from '../types';
import { PlusIcon } from './icons/PlusIcon';
import { StarIcon } from './icons/StarIcon';
import { FocusIcon } from './icons/FocusIcon';
import { TrashIcon } from './icons/TrashIcon';

interface TodoListProps {
  todos: TodoTask[];
  addTodo: (text: string) => void;
  toggleTodo: (id: string) => void;
  deleteTodo: (id: string) => void;
  toggleTodoImportance: (id: string) => void;
  isFocusMode: boolean;
  toggleFocusMode: () => void;
}

const TodoItem: React.FC<{
  todo: TodoTask;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onToggleImportance: (id: string) => void;
}> = ({ todo, onToggle, onDelete, onToggleImportance }) => {
  return (
    <div className="flex items-center p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg group">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        className="h-5 w-5 rounded border-gray-300 text-teal-600 focus:ring-teal-500 dark:bg-slate-600 dark:border-slate-500"
      />
      <span className={`mx-3 flex-1 ${todo.completed ? 'line-through text-slate-400 dark:text-slate-500' : 'text-slate-700 dark:text-slate-200'}`}>
        {todo.text}
      </span>
      <button onClick={() => onToggleImportance(todo.id)} className="p-1" aria-label="Mark as important">
        <StarIcon className={`w-5 h-5 transition-colors ${todo.important ? 'text-amber-400' : 'text-slate-400 hover:text-amber-300'}`} />
      </button>
      <button onClick={() => onDelete(todo.id)} className="mr-2 text-slate-400 hover:text-red-500 transition-all opacity-0 group-hover:opacity-100 p-1" aria-label="Delete task">
        <TrashIcon className="w-4 h-4" />
      </button>
    </div>
  );
};

const TodoList: React.FC<TodoListProps> = ({ todos, addTodo, toggleTodo, deleteTodo, toggleTodoImportance, isFocusMode, toggleFocusMode }) => {
  const [newTodo, setNewTodo] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addTodo(newTodo);
    setNewTodo('');
  };
  
  const sortedTodos = [...todos].sort((a, b) => Number(b.important) - Number(a.important));

  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-200">المهام اليومية</h2>
        <button 
          onClick={toggleFocusMode}
          className="flex items-center gap-2 px-3 py-1.5 text-xs font-semibold rounded-full text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
          aria-label={isFocusMode ? "إنهاء وضع التركيز" : "تفعيل وضع التركيز"}
        >
          <FocusIcon className="w-4 h-4" />
          <span>{isFocusMode ? "إنهاء التركيز" : "وضع التركيز"}</span>
        </button>
      </div>
      <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
        <input
          type="text"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          placeholder="أضف مهمة جديدة..."
          className="flex-grow bg-slate-100 dark:bg-slate-700 border-2 border-transparent focus:border-teal-500 focus:ring-0 rounded-lg px-4 py-2 text-slate-800 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500 transition"
        />
        <button type="submit" className="bg-teal-500 text-white rounded-lg px-4 py-2 hover:bg-teal-600 transition-colors flex items-center justify-center disabled:opacity-50" disabled={!newTodo.trim()}>
          <PlusIcon className="w-5 h-5" />
        </button>
      </form>
      <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
        {sortedTodos.length > 0 ? (
          sortedTodos.map(todo => (
            <TodoItem 
              key={todo.id} 
              todo={todo} 
              onToggle={toggleTodo} 
              onDelete={deleteTodo} 
              onToggleImportance={toggleTodoImportance}
            />
          ))
        ) : (
          <p className="text-center text-slate-400 dark:text-slate-500 py-4">لا توجد مهام حاليًا. يومك صافٍ!</p>
        )}
      </div>
    </div>
  );
};

export default TodoList;
