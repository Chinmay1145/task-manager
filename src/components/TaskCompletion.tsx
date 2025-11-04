import React, { useState } from 'react';
import { CheckCircle, Clock, AlertCircle } from 'lucide-react';
import type { Task } from '../types';

export function TaskCompletion() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [selectedTemplate, setSelectedTemplate] = useState('');
  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    assignedTo: '',
    startDate: '',
    dueDate: '',
    status: 'todo' as const
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const task: Task = {
      id: Date.now().toString(),
      ...newTask,
      startDate: new Date(newTask.startDate),
      dueDate: new Date(newTask.dueDate),
      timeSpent: 0
    };
    setTasks([...tasks, task]);
    setNewTask({
      title: '',
      description: '',
      assignedTo: '',
      startDate: '',
      dueDate: '',
      status: 'todo'
    });
  };

  const updateTaskStatus = (taskId: string, status: 'todo' | 'in-progress' | 'completed') => {
    setTasks(tasks.map(task => 
      task.id === taskId ? { ...task, status } : task
    ));
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Task Management</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-6">Create New Task</h2>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="template" className="block text-sm font-medium text-gray-700">
                Template (Optional)
              </label>
              <select
                id="template"
                value={selectedTemplate}
                onChange={(e) => setSelectedTemplate(e.target.value)}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              >
                <option value="">Select a template...</option>
                <option value="template1">Template 1</option>
                <option value="template2">Template 2</option>
              </select>
            </div>

            <div>
              <label htmlFor="title" className="block text-sm font-medium text-gray-700">
                Task Title
              </label>
              <input
                type="text"
                id="title"
                value={newTask.title}
                onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                required
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>

            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700">
                Description
              </label>
              <textarea
                id="description"
                value={newTask.description}
                onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                required
                rows={3}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>

            <div>
              <label htmlFor="assignedTo" className="block text-sm font-medium text-gray-700">
                Assigned To
              </label>
              <select
                id="assignedTo"
                value={newTask.assignedTo}
                onChange={(e) => setNewTask({ ...newTask, assignedTo: e.target.value })}
                required
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              >
                <option value="">Select an employee...</option>
                <option value="employee1">Chinmay pingle</option>
                <option value="employee2">Disha Raidas</option>
                <option value="employee3">Pranjali Bakare</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="startDate" className="block text-sm font-medium text-gray-700">
                  Start Date
                </label>
                <input
                  type="date"
                  id="startDate"
                  value={newTask.startDate}
                  onChange={(e) => setNewTask({ ...newTask, startDate: e.target.value })}
                  required
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>

              <div>
                <label htmlFor="dueDate" className="block text-sm font-medium text-gray-700">
                  Due Date
                </label>
                <input
                  type="date"
                  id="dueDate"
                  value={newTask.dueDate}
                  onChange={(e) => setNewTask({ ...newTask, dueDate: e.target.value })}
                  required
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Create Task
            </button>
          </form>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-6">Task Status</h2>
            
            {tasks.map((task) => (
              <div key={task.id} className="border-b border-gray-200 pb-4 mb-4 last:border-0 last:mb-0 last:pb-0">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-medium text-gray-800">{task.title}</h3>
                    <p className="text-sm text-gray-600">Assigned to: {task.assignedTo}</p>
                  </div>
                  <StatusBadge status={task.status} />
                </div>
                
                <p className="text-gray-600 text-sm mb-4">{task.description}</p>
                
                <div className="flex justify-between items-center">
                  <div className="flex space-x-2">
                    <button
                      onClick={() => updateTaskStatus(task.id, 'todo')}
                      className={`px-3 py-1 rounded-md text-sm ${
                        task.status === 'todo' 
                          ? 'bg-gray-200 text-gray-800' 
                          : 'text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      To Do
                    </button>
                    <button
                      onClick={() => updateTaskStatus(task.id, 'in-progress')}
                      className={`px-3 py-1 rounded-md text-sm ${
                        task.status === 'in-progress' 
                          ? 'bg-blue-200 text-blue-800' 
                          : 'text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      In Progress
                    </button>
                    <button
                      onClick={() => updateTaskStatus(task.id, 'completed')}
                      className={`px-3 py-1 rounded-md text-sm ${
                        task.status === 'completed' 
                          ? 'bg-green-200 text-green-800' 
                          : 'text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      Completed
                    </button>
                  </div>
                  
                  <div className="text-sm text-gray-600">
                    Due: {task.dueDate.toLocaleDateString()}
                  </div>
                </div>
              </div>
            ))}

            {tasks.length === 0 && (
              <p className="text-center text-gray-600">No tasks created yet</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: Task['status'] }) {
  const badges = {
    todo: {
      icon: <Clock className="w-4 h-4" />,
      text: 'To Do',
      className: 'bg-gray-100 text-gray-800'
    },
    'in-progress': {
      icon: <AlertCircle className="w-4 h-4" />,
      text: 'In Progress',
      className: 'bg-blue-100 text-blue-800'
    },
    completed: {
      icon: <CheckCircle className="w-4 h-4" />,
      text: 'Completed',
      className: 'bg-green-100 text-green-800'
    }
  };

  const badge = badges[status];

  return (
    <span className={`flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${badge.className}`}>
      {badge.icon}
      <span className="ml-1">{badge.text}</span>
    </span>
  );
}