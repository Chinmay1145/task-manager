import React from 'react';

export function Calendar() {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const today = new Date().getDate();

  return (
    <div className="p-6 bg-gradient-to-br from-indigo-50 to-white rounded-xl shadow-lg border border-gray-200">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-indigo-700 mb-1">Calendar</h1>
          <p className="text-gray-600 text-sm">
            Stay on top of your tasks, events, and milestones.
          </p>
        </div>
        <button className="mt-4 md:mt-0 bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-all duration-200 shadow-md">
          + Add Event
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-100">
        {/* Weekday Headers */}
        <div className="grid grid-cols-7 text-center mb-2">
          {days.map((d) => (
            <div
              key={d}
              className="text-sm font-semibold text-indigo-500 uppercase tracking-wide"
            >
              {d}
            </div>
          ))}
        </div>

        {/* Calendar Days */}
        <div className="grid grid-cols-7 gap-2">
          {Array.from({ length: 35 }).map((_, i) => {
            const date = i - 2; // adjust start offset for demo
            const isToday = date === today;

            return (
              <div
                key={i}
                className={`h-20 flex flex-col items-center justify-center rounded-lg border border-gray-200 transition-all duration-200 ${
                  isToday
                    ? 'bg-indigo-100 border-indigo-400 text-indigo-700 font-semibold'
                    : 'bg-white hover:bg-indigo-50 text-gray-600'
                }`}
              >
                <span className="text-sm">{date > 0 && date <= 31 ? date : ''}</span>

                {isToday && (
                  <span className="mt-1 text-[10px] bg-indigo-500 text-white px-2 py-[1px] rounded-full">
                    Today
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
