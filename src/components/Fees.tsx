import { useState } from 'react';
import { Plus, Search, Trash2, X, DollarSign } from 'lucide-react';
import { FeeRecord } from '../types';
import { store } from '../store';

export default function Fees() {
  const [fees, setFees] = useState<FeeRecord[]>(store.getFees());
  const students = store.getStudents().filter(s => s.status === 'Active');
  const classes = store.getClasses();
  const [selectedClass, setSelectedClass] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<Partial<FeeRecord>>({});

  const filtered = fees.filter(f => {
    const matchClass = selectedClass ? f.classId === selectedClass : true;
    const matchStatus = filterStatus ? f.status === filterStatus : true;
    const student = students.find(s => s.id === f.studentId);
    const matchSearch = search ? student?.name.toLowerCase().includes(search.toLowerCase()) : true;
    return matchClass && matchStatus && matchSearch;
  });

  const totalCollected = fees.reduce((a, f) => a + f.paidAmount, 0);
  const totalPending = fees.filter(f => f.status !== 'Paid').reduce((a, f) => a + (f.amount - f.paidAmount), 0);

  const openAdd = () => {
    setForm({ amount: 500, paidAmount: 0, status: 'Unpaid', classId: classes[0]?.id, month: new Date().toISOString().slice(0, 7), date: new Date().toISOString().split('T')[0] });
    setShowForm(true);
  };

  const save = () => {
    if (!form.studentId || !form.amount) return;
    const newFee: FeeRecord = {
      id: store.generateId(),
      studentId: form.studentId || '',
      classId: form.classId || '',
      amount: form.amount || 0,
      month: form.month || '',
      status: (form.paidAmount || 0) >= (form.amount || 0) ? 'Paid' : (form.paidAmount || 0) > 0 ? 'Partial' : 'Unpaid',
      paidAmount: form.paidAmount || 0,
      date: form.date || '',
    };
    const updated = [...fees, newFee];
    setFees(updated);
    store.saveFees(updated);
    setShowForm(false);
    setForm({});
  };

  const markPaid = (id: string) => {
    const updated = fees.map(f => f.id === id ? { ...f, status: 'Paid' as const, paidAmount: f.amount, date: new Date().toISOString().split('T')[0] } : f);
    setFees(updated);
    store.saveFees(updated);
  };

  const remove = (id: string) => {
    if (!confirm('Delete this fee record?')) return;
    const updated = fees.filter(f => f.id !== id);
    setFees(updated);
    store.saveFees(updated);
  };

  const getStudentName = (id: string) => students.find(s => s.id === id)?.name || 'Unknown';
  const formStudents = students.filter(s => s.classId === (form.classId || classes[0]?.id));

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Fee Management</h1>
          <p className="text-gray-500 text-sm">Track and manage student fees</p>
        </div>
        <button onClick={openAdd} className="bg-green-600 hover:bg-green-700 text-white px-4 py-2.5 rounded-xl flex items-center gap-2 text-sm font-medium shadow-sm transition-colors">
          <Plus size={18} /> Add Fee Record
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-5 text-white">
          <div className="flex items-center gap-3">
            <DollarSign size={24} />
            <div>
              <p className="text-green-100 text-sm">Total Collected</p>
              <p className="text-2xl font-bold">₨{totalCollected.toLocaleString()}</p>
            </div>
          </div>
        </div>
        <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-2xl p-5 text-white">
          <div className="flex items-center gap-3">
            <DollarSign size={24} />
            <div>
              <p className="text-red-100 text-sm">Total Pending</p>
              <p className="text-2xl font-bold">₨{totalPending.toLocaleString()}</p>
            </div>
          </div>
        </div>
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-5 text-white">
          <div className="flex items-center gap-3">
            <DollarSign size={24} />
            <div>
              <p className="text-blue-100 text-sm">Total Records</p>
              <p className="text-2xl font-bold">{fees.length}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input type="text" placeholder="Search student..." value={search} onChange={e => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
        </div>
        <select value={selectedClass} onChange={e => setSelectedClass(e.target.value)}
          className="px-4 py-2.5 rounded-xl border border-gray-200 text-sm bg-white">
          <option value="">All Classes</option>
          {classes.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)}
          className="px-4 py-2.5 rounded-xl border border-gray-200 text-sm bg-white">
          <option value="">All Status</option>
          <option value="Paid">Paid</option>
          <option value="Unpaid">Unpaid</option>
          <option value="Partial">Partial</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Student</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Class</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Month</th>
                <th className="text-right px-4 py-3 font-semibold text-gray-600">Amount</th>
                <th className="text-right px-4 py-3 font-semibold text-gray-600">Paid</th>
                <th className="text-center px-4 py-3 font-semibold text-gray-600">Status</th>
                <th className="text-center px-4 py-3 font-semibold text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(f => {
                const cls = classes.find(c => c.id === f.classId);
                return (
                  <tr key={f.id} className="border-b border-gray-50 hover:bg-green-50/30 transition-colors">
                    <td className="px-4 py-3 font-medium text-gray-800">{getStudentName(f.studentId)}</td>
                    <td className="px-4 py-3 text-gray-600">{cls?.name || 'N/A'}</td>
                    <td className="px-4 py-3 text-gray-600">{f.month}</td>
                    <td className="px-4 py-3 text-right font-semibold">₨{f.amount.toLocaleString()}</td>
                    <td className="px-4 py-3 text-right text-gray-600">₨{f.paidAmount.toLocaleString()}</td>
                    <td className="px-4 py-3 text-center">
                      <span className={`px-2.5 py-0.5 rounded-lg text-xs font-medium ${
                        f.status === 'Paid' ? 'bg-green-100 text-green-700' :
                        f.status === 'Partial' ? 'bg-amber-100 text-amber-700' :
                        'bg-red-100 text-red-700'
                      }`}>{f.status}</span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <div className="flex justify-center gap-1">
                        {f.status !== 'Paid' && (
                          <button onClick={() => markPaid(f.id)} className="px-2 py-1 bg-green-100 text-green-700 hover:bg-green-200 rounded-lg text-xs font-medium transition-colors">
                            Mark Paid
                          </button>
                        )}
                        <button onClick={() => remove(f.id)} className="p-1.5 hover:bg-red-100 rounded-lg text-red-600 transition-colors">
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr><td colSpan={7} className="px-4 py-8 text-center text-gray-400">No fee records found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-800">Add Fee Record</h2>
              <button onClick={() => setShowForm(false)} className="p-1 hover:bg-gray-100 rounded-lg"><X size={20} /></button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Class</label>
                <select value={form.classId || ''} onChange={e => setForm({...form, classId: e.target.value, studentId: ''})}
                  className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm bg-white">
                  {classes.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Student *</label>
                <select value={form.studentId || ''} onChange={e => setForm({...form, studentId: e.target.value})}
                  className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm bg-white">
                  <option value="">Select Student</option>
                  {formStudents.map(s => <option key={s.id} value={s.id}>{s.rollNo}. {s.name}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Month</label>
                  <input type="month" value={form.month || ''} onChange={e => setForm({...form, month: e.target.value})}
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                  <input type="date" value={form.date || ''} onChange={e => setForm({...form, date: e.target.value})}
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Fee Amount (₨)</label>
                  <input type="number" value={form.amount || ''} onChange={e => setForm({...form, amount: parseInt(e.target.value)})}
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm" placeholder="500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Paid Amount (₨)</label>
                  <input type="number" value={form.paidAmount ?? ''} onChange={e => setForm({...form, paidAmount: parseInt(e.target.value) || 0})}
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm" placeholder="0" />
                </div>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setShowForm(false)} className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50">Cancel</button>
              <button onClick={save} className="flex-1 px-4 py-2.5 bg-green-600 hover:bg-green-700 text-white rounded-xl text-sm font-medium shadow-sm">Add Record</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
