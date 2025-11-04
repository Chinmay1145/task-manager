import React, { useMemo, useState } from 'react';
import { Clock, CheckCircle, AlertTriangle, Calendar, Target, Award, TrendingUp, Download } from 'lucide-react';

export function EmployeeStats() {
  const [query, setQuery] = useState('');
  const [role, setRole] = useState<'all'|'Developer'|'Designer'>('all');
  const [sortBy, setSortBy] = useState<'completed'|'efficiency'|'rating'>('completed');
  const [sortDir, setSortDir] = useState<'asc'|'desc'>('desc');

  const employees = [
    {
      id: '1',
      name: 'Chinmay Pingle',
      role: 'Developer',
      completedTasks: 25,
      inProgressTasks: 5,
      averageCompletion: 3,
      skills: ['React', 'TypeScript', 'Node.js'],
      projectsCompleted: 8,
      attendance: 95,
      efficiency: 88,
      lastMonthTasks: 12,
      currentMonthTasks: 18,
      rating: 4.5
    },
    {
      id: '2',
      name: 'pranjali bakare',
      role: 'Designer',
      completedTasks: 12,
      inProgressTasks: 2,
      averageCompletion: 1.8,
      skills: ['UI/UX', 'Figma', 'Adobe XD'],
      projectsCompleted: 6,
      attendance: 92,
      efficiency: 85,
      lastMonthTasks: 10,
      currentMonthTasks: 14,
      rating: 4.2
    },
    {
      id: '3',
      name: 'Disha Raidas',
      role: 'Developer',
      completedTasks: 18,
      inProgressTasks: 1,
      averageCompletion: 2.0,
      skills: ['Vue', 'JavaScript', 'Next'],
      projectsCompleted: 10,
      attendance: 90,
      efficiency: 87,
      lastMonthTasks: 14,
      currentMonthTasks: 20,
      rating: 4.7
    },
    {
      id: '4',
      name: 'Rudraksha Sahare',
      role: 'Developer',
      completedTasks: 16,
      inProgressTasks: 1,
      averageCompletion: 2.2,
      skills: ['React', 'TypeScript', 'Node.js'],
      projectsCompleted: 9,
      attendance: 91,
      efficiency: 89,
      lastMonthTasks: 15,
      currentMonthTasks: 22,
      rating: 4.6
    }
  ];

  const filtered = useMemo(() => {
    let list = employees.filter(e =>
      (role === 'all' || e.role === role) &&
      (e.name.toLowerCase().includes(query.toLowerCase()) || e.skills.join(' ').toLowerCase().includes(query.toLowerCase()))
    );
    const key = sortBy;
    list.sort((a, b) => {
      const va = key === 'completed' ? a.completedTasks : key === 'efficiency' ? a.efficiency : a.rating;
      const vb = key === 'completed' ? b.completedTasks : key === 'efficiency' ? b.efficiency : b.rating;
      return sortDir === 'asc' ? va - vb : vb - va;
    });
    return list;
  }, [employees, query, role, sortBy, sortDir]);

  const summary = useMemo(() => {
    const count = filtered.length || 1;
    const totalCompleted = filtered.reduce((s, e) => s + e.completedTasks, 0);
    const avgEfficiency = Math.round(filtered.reduce((s, e) => s + e.efficiency, 0) / count);
    const avgRating = Math.round((filtered.reduce((s, e) => s + e.rating, 0) / count) * 10) / 10;
    return { totalCompleted, avgEfficiency, avgRating, count: filtered.length };
  }, [filtered]);

  const downloadCsv = () => {
    const rows = [['Name','Role','Completed','In Progress','Efficiency','Rating','Skills'], ...filtered.map(e => [e.name, e.role, e.completedTasks, e.inProgressTasks, e.efficiency, e.rating, e.skills.join(' | ')])];
    const csv = rows.map(r => r.map(String).map(s => '"' + s.replace(/"/g, '""') + '"').join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'employee-stats.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="flex items-start justify-between mb-6 gap-3 flex-wrap">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Employee Statistics</h1>
          <p className="text-gray-600">Track productivity and performance across your team.</p>
        </div>
        <button onClick={downloadCsv} className="inline-flex items-center bg-indigo-600 text-white px-3 py-2 rounded-md hover:bg-indigo-700">
          <Download className="w-4 h-4 mr-2" /> Export CSV
        </button>
      </div>

      {/* Controls */}
      <div className="bg-white rounded-lg shadow p-4 mb-6 grid grid-cols-1 md:grid-cols-4 gap-3">
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">Search</label>
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by name or skill" className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
          <select value={role} onChange={(e) => setRole(e.target.value as any)} className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500">
            <option value="all">All</option>
            <option value="Developer">Developer</option>
            <option value="Designer">Designer</option>
          </select>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Sort by</label>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value as any)} className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500">
              <option value="completed">Completed</option>
              <option value="efficiency">Efficiency</option>
              <option value="rating">Rating</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Direction</label>
            <select value={sortDir} onChange={(e) => setSortDir(e.target.value as any)} className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500">
              <option value="desc">Desc</option>
              <option value="asc">Asc</option>
            </select>
          </div>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <SummaryCard icon={<CheckCircle className="w-5 h-5 text-green-600" />} label="Total completed" value={summary.totalCompleted} />
        <SummaryCard icon={<TrendingUp className="w-5 h-5 text-indigo-600" />} label="Avg efficiency" value={`${summary.avgEfficiency}%`} />
        <SummaryCard icon={<Award className="w-5 h-5 text-yellow-500" />} label="Avg rating" value={`${summary.avgRating}/5`} />
      </div>

      <div className="grid grid-cols-1 gap-8">
        {filtered.map((employee) => (
          <div key={employee.id} className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="p-6">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-xl font-semibold text-gray-800">{employee.name}</h2>
                  <p className="text-gray-600">{employee.role}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {employee.skills.map((skill) => (
                    <span 
                      key={skill}
                      className="px-3 py-1 bg-indigo-100 text-indigo-800 text-xs font-medium rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <Stat
                  icon={<CheckCircle className="w-5 h-5 text-green-500" />}
                  label="Completed Tasks"
                  value={employee.completedTasks}
                />
                <Stat
                  icon={<AlertTriangle className="w-5 h-5 text-yellow-500" />}
                  label="In Progress"
                  value={employee.inProgressTasks}
                />
                <Stat
                  icon={<Clock className="w-5 h-5 text-blue-500" />}
                  label="Avg. Completion Days"
                  value={employee.averageCompletion}
                />
                <Stat
                  icon={<Target className="w-5 h-5 text-purple-500" />}
                  label="Projects Completed"
                  value={employee.projectsCompleted}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="space-y-4">
                  <h3 className="text-sm font-medium text-gray-700">Monthly Task Progress</h3>
                  <div className="flex items-center justify-between text-sm">
                    <span>Last Month: {employee.lastMonthTasks} tasks</span>
                    <span>Current Month: {employee.currentMonthTasks} tasks</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full">
                    <div 
                      className="h-2 bg-indigo-500 rounded-full"
                      style={{ 
                        width: `${(employee.currentMonthTasks / (employee.lastMonthTasks + employee.currentMonthTasks)) * 100}%` 
                      }}
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-sm font-medium text-gray-700">Performance Metrics</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 text-gray-500 mr-2" />
                      <span className="text-sm">Attendance: {employee.attendance}%</span>
                    </div>
                    <div className="flex items-center">
                      <TrendingUp className="w-4 h-4 text-gray-500 mr-2" />
                      <span className="text-sm">Efficiency: {employee.efficiency}%</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center">
                  <Award className="w-5 h-5 text-yellow-500 mr-2" />
                  <span className="text-sm font-medium">Performance Rating</span>
                </div>
                <div className="flex items-center">
                  <div className="flex">
                    {[...Array(5)].map((_, index) => (
                      <span
                        key={index}
                        className={`w-4 h-4 ${
                          index < Math.floor(employee.rating)
                            ? 'text-yellow-400'
                            : 'text-gray-300'
                        }`}
                      >
                        ★
                      </span>
                    ))}
                  </div>
                  <span className="ml-2 text-sm font-semibold">{employee.rating}/5</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SummaryCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: React.ReactNode; }) {
  return (
    <div className="bg-white rounded-lg shadow p-4 flex items-center justify-between">
      <div>
        <div className="text-sm text-gray-600">{label}</div>
        <div className="text-2xl font-semibold text-gray-800">{value}</div>
      </div>
      <div className="p-2 bg-gray-50 rounded">{icon}</div>
    </div>
  );
}

function Stat({ 
  icon, 
  label, 
  value 
}: { 
  icon: React.ReactNode; 
  label: string; 
  value: number;
}) {
  return (
    <div className="text-center">
      <div className="flex justify-center mb-2">{icon}</div>
      <div className="text-2xl font-semibold text-gray-800">{value}</div>
      <div className="text-sm text-gray-600">{label}</div>
    </div>
  );
}