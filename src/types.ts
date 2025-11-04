export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  skills: string[];
}

export interface Task {
  id: string;
  title: string;
  description: string;
  assignedTo: string;
  startDate: Date;
  dueDate: Date;
  status: 'todo' | 'in-progress' | 'completed';
  template?: string;
  timeSpent: number;
}

export interface Template {
  id: string;
  name: string;
  description: string;
  defaultDuration: number;
  steps: string[];
}