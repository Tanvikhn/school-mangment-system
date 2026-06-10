import { useState } from 'react';
import { Plus, Trash2, X, Edit2, Megaphone } from 'lucide-react';
import { Announcement } from '../types';
import { store } from '../store';

export default function Announcements() {
  const [announcements, setAnnouncements] = useState<Announcement[]>(store.getAnnouncements());
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Announcement | null>(null);
  const [form, setForm] = useState<Partial<Announcement>>({});

  const openAdd = () => {
    setForm({ priority: 'Medium', date: new Date().toISOString().split('T')[0] });
    setEditing(null);
    setShowForm(true);
  };

  const openEdit = (a: Announcement) => {
    setForm({ ...a });
    setEditing(a);
    setShowForm(true);
  };

  const save = () => {
    if (!form.title || !form.message) return;
    let updated: Announcement[];
    if (editing) {
      updated = announcements.map(a => a.id === editing.id ? { ...a, ...form } as Announcement : a);
    } else {
      const newAnn: Announcement = {
        id: store.generateId(),
        title: form.title || '',
        message: form.message || '',
        date: form.date || new Date().toISOString().split('T')[0],
        priority: (form.priority as Announcement['priority']) || 'Medium',
      };
      updated = [newAnn, ...announcements];
    }
    setAnnouncements(updated);
    store.saveAnnouncements(updated);
    setShowForm(false);
    setForm({});
  };

  const remove = (id: string) => {
    if (!confirm('Delete this announcement?')) return;
    const updated = announcements.filter(a => a.id !== id);
    setAnnouncements(updated);
    store.saveAnnouncements(updated);
  };

  const priorityColors: Record<string, { bg: string; text: string; border: string }> = {
    High: { bg: 'bg-red-50', text: 'text-red-600', border: 'border-red-400' },
    Medium: { bg: 'bg-amber-50', text: 'text-amber-600', border: 'border-amber-400' },
    Low: { bg: 'bg-green-50', text: 'text-green-600', border: 'border-green-400' },
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Announcements</h1>
          <p className="text-gray-500 text-sm">School notices and announcements</p>
        </div>
        <button onClick={openAdd} className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-xl flex items-center gap-2 text-sm font-medium shadow-sm transition-colors">
          <Plus size={18} /> New Announcement
        </button>
      </div>

      {/* Announcements List */}
      <div className="space-y-4">
        {announcements.map(a => {
          const colors = priorityColors[a.priority] || priorityColors.Medium;
          return (
            <div key={a.id} className={`bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all`}>
              <div className={`border-l-4 ${colors.border} p-5`}>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3 flex-1">
                    <div className={`${colors.bg} p-2.5 rounded-xl mt-0.5`}>
                      <Megaphone size={20} className={colors.text} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-bold text-gray-800 text-lg">{a.title}</h3>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${colors.bg} ${colors.text}`}>
                          {a.priority}
                        </span>
                      </div>
                      <p className="text-gray-600 mt-2 leading-relaxed">{a.message}</p>
                      <p className="text-gray-400 text-sm mt-3">📅 {a.date}</p>
                    </div>
                  </div>
                  <div className="flex gap-1 shrink-0">
                    <button onClick={() => openEdit(a)} className="p-2 hover:bg-blue-100 rounded-xl text-blue-600 transition-colors">
                      <Edit2 size={16} />
                    </button>
                    <button onClick={() => remove(a.id)} className="p-2 hover:bg-red-100 rounded-xl text-red-600 transition-colors">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
        {announcements.length === 0 && (
          <div className="bg-white rounded-2xl p-8 text-center text-gray-400 shadow-sm border border-gray-100">
            <Megaphone size={48} className="mx-auto mb-3 opacity-30" />
            <p>No announcements yet. Create one to get started!</p>
          </div>
        )}
      </div>

      {/* Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-lg shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-800">{editing ? 'Edit Announcement' : 'New Announcement'}</h2>
              <button onClick={() => setShowForm(false)} className="p-1 hover:bg-gray-100 rounded-lg"><X size={20} /></button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
                <input type="text" value={form.title || ''} onChange={e => setForm({...form, title: e.target.value})}
                  className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Announcement title" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Message *</label>
                <textarea rows={4} value={form.message || ''} onChange={e => setForm({...form, message: e.target.value})}
                  className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none" placeholder="Write announcement details..." />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
                  <select value={form.priority || 'Medium'} onChange={e => setForm({...form, priority: e.target.value as Announcement['priority']})}
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm bg-white">
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                  <input type="date" value={form.date || ''} onChange={e => setForm({...form, date: e.target.value})}
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm" />
                </div>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setShowForm(false)} className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50">Cancel</button>
              <button onClick={save} className="flex-1 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-medium shadow-sm">
                {editing ? 'Update' : 'Publish'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
