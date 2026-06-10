import { useState } from 'react';
import { Plus, Search, Trash2, X } from 'lucide-react';
import { ResultRecord } from '../types';
import { store } from '../store';

const SUBJECTS = ['Urdu', 'Math', 'English', 'Science', 'Islamiat', 'Social Studies'];
const EXAM_TYPES = ['Mid Term', 'Final', 'Monthly Test', 'Class Test'];

export default function Results() {
  const [results, setResults] = useState<ResultRecord[]>(store.getResults());
  const students = store.getStudents().filter(s => s.status === 'Active');
  const classes = store.getClasses();
  const [selectedClass, setSelectedClass] = useState(classes[0]?.id || '');
  const [selectedExam, setSelectedExam] = useState('');
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<Partial<ResultRecord>>({});

  const filteredResults = results.filter(r => {
    const matchClass = selectedClass ? r.classId === selectedClass : true;
    const matchExam = selectedExam ? r.examType === selectedExam : true;
    const student = students.find(s => s.id === r.studentId);
    const matchSearch = search ? student?.name.toLowerCase().includes(search.toLowerCase()) : true;
    return matchClass && matchExam && matchSearch;
  });

  const openAdd = () => {
    setForm({ classId: selectedClass, totalMarks: 100, date: new Date().toISOString().split('T')[0] });
    setShowForm(true);
  };

  const save = () => {
    if (!form.studentId || !form.subject || !form.examType || !form.obtainedMarks === undefined) return;
    const newResult: ResultRecord = {
      id: store.generateId(),
      studentId: form.studentId || '',
      classId: form.classId || selectedClass,
      examType: form.examType || '',
      subject: form.subject || '',
      totalMarks: form.totalMarks || 100,
      obtainedMarks: form.obtainedMarks || 0,
      date: form.date || new Date().toISOString().split('T')[0],
    };
    const updated = [...results, newResult];
    setResults(updated);
    store.saveResults(updated);
    setShowForm(false);
    setForm({});
  };

  const remove = (id: string) => {
    if (!confirm('Delete this result?')) return;
    const updated = results.filter(r => r.id !== id);
    setResults(updated);
    store.saveResults(updated);
  };

  const getStudentName = (id: string) => students.find(s => s.id === id)?.name || 'Unknown';
  const getGrade = (pct: number) => pct >= 90 ? 'A+' : pct >= 80 ? 'A' : pct >= 70 ? 'B' : pct >= 60 ? 'C' : pct >= 50 ? 'D' : 'F';
  const getGradeColor = (grade: string) => {
    const colors: Record<string, string> = { 'A+': 'bg-emerald-100 text-emerald-700', 'A': 'bg-green-100 text-green-700', 'B': 'bg-blue-100 text-blue-700', 'C': 'bg-amber-100 text-amber-700', 'D': 'bg-orange-100 text-orange-700', 'F': 'bg-red-100 text-red-700' };
    return colors[grade] || 'bg-gray-100 text-gray-700';
  };

  const formStudents = students.filter(s => s.classId === (form.classId || selectedClass));

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Results</h1>
          <p className="text-gray-500 text-sm">Manage exam results and grades</p>
        </div>
        <button onClick={openAdd} className="bg-amber-600 hover:bg-amber-700 text-white px-4 py-2.5 rounded-xl flex items-center gap-2 text-sm font-medium shadow-sm transition-colors">
          <Plus size={18} /> Add Result
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input type="text" placeholder="Search student..." value={search} onChange={e => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500" />
        </div>
        <select value={selectedClass} onChange={e => setSelectedClass(e.target.value)}
          className="px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white">
          <option value="">All Classes</option>
          {classes.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <select value={selectedExam} onChange={e => setSelectedExam(e.target.value)}
          className="px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white">
          <option value="">All Exams</option>
          {EXAM_TYPES.map(e => <option key={e} value={e}>{e}</option>)}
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
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Exam</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Subject</th>
                <th className="text-center px-4 py-3 font-semibold text-gray-600">Marks</th>
                <th className="text-center px-4 py-3 font-semibold text-gray-600">%</th>
                <th className="text-center px-4 py-3 font-semibold text-gray-600">Grade</th>
                <th className="text-center px-4 py-3 font-semibold text-gray-600">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredResults.map(r => {
                const pct = r.totalMarks > 0 ? Math.round((r.obtainedMarks / r.totalMarks) * 100) : 0;
                const grade = getGrade(pct);
                const cls = classes.find(c => c.id === r.classId);
                return (
                  <tr key={r.id} className="border-b border-gray-50 hover:bg-amber-50/30 transition-colors">
                    <td className="px-4 py-3 font-medium text-gray-800">{getStudentName(r.studentId)}</td>
                    <td className="px-4 py-3 text-gray-600">{cls?.name || 'N/A'}</td>
                    <td className="px-4 py-3"><span className="bg-purple-100 text-purple-700 px-2 py-0.5 rounded-lg text-xs font-medium">{r.examType}</span></td>
                    <td className="px-4 py-3 text-gray-600">{r.subject}</td>
                    <td className="px-4 py-3 text-center font-semibold">{r.obtainedMarks}/{r.totalMarks}</td>
                    <td className="px-4 py-3 text-center">{pct}%</td>
                    <td className="px-4 py-3 text-center">
                      <span className={`px-2.5 py-0.5 rounded-lg text-xs font-bold ${getGradeColor(grade)}`}>{grade}</span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <button onClick={() => remove(r.id)} className="p-1.5 hover:bg-red-100 rounded-lg text-red-600 transition-colors">
                        <Trash2 size={15} />
                      </button>
                    </td>
                  </tr>
                );
              })}
              {filteredResults.length === 0 && (
                <tr><td colSpan={8} className="px-4 py-8 text-center text-gray-400">No results found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="px-4 py-3 bg-gray-50 border-t border-gray-100 text-sm text-gray-500">
          Total: {filteredResults.length} records
        </div>
      </div>

      {/* Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-800">Add Result</h2>
              <button onClick={() => setShowForm(false)} className="p-1 hover:bg-gray-100 rounded-lg"><X size={20} /></button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Class</label>
                <select value={form.classId || ''} onChange={e => setForm({...form, classId: e.target.value, studentId: ''})}
                  className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white">
                  {classes.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Student *</label>
                <select value={form.studentId || ''} onChange={e => setForm({...form, studentId: e.target.value})}
                  className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white">
                  <option value="">Select Student</option>
                  {formStudents.map(s => <option key={s.id} value={s.id}>{s.rollNo}. {s.name}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Exam Type *</label>
                  <select value={form.examType || ''} onChange={e => setForm({...form, examType: e.target.value})}
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white">
                    <option value="">Select</option>
                    {EXAM_TYPES.map(e => <option key={e} value={e}>{e}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Subject *</label>
                  <select value={form.subject || ''} onChange={e => setForm({...form, subject: e.target.value})}
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white">
                    <option value="">Select</option>
                    {SUBJECTS.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Total Marks</label>
                  <input type="number" value={form.totalMarks || 100} onChange={e => setForm({...form, totalMarks: parseInt(e.target.value)})}
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Obtained Marks *</label>
                  <input type="number" value={form.obtainedMarks || ''} onChange={e => setForm({...form, obtainedMarks: parseInt(e.target.value)})}
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500" placeholder="0" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                <input type="date" value={form.date || ''} onChange={e => setForm({...form, date: e.target.value})}
                  className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500" />
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setShowForm(false)} className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50">Cancel</button>
              <button onClick={save} className="flex-1 px-4 py-2.5 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-sm font-medium shadow-sm">Add Result</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
