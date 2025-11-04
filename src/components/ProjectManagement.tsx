import React, { useState } from 'react';
import { Calendar, Users, CheckCircle, Clock } from 'lucide-react';

export function ProjectManagement() {
  const [projects, setProjects] = useState([
    {
      id: '1',
      name: 'Website Redesign',
      status: 'In Progress',
      team: ['Chinmay Pingle', 'Pranjali Bakare'],
      deadline: '2024-04-15',
      progress: 65,
      tasks: 12,
      completedTasks: 8
    },
    {
      id: '2',
      name: 'Mobile App Development',
      status: 'Planning',
      team: ['Disha Raidas', 'Chinmay Pingle'],
      deadline: '2024-05-01',
      progress: 25,
      tasks: 20,
      completedTasks: 5
    },
    {
      id: '3',
      name: 'Data Analysis Report',
      status: 'Completed',
      team: ['Pranjali Bakare', 'Disha Raidas'],
      deadline: '2024-03-31',
      progress: 100,
      tasks: 15,
      completedTasks: 15
    },
    {
      id: '4',
      name: 'Presentation Slides',
      status: 'In Progress',
      team: ['Chinmay Pingle', 'Pranjali Bakare'],
      deadline: '2024-04-20',
      progress: 50,
      tasks: 10,
      completedTasks: 3 
    }
  ]);

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Project Management</h1>
        <button className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700">
          New Project
        </button>
      </div>

      <div className="grid gap-6">
        {projects.map(project => (
          <div key={project.id} className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h2 className="text-xl font-semibold text-gray-800">{project.name}</h2>
                <span className="inline-block px-2 py-1 text-sm rounded-full bg-blue-100 text-blue-800 mt-2">
                  {project.status}
                </span>
              </div>
              <div className="text-right">
                <div className="flex items-center text-sm text-gray-600 mb-2">
                  <Calendar className="w-4 h-4 mr-2" />
                  Due: {new Date(project.deadline).toLocaleDateString()}
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <CheckCircle className="w-4 h-4 mr-2" />
                  {project.completedTasks}/{project.tasks} Tasks
                </div>
              </div>
            </div>

            <div className="mb-4">
              <div className="flex justify-between text-sm text-gray-600 mb-1">
                <span>Progress</span>
                <span>{project.progress}%</span>
              </div>
              <div className="h-2 bg-gray-200 rounded-full">
                <div 
                  className="h-2 bg-indigo-500 rounded-full"
                  style={{ width: `${project.progress}%` }}
                />
              </div>
            </div>

            <div className="flex items-center">
              <Users className="w-4 h-4 text-gray-500 mr-2" />
              <div className="flex -space-x-2">
                {project.team.map((member, index) => (
                  <div
                    key={index}
                    className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-xs font-medium"
                    title={member}
                  >
                    {member.split(' ').map(n => n[0]).join('')}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}