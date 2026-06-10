import { useState } from 'react';
import { Edit2, Trash2, X, Plus, Users, GraduationCap } from 'lucide-react';
import { SchoolClass } from '../types';
import { store } from '../store';

export default function Classes() {
  const [classes, setClasses] = useState<SchoolClass[]>(store.getClasses());
  const students = store.getStudents();
  const teachers = store.getTeachers();
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<SchoolClass | null>(null);
  const [form, setForm] = useState<Partial<SchoolClass>>({});

  const openAdd = () => {
    setForm({ capacity: 40, section: 'A' });
    setEditing(null);
    setShowForm(true);
  };

  const openEdit = (c: SchoolClass) => {
    setForm({ ...c });
    setEditing(c);
    setShowForm(true);
  };

  const save = () => {
    if (!form.name) return;
    let updated: SchoolClass[];
    if (editing) {
      updated = classes.map(c => c.id === editing.id ? { ...c, ...form } as SchoolClass : c);
    } else {
      const newClass: SchoolClass = {
        id: store.generateId(),
        name: form.name || '',
        section: form.section || 'A',
        teacherId: form.teacherId || '',
        capacity: form.capacity || 40,
      };
      updated = [...classes, newClass];
    }
    setClasses(updated);
    store.saveClasses(updated);
    setShowForm(false);
    setForm({});
  };

  const remove = (id: string) => {
    if (!confirm('Are you sure you want to delete this class?')) return;
    const updated = classes.filter(c => c.id !== id);
    setClasses(updated);
    store.saveClasses(updated);
  };

  const getTeacherName = (teacherId: string) => teachers.find(t => t.id === teacherId)?.name || 'Not Assigned';

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Classes</h1>
          <p className="text-gray-500 text-sm">Manage classes and sections</p>
        </div>
        <button onClick={openAdd} className="bg-teal-600 hover:bg-teal-700 text-white px-4 py-2.5 rounded-xl flex items-center gap-2 text-sm font-medium shadow-sm transition-colors">
          <Plus size={18} /> Add Class
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {classes.map(c => {
          const classStudents = students.filter(s => s.classId === c.id && s.status === 'Active');
          const teacher = teachers.find(t => t.id === c.teacherId);
          const pct = c.capacity > 0 ? Math.round((classStudents.length / c.capacity) * 100) : 0;
          return (
            <div key={c.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all">
              <div className="bg-gradient-to-r from-teal-500 to-emerald-500 p-4 text-white">
                <h3 className="text-xl font-bold">{c.name}</h3>
                <p className="text-teal-100 text-sm">Section: {c.section}</p>
              </div>
              <div className="p-5 space-y-4">
                <div className="flex items-center gap-3 text-sm">
                  <Users size={16} className="text-teal-600" />
                  <span className="text-gray-600">Students: <strong>{classStudents.length}</strong> / {c.capacity}</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2">
                  <div className="bg-teal-500 h-2 rounded-full transition-all" style={{ width: `${Math.min(pct, 100)}%` }} />
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <GraduationCap size={16} className="text-purple-600" />
                  <span className="text-gray-600">Teacher: <strong>{getTeacherName(c.teacherId)}</strong></span>
                </div>
                {teacher && <p className="text-xs text-gray-400 ml-7">Subject: {teacher.subject}</p>}

                {/* Student List */}
                {classStudents.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-gray-100">
                    <p className="text-xs font-semibold text-gray-500 mb-2">Students:</p>
                    <div className="flex flex-wrap gap-1">
                      {classStudents.slice(0, 6).map(s => (
                        <span key={s.id} className="text-[11px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{s.name}</span>
                      ))}
                      {classStudents.length > 6 && <span className="text-[11px] bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">+{classStudents.length - 6} more</span>}
                    </div>
                  </div>
                )}
              </div>
              <div className="flex border-t border-gray-100">
                <button onClick={() => openEdit(c)} className="flex-1 py-3 text-sm text-blue-600 hover:bg-blue-50 transition-colors flex items-center justify-center gap-1">
                  <Edit2 size={14} /> Edit
                </button>
                <button onClick={() => remove(c.id)} className="flex-1 py-3 text-sm text-red-600 hover:bg-red-50 transition-colors flex items-center justify-center gap-1 border-l border-gray-100">
                  <Trash2 size={14} /> Delete
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-800">{editing ? 'Edit Class' : 'Add New Class'}</h2>
              <button onClick={() => setShowForm(false)} className="p-1 hover:bg-gray-100 rounded-lg"><X size={20} /></button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Class Name *</label>
                <input type="text" value={form.name || ''} onChange={e => setForm({...form, name: e.target.value})}
                  className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500" placeholder="e.g. Class 1" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Section</label>
                  <input type="text" value={form.section || ''} onChange={e => setForm({...form, section: e.target.value})}
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500" placeholder="A" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Capacity</label>
                  <input type="number" value={form.capacity || ''} onChange={e => setForm({...form, capacity: parseInt(e.target.value)})}
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500" placeholder="40" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Class Teacher</label>
                <select value={form.teacherId || ''} onChange={e => setForm({...form, teacherId: e.target.value})}
                  className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 bg-white">
                  <option value="">Select Teacher</option>
                  {teachers.map(t => <option key={t.id} value={t.id}>{t.name} ({t.subject})</option>)}
                </select>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setShowForm(false)} className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50">Cancel</button>
              <button onClick={save} className="flex-1 px-4 py-2.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-sm font-medium shadow-sm">
                {editing ? 'Update' : 'Add Class'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
