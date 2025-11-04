import React, { useMemo, useState } from 'react';
import { BarChart, PieChart, LineChart, Download, Calendar, Filter } from 'lucide-react';
import { LineSpark, Donut } from './StatsCharts';

export function Reports() {
  const [reportType, setReportType] = useState('performance');
  const [dateRange, setDateRange] = useState('week');
  const [projectFilter, setProjectFilter] = useState('all');

  const performanceData = {
    taskCompletion: [
      { name: 'Completed', value: 68, color: 'bg-green-500' },
      { name: 'In Progress', value: 23, color: 'bg-yellow-500' },
      { name: 'Pending', value: 9, color: 'bg-red-500' }
    ],
    timeTracking: [
      { day: 'Mon', hours: 7.5 },
      { day: 'Tue', hours: 8 },
      { day: 'Wed', hours: 6.5 },
      { day: 'Thu', hours: 8 },
      { day: 'Fri', hours: 7 }
    ],
    projectProgress: [
      { project: 'Website Redesign', progress: 75 },
      { project: 'Mobile App', progress: 45 },
      { project: 'Database Migration', progress: 90 },
      { project: 'API Integration', progress: 60 }
    ]
  };

  const summary = useMemo(() => {
    const completed = performanceData.taskCompletion.find(x => x.name === 'Completed')?.value || 0;
    const inProgress = performanceData.taskCompletion.find(x => x.name === 'In Progress')?.value || 0;
    const pending = performanceData.taskCompletion.find(x => x.name === 'Pending')?.value || 0;
    const avgHours = Math.round((performanceData.timeTracking.reduce((s, d) => s + d.hours, 0) / performanceData.timeTracking.length) * 10) / 10;
    const avgProgress = Math.round((performanceData.projectProgress.reduce((s, p) => s + p.progress, 0) / performanceData.projectProgress.length));
    return { completed, inProgress, pending, avgHours, avgProgress };
  }, [performanceData]);

  const velocity = useMemo(() => [9, 12, 11, 13, 15, 14, 17, 16, 18, 20, 19, 22], []);

  const exportCsv = () => {
    const rows = [
      ['Section','Metric','Value'],
      ['Tasks','Completed %', summary.completed],
      ['Tasks','In Progress %', summary.inProgress],
      ['Tasks','Pending %', summary.pending],
      ['Time','Avg Hours/Day', summary.avgHours],
      ...performanceData.timeTracking.map(d => ['Time','Hours ' + d.day, d.hours]),
      ...performanceData.projectProgress.map(p => ['Project','Progress ' + p.project, p.progress])
    ];
    const csv = rows.map(r => r.map(String).map(s => '"' + s.replace(/"/g, '""') + '"').join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `report_${reportType}_${dateRange}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Reports</h1>
        <div className="flex gap-3 flex-wrap items-center justify-end">
          <select
            className="border rounded-md px-3 py-2 text-gray-700"
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
          >
            <option value="week">Last Week</option>
            <option value="month">Last Month</option>
            <option value="quarter">Last Quarter</option>
            <option value="year">Last Year</option>
          </select>
          <select
            className="border rounded-md px-3 py-2 text-gray-700"
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
          >
            <option value="all">All projects</option>
            <option value="Website Redesign">Website Redesign</option>
            <option value="Mobile App">Mobile App</option>
            <option value="Database Migration">Database Migration</option>
            <option value="API Integration">API Integration</option>
          </select>
          <select
            className="border rounded-md px-3 py-2 text-gray-700"
            value={reportType}
            onChange={(e) => setReportType(e.target.value)}
          >
            <option value="performance">Performance Report</option>
            <option value="time">Time Tracking Report</option>
            <option value="tasks">Task Completion Report</option>
          </select>
          <button onClick={exportCsv} className="flex items-center bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700">
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </button>
        </div>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-700">Task Completion</h3>
            <span className="text-2xl font-bold text-green-600">{summary.completed}%</span>
          </div>
          <div className="space-y-2">
            {performanceData.taskCompletion.map(item => (
              <div key={item.name} className="flex items-center">
                <div className={`w-2 h-2 rounded-full ${item.color} mr-2`}></div>
                <span className="text-sm text-gray-600 flex-1">{item.name}</span>
                <span className="text-sm font-medium">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-700">Average Time</h3>
            <span className="text-2xl font-bold text-blue-600">{summary.avgHours}h</span>
          </div>
          <div className="space-y-2">
            {performanceData.timeTracking.map(item => (
              <div key={item.day} className="flex items-center">
                <span className="text-sm text-gray-600 flex-1">{item.day}</span>
                <div className="w-32 h-2 bg-gray-200 rounded-full">
                  <div 
                    className="h-2 bg-blue-500 rounded-full"
                    style={{ width: `${(item.hours / 8) * 100}%` }}
                  ></div>
                </div>
                <span className="text-sm font-medium ml-2">{item.hours}h</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-700">Project Progress</h3>
            <Filter className="w-5 h-5 text-gray-400" />
          </div>
          <div className="space-y-3">
            {performanceData.projectProgress
              .filter(p => projectFilter === 'all' ? true : p.project === projectFilter)
              .map(project => (
              <div key={project.project} className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">{project.project}</span>
                  <span className="font-medium">{project.progress}%</span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full">
                  <div 
                    className="h-2 bg-indigo-500 rounded-full"
                    style={{ width: `${project.progress}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold text-gray-800">Task Distribution</h2>
            <Donut value={summary.completed} />
          </div>
          <p className="text-sm text-gray-600">Completed tasks share for the selected period.</p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6 lg:col-span-2">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-gray-800">Velocity</h2>
            <div className="flex items-center space-x-2 text-sm text-gray-500">
              <Calendar className="w-4 h-4" />
              <span>Last {dateRange === 'week' ? '12 sprints' : 'periods'}</span>
            </div>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <LineSpark values={velocity} width={500} height={120} />
          </div>
        </div>
      </div>
    </div>
  );
}