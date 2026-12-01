'use client';

import { useState, useRef, useEffect } from 'react';
import { Task, Column } from '@/lib/types';
import TaskCard from './TaskCard';
import { PRIORITIES, STATUSES } from '@/lib/types';

interface TaskColumnProps {
  column: Column;
  tasks: Task[];
  onTaskMove: (taskId: string, newStatus: Task['status']) => void;
  onTaskUpdate: (taskId: string, updates: Partial<Task>) => void;
  onTaskDelete: (taskId: string) => void;
  onTaskCreate: (task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => void;
}

export default function TaskColumn({
  column,
  tasks,
  onTaskMove,
  onTaskUpdate,
  onTaskDelete,
  onTaskCreate,
}: TaskColumnProps) {
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskDescription, setNewTaskDescription] = useState('');
  const [newTaskPriority, setNewTaskPriority] = useState<'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT'>('MEDIUM');
  const [newTaskAssignee, setNewTaskAssignee] = useState('');
  const [newTaskDueDate, setNewTaskDueDate] = useState('');
  const columnRef = useRef<HTMLDivElement>(null);

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    const statusMap: Record<string, 'TODO' | 'IN_PROGRESS' | 'DONE'> = {
      'col-1': 'TODO',
      'col-2': 'TODO',
      'col-3': 'IN_PROGRESS',
      'col-4': 'IN_PROGRESS',
      'col-5': 'DONE',
    };

    const newTask = {
      title: newTaskTitle,
      description: newTaskDescription,
      priority: newTaskPriority,
      status: statusMap[column.id] || 'TODO',
      assignee: newTaskAssignee || 'Unassigned',
      dueDate: newTaskDueDate || null,
      position: 0,
    };

    onTaskCreate(newTask);
    setNewTaskTitle('');
    setNewTaskDescription('');
    setNewTaskPriority('MEDIUM');
    setNewTaskAssignee('');
    setNewTaskDueDate('');
    setShowCreateForm(false);
  };

  return (
    <div
      ref={columnRef}
      className="flex flex-col min-w-[320px] max-w-[320px] bg-slate-100 dark:bg-slate-800/50 rounded-xl h-[calc(100vh-200px)] overflow-y-auto"
      style={{ borderTop: `4px solid ${column.color}` }}
    >
      <div className="p-4 flex items-center justify-between sticky top-0 bg-slate-100/80 dark:bg-slate-800/80 backdrop-blur-sm z-10 border-b border-slate-200 dark:border-slate-700">
        <div className="flex items-center gap-2">
          <div
            className="w-3 h-3 rounded-full"
            style={{ backgroundColor: column.color }}
          />
          <h3 className="font-semibold text-slate-900 dark:text-white capitalize">
            {column.name}
          </h3>
          <span className="bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-medium px-2 py-0.5 rounded-full">
            {tasks.length}
          </span>
        </div>
        <button
          onClick={() => setShowCreateForm(true)}
          className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 text-sm font-medium"
        >
          + Add Task
        </button>
      </div>

      {showCreateForm && (
        <form onSubmit={handleCreateTask} className="p-4 border-b border-slate-200 dark:border-slate-700">
          <input
            type="text"
            value={newTaskTitle}
            onChange={(e) => setNewTaskTitle(e.target.value)}
            placeholder="Task title"
            className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent mb-2"
            required
            autoFocus
          />
          <textarea
            value={newTaskDescription}
            onChange={(e) => setNewTaskDescription(e.target.value)}
            placeholder="Description (optional)"
            rows={2}
            className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent mb-2 resize-none"
          />
          <div className="grid grid-cols-2 gap-2 mb-2">
            <select
              value={newTaskPriority}
              onChange={(e) => setNewTaskPriority(e.target.value as any)}
              className="px-2 py-1 border border-slate-300 dark:border-slate-600 rounded bg-white dark:bg-slate-700 text-slate-900 dark:text-white text-xs focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="LOW">Low</option>
              <option value="MEDIUM">Medium</option>
              <option value="HIGH">High</option>
              <option value="URGENT">Urgent</option>
            </select>
            <input
              type="text"
              value={newTaskAssignee}
              onChange={(e) => setNewTaskAssignee(e.target.value)}
              placeholder="Assignee"
              className="px-2 py-1 border border-slate-300 dark:border-slate-600 rounded bg-white dark:bg-slate-700 text-slate-900 dark:text-white text-xs focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <input
            type="date"
            value={newTaskDueDate}
            onChange={(e) => setNewTaskDueDate(e.target.value)}
            className="w-full px-2 py-1 border border-slate-300 dark:border-slate-600 rounded bg-white dark:bg-slate-700 text-slate-900 dark:text-white text-xs focus:ring-2 focus:ring-blue-500 focus:border-transparent mb-2"
          />
          <div className="flex gap-2">
            <button
              type="submit"
              className="flex-1 px-3 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
            >
              Create
            </button>
            <button
              type="button"
              onClick={() => setShowCreateForm(false)}
              className="flex-1 px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="flex-1 p-4 space-y-3 min-h-[200px]">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onUpdate={onTaskUpdate}
            onDelete={onTaskDelete}
            onMove={onTaskMove}
          />
        ))}
        {tasks.length === 0 && (
          <div className="text-center text-slate-400 dark:text-slate-500 py-8 text-sm">
            No tasks yet. Click "Add Task" to create one.
          </div>
        )}
      </div>
    </div>
  );
}