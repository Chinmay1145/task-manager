import { useState } from 'react';

export function Help() {
  const faqs = [
    { q: 'How do I create a new project?', a: 'Go to Projects and click New project. You can add members, set due dates, and choose a template.' },
    { q: 'How do I invite my team?', a: 'Open Settings → Team and enter email addresses. Invited users will receive an email to join.' },
    { q: 'How do I track time?', a: 'Use the Time Tracking page to start/stop timers on tasks or log time manually.' },
    { q: 'Can I export reports?', a: 'Yes. Visit Reports to export CSV or PDF summaries by project, assignee, and date range.' },
  ];

  const [query, setQuery] = useState('');
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const filtered = faqs.filter(f =>
    f.q.toLowerCase().includes(query.toLowerCase()) ||
    f.a.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Help center</h1>
        <p className="text-gray-600">Find answers and get support.</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left: Search + FAQs */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-lg shadow p-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">Search help</label>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Type a question..."
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="bg-white rounded-lg shadow">
            <div className="border-b px-6 py-4">
              <h2 className="font-semibold text-gray-900">Frequently asked questions</h2>
              <p className="text-sm text-gray-600">Quick answers to common questions.</p>
            </div>
            <ul className="divide-y">
              {filtered.length === 0 && (
                <li className="p-6 text-sm text-gray-500">No results. Try different keywords.</li>
              )}
              {filtered.map((f) => {
                const idx = faqs.indexOf(f);
                const isOpen = openIdx === idx;
                return (
                  <li key={f.q}>
                    <button
                      className="w-full text-left px-6 py-4 flex items-center justify-between hover:bg-gray-50"
                      onClick={() => setOpenIdx(isOpen ? null : idx)}
                    >
                      <span className="font-medium text-gray-900">{f.q}</span>
                      <span className="text-gray-400">{isOpen ? '−' : '+'}</span>
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-4 text-gray-700 text-sm">{f.a}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Right: Resources & Contact */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="font-semibold text-gray-900 mb-2">Getting started</h2>
            <ul className="list-disc pl-5 text-sm text-gray-700 space-y-1">
              <li><a className="text-indigo-600 hover:underline" href="#">Create your first project</a></li>
              <li><a className="text-indigo-600 hover:underline" href="#">Invite teammates</a></li>
              <li><a className="text-indigo-600 hover:underline" href="#">Use templates</a></li>
            </ul>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="font-semibold text-gray-900 mb-2">Keyboard shortcuts</h2>
            <div className="grid grid-cols-2 gap-2 text-sm text-gray-700">
              <div className="flex items-center justify-between bg-gray-50 rounded px-3 py-2"><span>New task</span><kbd className="text-xs">N</kbd></div>
              <div className="flex items-center justify-between bg-gray-50 rounded px-3 py-2"><span>Search</span><kbd className="text-xs">/</kbd></div>
              <div className="flex items-center justify-between bg-gray-50 rounded px-3 py-2"><span>Open help</span><kbd className="text-xs">?</kbd></div>
              <div className="flex items-center justify-between bg-gray-50 rounded px-3 py-2"><span>Save</span><kbd className="text-xs">Ctrl/Cmd + S</kbd></div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="font-semibold text-gray-900 mb-2">Contact support</h2>
            <p className="text-gray-700 text-sm mb-3">Email <span className="font-medium">support@taskmaster.app</span>. We usually reply within 1 business day.</p>
            <a href="#" className="inline-block bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700">Open a ticket</a>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="font-semibold text-gray-900 mb-2">System status</h2>
            <p className="text-gray-700 text-sm">All systems operational.</p>
          </div>
        </div>
      </div>
    </div>
  );
}


