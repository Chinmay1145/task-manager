import { useMemo, useState } from 'react';
import { CreditCard, Download } from 'lucide-react';

export function Billing() {
  const [plan, setPlan] = useState<'free'|'pro'|'business'>('pro');
  const [seats, setSeats] = useState(8);
  const [nameOnCard, setNameOnCard] = useState('Admin User');
  const [cardNumber, setCardNumber] = useState('4242 4242 4242 4242');
  const [expiry, setExpiry] = useState('12/27');
  const [cvc, setCvc] = useState('123');
  const [isSaving, setIsSaving] = useState(false);

  const pricePerSeat = useMemo(() => plan === 'business' ? 20 : plan === 'pro' ? 12 : 0, [plan]);
  const subtotal = useMemo(() => seats * pricePerSeat, [seats, pricePerSeat]);

  const invoices = [
    { id: 'INV-1042', date: '2025-10-01', amount: 96.00, status: 'Paid' },
    { id: 'INV-1031', date: '2025-09-01', amount: 96.00, status: 'Paid' },
    { id: 'INV-1020', date: '2025-08-01', amount: 84.00, status: 'Paid' },
  ];

  const usage = [
    { label: 'Members', value: seats, limit: 100 },
    { label: 'Projects', value: 12, limit: 100 },
    { label: 'Storage', value: 7.4, limit: 50, unit: 'GB' },
  ];

  const saveCard = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    await new Promise(r => setTimeout(r, 600));
    setIsSaving(false);
    alert('Payment method updated');
  };

  const downloadInvoice = (id: string) => {
    const content = `Invoice ${id}`;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${id}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Billing</h1>
        <p className="text-gray-600">Manage your plan, seats, and payment methods.</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Plan */}
        <div className="lg:col-span-2 bg-white rounded-lg shadow p-6">
          <h2 className="font-medium text-gray-900 mb-4">Plan & seats</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Plan</label>
              <select value={plan} onChange={(e) => setPlan(e.target.value as any)} className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500">
                <option value="free">Free — $0</option>
                <option value="pro">Pro — $12/user</option>
                <option value="business">Business — $20/user</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Seats</label>
              <input type="number" min={1} value={seats} onChange={(e) => setSeats(Math.max(1, parseInt(e.target.value || '1', 10)))} className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Monthly subtotal</label>
              <div className="px-3 py-2 border border-gray-200 rounded-md bg-gray-50">${subtotal.toFixed(2)}</div>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-3">
            <button className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700">Update subscription</button>
            <button className="text-sm text-gray-600 underline">Cancel subscription</button>
          </div>
        </div>

        {/* Payment method */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="font-medium text-gray-900 mb-4">Payment method</h2>
          <form onSubmit={saveCard} className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Name on card</label>
              <input value={nameOnCard} onChange={(e) => setNameOnCard(e.target.value)} className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Card number</label>
              <div className="relative">
                <input value={cardNumber} onChange={(e) => setCardNumber(e.target.value)} className="w-full border border-gray-300 rounded-md pl-10 pr-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                <CreditCard className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Expiry</label>
                <input value={expiry} onChange={(e) => setExpiry(e.target.value)} className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">CVC</label>
                <input value={cvc} onChange={(e) => setCvc(e.target.value)} className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>
            </div>
            <button type="submit" disabled={isSaving} className="w-full bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 disabled:opacity-60">{isSaving ? 'Saving…' : 'Save payment method'}</button>
          </form>
        </div>
      </div>

      {/* Invoices + Usage */}
      <div className="grid lg:grid-cols-3 gap-6 mt-6">
        <div className="lg:col-span-2 bg-white rounded-lg shadow overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b">
            <h2 className="font-medium text-gray-900">Invoices</h2>
            <button onClick={() => invoices.forEach(inv => downloadInvoice(inv.id))} className="inline-flex items-center bg-indigo-600 text-white px-3 py-1.5 rounded-md hover:bg-indigo-700 text-sm">
              <Download className="w-4 h-4 mr-2" /> Download all
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left text-xs font-medium text-gray-600 px-6 py-3">Invoice</th>
                  <th className="text-left text-xs font-medium text-gray-600 px-6 py-3">Date</th>
                  <th className="text-left text-xs font-medium text-gray-600 px-6 py-3">Amount</th>
                  <th className="text-left text-xs font-medium text-gray-600 px-6 py-3">Status</th>
                  <th className="text-left text-xs font-medium text-gray-600 px-6 py-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {invoices.map(inv => (
                  <tr key={inv.id}>
                    <td className="px-6 py-3 text-sm text-gray-800">{inv.id}</td>
                    <td className="px-6 py-3 text-sm text-gray-600">{new Date(inv.date).toLocaleDateString()}</td>
                    <td className="px-6 py-3 text-sm text-gray-800">${inv.amount.toFixed(2)}</td>
                    <td className="px-6 py-3">
                      <span className="px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-700">{inv.status}</span>
                    </td>
                    <td className="px-6 py-3">
                      <button onClick={() => downloadInvoice(inv.id)} className="text-indigo-600 hover:underline text-sm">Download</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="font-medium text-gray-900 mb-4">Usage</h2>
          <ul className="space-y-3">
            {usage.map(u => {
              const pct = Math.min(100, Math.round((u.value / u.limit) * 100));
              return (
                <li key={u.label}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-700">{u.label}</span>
                    <span className="text-gray-500">{u.value}{u.unit ? ' ' + u.unit : ''} / {u.limit}{u.unit ? ' ' + u.unit : ''}</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded mt-1">
                    <div className={`h-2 rounded ${pct > 80 ? 'bg-red-500' : pct > 60 ? 'bg-yellow-500' : 'bg-green-500'}`} style={{ width: pct + '%' }} />
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}


