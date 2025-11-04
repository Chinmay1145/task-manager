import React from 'react';
import { Bell, Clock } from 'lucide-react'; // Icons from lucide-react

export function Notifications() {
  const notifications = [
    { id: 1, title: 'New task assigned to you', time: '2h ago', type: 'task' },
    { id: 2, title: 'Project deadline updated', time: '1d ago', type: 'deadline' },
    { id: 3, title: 'You’ve been added to “Team Alpha”', time: '3d ago', type: 'team' },
  ];

  return (
    <div className="p-6 bg-gradient-to-br from-indigo-50 to-white rounded-xl shadow-lg border border-gray-200">
      {/* Header Section */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-indigo-700 flex items-center gap-2">
            <Bell className="w-7 h-7 text-indigo-600" />
            Notifications
          </h1>
          <p className="text-gray-600 text-sm mt-1">
            Stay up to date with recent activity and updates.
          </p>
        </div>
        <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-all duration-200 shadow-md">
          Mark all as read
        </button>
      </div>

      {/* Notifications List */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-100">
        {notifications.length === 0 ? (
          <div className="p-10 text-center text-gray-500 italic">
            🎉 You’re all caught up! No new notifications.
          </div>
        ) : (
          <ul className="divide-y divide-gray-100">
            {notifications.map((n) => (
              <li
                key={n.id}
                className="p-4 flex items-center justify-between hover:bg-indigo-50 transition-all duration-150"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 flex items-center justify-center rounded-full ${
                      n.type === 'task'
                        ? 'bg-indigo-100 text-indigo-600'
                        : n.type === 'deadline'
                        ? 'bg-rose-100 text-rose-600'
                        : 'bg-emerald-100 text-emerald-600'
                    }`}
                  >
                    <Bell className="w-5 h-5" />
                  </div>
                  <span className="text-gray-800 font-medium">{n.title}</span>
                </div>

                <div className="flex items-center text-gray-500 text-sm gap-1">
                  <Clock className="w-4 h-4" />
                  {n.time}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
