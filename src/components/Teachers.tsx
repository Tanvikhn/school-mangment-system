import { useState } from 'react';
import { Search, Edit2, Trash2, X, UserPlus } from 'lucide-react';
import { Teacher } from '../types';
import { store } from '../store';

export default function Teachers() {
  const [teachers, setTeachers] = useState<Teacher[]>(store.getTeachers());
  const classes = store.getClasses();
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Teacher | null>(null);
  const [form, setForm] = useState<Partial<Teacher>>({});

  const filtered = teachers.filter(t =>
    t.name.toLowerCase().includes(search.toLowerCase()) ||
    t.subject.toLowerCase().includes(search.toLowerCase())
  );

  const openAdd = () => {
    setForm({ status: 'Active', joiningDate: new Date().toISOString().split('T')[0] });
    setEditing(null);
    setShowForm(true);
  };

  const openEdit = (t: Teacher) => {
    setForm({ ...t });
    setEditing(t);
    setShowForm(true);
  };

  const save = () => {
    if (!form.name || !form.subject) return;
    let updated: Teacher[];
    if (editing) {
      updated = teachers.map(t => t.id === editing.id ? { ...t, ...form } as Teacher : t);
    } else {
      const newTeacher: Teacher = {
        id: store.generateId(),
        name: form.name || '',
        subject: form.subject || '',
        phone: form.phone || '',
        email: form.email || '',
        qualification: form.qualification || '',
        joiningDate: form.joiningDate || '',
        assignedClass: form.assignedClass || '',
        status: 'Active',
      };
      updated = [...teachers, newTeacher];
    }
    setTeachers(updated);
    store.saveTeachers(updated);
    setShowForm(false);
    setForm({});
  };

  const remove = (id: string) => {
    if (!confirm('Are you sure you want to delete this teacher?')) return;
    const updated = teachers.filter(t => t.id !== id);
    setTeachers(updated);
    store.saveTeachers(updated);
  };

  const getClassName = (classId: string) => classes.find(c => c.id === classId)?.name || 'Not Assigned';

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Teachers</h1>
          <p className="text-gray-500 text-sm">Manage teaching staff at GPS Mian Kalli</p>
        </div>
        <button onClick={openAdd} className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2.5 rounded-xl flex items-center gap-2 text-sm font-medium shadow-sm transition-colors">
          <UserPlus size={18} /> Add Teacher
        </button>
      </div>

      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
        <div className="relative">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input type="text" placeholder="Search by name or subject..." value={search} onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent" />
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(t => (
          <div key={t.id} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-all">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center text-white font-bold text-lg">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">{t.name}</h3>
                  <p className="text-purple-600 text-sm font-medium">{t.subject}</p>
                </div>
              </div>
              <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                t.status === 'Active' ? 'bg-green-100 text-green-700' :
                t.status === 'On Leave' ? 'bg-amber-100 text-amber-700' :
                'bg-red-100 text-red-700'
              }`}>{t.status}</span>
            </div>
            <div className="mt-4 space-y-2 text-sm text-gray-600">
              <p>📚 {t.qualification}</p>
              <p>🏫 {getClassName(t.assignedClass)}</p>
              <p>📞 {t.phone}</p>
              <p>📅 Joined: {t.joiningDate}</p>
            </div>
            <div className="flex gap-2 mt-4 pt-3 border-t border-gray-100">
              <button onClick={() => openEdit(t)} className="flex-1 py-2 text-sm text-blue-600 hover:bg-blue-50 rounded-xl transition-colors flex items-center justify-center gap-1">
                <Edit2 size={14} /> Edit
              </button>
              <button onClick={() => remove(t.id)} className="flex-1 py-2 text-sm text-red-600 hover:bg-red-50 rounded-xl transition-colors flex items-center justify-center gap-1">
                <Trash2 size={14} /> Delete
              </button>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="col-span-full text-center py-8 text-gray-400 bg-white rounded-2xl">No teachers found.</div>
        )}
      </div>

      {/* Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-800">{editing ? 'Edit Teacher' : 'Add New Teacher'}</h2>
              <button onClick={() => setShowForm(false)} className="p-1 hover:bg-gray-100 rounded-lg"><X size={20} /></button>
            </div>
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
                  <input type="text" value={form.name || ''} onChange={e => setForm({...form, name: e.target.value})}
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500" placeholder="Teacher name" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Subject *</label>
                  <input type="text" value={form.subject || ''} onChange={e => setForm({...form, subject: e.target.value})}
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500" placeholder="Subject" />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                  <input type="text" value={form.phone || ''} onChange={e => setForm({...form, phone: e.target.value})}
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500" placeholder="Phone" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input type="text" value={form.email || ''} onChange={e => setForm({...form, email: e.target.value})}
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500" placeholder="Email" />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Qualification</label>
                  <input type="text" value={form.qualification || ''} onChange={e => setForm({...form, qualification: e.target.value})}
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500" placeholder="Qualification" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Assigned Class</label>
                  <select value={form.assignedClass || ''} onChange={e => setForm({...form, assignedClass: e.target.value})}
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 bg-white">
                    <option value="">Select Class</option>
                    {classes.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Joining Date</label>
                  <input type="date" value={form.joiningDate || ''} onChange={e => setForm({...form, joiningDate: e.target.value})}
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500" />
                </div>
                {editing && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                    <select value={form.status || 'Active'} onChange={e => setForm({...form, status: e.target.value as Teacher['status']})}
                      className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 bg-white">
                      <option value="Active">Active</option>
                      <option value="On Leave">On Leave</option>
                      <option value="Inactive">Inactive</option>
                    </select>
                  </div>
                )}
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setShowForm(false)} className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">Cancel</button>
              <button onClick={save} className="flex-1 px-4 py-2.5 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-sm font-medium transition-colors shadow-sm">
                {editing ? 'Update' : 'Add Teacher'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
