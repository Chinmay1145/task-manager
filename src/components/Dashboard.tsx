import { useEffect, useMemo, useState } from 'react';
import { BarChart, Users, CheckSquare, Clock, Plus, FolderKanban, FileText, ListChecks } from 'lucide-react';
import { Link } from 'react-router-dom';
import { LineSpark, Donut } from './StatsCharts';

export function Dashboard() {
  const [isLoading, setIsLoading] = useState(true);
  const user = useMemo(() => {
    try {
      const raw = localStorage.getItem('user');
      return raw ? (JSON.parse(raw) as { name?: string }) : {};
    } catch {
      return {};
    }
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setIsLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  const stats = [
    {
      title: 'Total Tasks',
      value: '24',
      icon: <CheckSquare className="w-6 h-6 text-blue-500" />,
      change: '+12%',
      changeType: 'positive'
    },
    {
      title: 'Active Employees',
      value: '8',
      icon: <Users className="w-6 h-6 text-green-500" />,
      change: '+2',
      changeType: 'positive'
    },
    {
      title: 'Average Completion Time',
      value: '2.5 days',
      icon: <Clock className="w-6 h-6 text-yellow-500" />,
      change: '-8%',
      changeType: 'positive'
    },
    {
      title: 'Completion Rate',
      value: '94%',
      icon: <BarChart className="w-6 h-6 text-purple-500" />,
      change: '+6%',
      changeType: 'positive'
    }
  ];

  const recentTasks = [
    {
      id: '1',
      title: 'Update User Interface',
      assignee: 'Chinmay pingle',
      status: 'In Progress',
      dueDate: '2024-03-25'
    },
    {
      id: '2',
      title: 'Database Optimization',
      assignee: 'pranjali bakare',
      status: 'Completed',
      dueDate: '2024-03-22'
    },
    {
      id: '3',
      title: 'API Documentation',
      assignee: 'Disha Raidas',
      status: 'To Do',
      dueDate: '2024-03-28'
    },
    {
      id: '4',
      title: 'Code Review',
      assignee: 'Pranjali Bakare',
      status: 'In Progress',
      dueDate: '2024-03-27'
    },
    {
      id: '5',
      title: 'UI/UX Design Review',
      assignee: 'Chinmay pingle',
      status: 'Completed',
      dueDate: '2024-03-29'
    }
  ];

  const upcoming = useMemo(() => {
    const now = new Date();
    return recentTasks
      .map(t => ({ ...t, daysLeft: Math.ceil((new Date(t.dueDate).getTime() - now.getTime()) / (1000 * 60 * 60 * 24)) }))
      .filter(t => t.daysLeft >= 0)
      .sort((a, b) => a.daysLeft - b.daysLeft)
      .slice(0, 5);
  }, [recentTasks]);

  const activity = [
    { id: 'a1', text: 'Chinmay completed "UI/UX Design Review"', time: '2h ago' },
    { id: 'a2', text: 'Pranjali moved "Code Review" to In Progress', time: '5h ago' },
    { id: 'a3', text: 'Disha created task "API Documentation"', time: '1d ago' }
  ];

  const velocity = [9, 12, 11, 13, 15, 14, 17, 16, 18, 20, 19, 22];
  const completion = 78;

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Welcome{user?.name ? `, ${user.name}` : ''}</h1>
        <p className="text-gray-600 mt-1">Here’s what’s happening with your work today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => (
          <div key={stat.title} className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 rounded-lg bg-gray-50">{stat.icon}</div>
              <span className={`text-sm font-medium ${
                stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
              }`}>
                {stat.change}
              </span>
            </div>
            <h2 className="text-2xl font-bold text-gray-900">{stat.value}</h2>
            <p className="text-gray-600">{stat.title}</p>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Quick actions</h2>
        <div className="flex flex-wrap gap-3">
          <Link to="/projects" className="inline-flex items-center px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700">
            <Plus className="w-4 h-4 mr-2" /> New project
          </Link>
          <Link to="/templates" className="inline-flex items-center px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50">
            <FileText className="w-4 h-4 mr-2" /> Browse templates
          </Link>
          <Link to="/task-completion" className="inline-flex items-center px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50">
            <ListChecks className="w-4 h-4 mr-2" /> Update tasks
          </Link>
          <Link to="/projects" className="inline-flex items-center px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50">
            <FolderKanban className="w-4 h-4 mr-2" /> View boards
          </Link>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Recent Tasks */}
        <div className="lg:col-span-2 bg-white rounded-lg shadow-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-800">Recent tasks</h2>
            <Link to="/projects" className="text-sm text-indigo-600 hover:underline">View all</Link>
          </div>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="border-b border-gray-200">
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Task</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Assignee</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Due Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {recentTasks.map((task) => (
                <tr key={task.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{task.title}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{task.assignee}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      task.status === 'Completed' 
                        ? 'bg-green-100 text-green-800'
                        : task.status === 'In Progress'
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {task.status}
                    </span>
                  </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{new Date(task.dueDate).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

        {/* Sidebar widgets */}
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="font-semibold text-gray-800 mb-4">Team velocity</h3>
            <LineSpark values={velocity} />
            <p className="text-xs text-gray-500 mt-2">Completed tasks per sprint</p>
          </div>

          <div className="bg-white rounded-lg shadow p-6 flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-gray-800">Completion</h3>
              <p className="text-sm text-gray-500">All tasks</p>
            </div>
            <Donut value={completion} />
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="font-semibold text-gray-800 mb-4">Upcoming deadlines</h3>
            <ul className="space-y-3">
              {upcoming.length === 0 && (
                <li className="text-sm text-gray-500">No upcoming deadlines.</li>
              )}
              {upcoming.map(item => (
                <li key={item.id} className="flex items-center justify-between">
                  <span className="text-sm text-gray-800">{item.title}</span>
                  <span className="text-xs text-gray-500">{item.daysLeft}d</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="font-semibold text-gray-800 mb-4">Team activity</h3>
            <ul className="space-y-3">
              {activity.map(a => (
                <li key={a.id} className="flex items-center justify-between">
                  <span className="text-sm text-gray-800">{a.text}</span>
                  <span className="text-xs text-gray-500">{a.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {isLoading && (
        <div className="fixed inset-0 bg-white/50 backdrop-blur-sm flex items-center justify-center">
          <div className="animate-pulse text-gray-600">Loading dashboard…</div>
        </div>
      )}
    </div>
  );
}