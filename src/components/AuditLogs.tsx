import React, { useMemo, useState } from 'react';
import { Download } from 'lucide-react';

export function AuditLogs() {
  const [query, setQuery] = useState('');
  const [severity, setSeverity] = useState<'all' | 'info' | 'warning' | 'critical'>('all');
  const [page, setPage] = useState(1);
  const pageSize = 8;

  const logs = [
    { id: 1, actor: 'You', action: 'Updated task status', time: '2025-11-04T10:21:00Z', level: 'info' },
    { id: 2, actor: 'Alex', action: 'Created project', time: '2025-11-04T08:05:00Z', level: 'info' },
    { id: 3, actor: 'System', action: 'Password reset requested', time: '2025-11-03T18:12:00Z', level: 'warning' },
    { id: 4, actor: 'Priya', action: 'Deleted task', time: '2025-11-03T16:44:00Z', level: 'critical' },
    { id: 5, actor: 'You', action: 'Added comment', time: '2025-11-03T12:01:00Z', level: 'info' },
    { id: 6, actor: 'Alex', action: 'Changed project due date', time: '2025-11-02T15:30:00Z', level: 'warning' },
    { id: 7, actor: 'System', action: 'Two-factor enabled', time: '2025-11-02T09:00:00Z', level: 'info' },
    { id: 8, actor: 'Disha', action: 'Updated permissions', time: '2025-11-01T14:10:00Z', level: 'critical' },
    { id: 9, actor: 'Rahul', action: 'Created task', time: '2025-10-31T10:00:00Z', level: 'info' },
    { id: 10, actor: 'System', action: 'Failed login attempt', time: '2025-10-31T07:45:00Z', level: 'warning' },
  ] as { id: number; actor: string; action: string; time: string; level: 'info'|'warning'|'critical' }[];

  const filtered = useMemo(() => {
    return logs
      .filter(l => severity === 'all' ? true : l.level === severity)
      .filter(l =>
        l.actor.toLowerCase().includes(query.toLowerCase()) ||
        l.action.toLowerCase().includes(query.toLowerCase())
      )
      .sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime());
  }, [logs, query, severity]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const pageClamped = Math.min(page, totalPages);
  const visible = filtered.slice((pageClamped - 1) * pageSize, pageClamped * pageSize);

  const formatTime = (iso: string) => {
    const d = new Date(iso);
    return d.toLocaleString();
  };

  const levelPill = (lvl: 'info'|'warning'|'critical') => (
    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
      lvl === 'critical' ? 'bg-red-100 text-red-700' : lvl === 'warning' ? 'bg-yellow-100 text-yellow-700' : 'bg-blue-100 text-blue-700'
    }`}>{lvl}</span>
  );

  const downloadCsv = () => {
    const rows = [['ID','Actor','Action','Time','Level'], ...filtered.map(l => [l.id, l.actor, l.action, new Date(l.time).toISOString(), l.level])];
    const csv = rows.map(r => r.map(String).map(s => '"' + s.replace(/"/g, '""') + '"').join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'audit-logs.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Audit logs</h1>
        <p className="text-gray-600">Track important changes across your workspace.</p>
      </div>
      <div className="bg-white rounded-lg shadow mb-4 p-4 flex flex-col md:flex-row md:items-end md:justify-between gap-3">
        <div className="w-full md:max-w-sm">
          <label className="block text-sm font-medium text-gray-700 mb-1">Search</label>
          <input
            value={query}
            onChange={(e) => { setPage(1); setQuery(e.target.value); }}
            placeholder="Search by actor or action"
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <div className="flex items-end gap-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Severity</label>
            <select
              value={severity}
              onChange={(e) => { setPage(1); setSeverity(e.target.value as any); }}
              className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="all">All</option>
              <option value="info">Info</option>
              <option value="warning">Warning</option>
              <option value="critical">Critical</option>
            </select>
          </div>
          <button onClick={downloadCsv} className="inline-flex items-center bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700">
            <Download className="w-4 h-4 mr-2" /> Export CSV
          </button>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left text-sm font-medium text-gray-600 px-4 py-2">Actor</th>
              <th className="text-left text-sm font-medium text-gray-600 px-4 py-2">Action</th>
              <th className="text-left text-sm font-medium text-gray-600 px-4 py-2">Time</th>
              <th className="text-left text-sm font-medium text-gray-600 px-4 py-2">Level</th>
            </tr>
          </thead>
          <tbody>
            {visible.map(l => (
              <tr key={l.id} className="border-t">
                <td className="px-4 py-2 text-gray-800">{l.actor}</td>
                <td className="px-4 py-2 text-gray-800">{l.action}</td>
                <td className="px-4 py-2 text-gray-500">{formatTime(l.time)}</td>
                <td className="px-4 py-2">{levelPill(l.level)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between mt-4">
        <p className="text-sm text-gray-600">Page {pageClamped} of {totalPages}</p>
        <div className="space-x-2">
          <button
            className="px-3 py-1 border rounded disabled:opacity-50"
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={pageClamped === 1}
          >Previous</button>
          <button
            className="px-3 py-1 border rounded disabled:opacity-50"
            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
            disabled={pageClamped === totalPages}
          >Next</button>
        </div>
      </div>
    </div>
  );
}


