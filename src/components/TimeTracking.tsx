import React, { useState } from 'react';
import { Play, Pause, StopCircle, Clock } from 'lucide-react';
import { format } from 'date-fns';

export function TimeTracking() {
  const [timer, setTimer] = useState({
    isRunning: false,
    startTime: 0,
    elapsedTime: 0
  });

  const [selectedTask, setSelectedTask] = useState('');
  const [timeEntries, setTimeEntries] = useState<Array<{
    taskId: string;
    startTime: Date;
    endTime: Date;
    duration: number;
  }>>([]);

  const formatTime = (ms: number) => {
    const seconds = Math.floor((ms / 1000) % 60);
    const minutes = Math.floor((ms / 1000 / 60) % 60);
    const hours = Math.floor(ms / 1000 / 60 / 60);

    return `${hours.toString().padStart(2, '0')}:${minutes
      .toString()
      .padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  const startTimer = () => {
    if (!selectedTask) return;
    
    setTimer({
      isRunning: true,
      startTime: Date.now() - timer.elapsedTime,
      elapsedTime: timer.elapsedTime
    });
  };

  const pauseTimer = () => {
    setTimer({
      ...timer,
      isRunning: false,
      elapsedTime: Date.now() - timer.startTime
    });
  };

  const stopTimer = () => {
    if (!selectedTask) return;

    const endTime = new Date();
    const startTime = new Date(Date.now() - timer.elapsedTime);
    
    setTimeEntries([
      ...timeEntries,
      {
        taskId: selectedTask,
        startTime,
        endTime,
        duration: timer.elapsedTime
      }
    ]);

    setTimer({
      isRunning: false,
      startTime: 0,
      elapsedTime: 0
    });
  };

  // Update timer
  React.useEffect(() => {
    let intervalId: number;

    if (timer.isRunning) {
      intervalId = window.setInterval(() => {
        setTimer(prevTimer => ({
          ...prevTimer,
          elapsedTime: Date.now() - prevTimer.startTime
        }));
      }, 10);
    }

    return () => clearInterval(intervalId);
  }, [timer.isRunning]);

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Time Tracking</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-6">Track Time</h2>

          <div className="space-y-6">
            <div>
              <label htmlFor="task" className="block text-sm font-medium text-gray-700">
                Select Task
              </label>
              <select
                id="task"
                value={selectedTask}
                onChange={(e) => setSelectedTask(e.target.value)}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              >
                <option value="">Select a task...</option>
                <option value="task1">Task 1</option>
                <option value="task2">Task 2</option>
                <option value="task3">Task 3</option>
              </select>
            </div>

            <div className="text-center">
              <div className="text-4xl font-mono mb-6">
                {formatTime(timer.elapsedTime)}
              </div>

              <div className="flex justify-center space-x-4">
                {!timer.isRunning ? (
                  <button
                    onClick={startTimer}
                    disabled={!selectedTask}
                    className="flex items-center px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-50"
                  >
                    <Play className="w-5 h-5 mr-2" />
                    Start
                  </button>
                ) : (
                  <button
                    onClick={pauseTimer}
                    className="flex items-center px-4 py-2 bg-yellow-600 text-white rounded-md hover:bg-yellow-700"
                  >
                    <Pause className="w-5 h-5 mr-2" />
                    Pause
                  </button>
                )}
                <button
                  onClick={stopTimer}
                  disabled={!timer.elapsedTime}
                  className="flex items-center px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 disabled:opacity-50"
                >
                  <StopCircle className="w-5 h-5 mr-2" />
                  Stop
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-6">Time Entries</h2>

          <div className="space-y-4">
            {timeEntries.map((entry, index) => (
              <div key={index} className="border-b border-gray-200 pb-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-800">Task {entry.taskId}</p>
                    <p className="text-sm text-gray-600">
                      {format(entry.startTime, 'MMM d, yyyy HH:mm')} - 
                      {format(entry.endTime, 'HH:mm')}
                    </p>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Clock className="w-4 h-4 mr-2" />
                    {formatTime(entry.duration)}
                  </div>
                </div>
              </div>
            ))}

            {timeEntries.length === 0 && (
              <p className="text-center text-gray-600">No time entries yet</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}