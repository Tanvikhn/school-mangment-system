import { useState } from 'react';
import { Save, CheckCircle } from 'lucide-react';
import { AttendanceRecord } from '../types';
import { store } from '../store';

export default function Attendance() {
  const [attendance, setAttendance] = useState<AttendanceRecord[]>(store.getAttendance());
  const students = store.getStudents().filter(s => s.status === 'Active');
  const classes = store.getClasses();
  const [selectedClass, setSelectedClass] = useState(classes[0]?.id || '');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [saved, setSaved] = useState(false);

  const classStudents = students.filter(s => s.classId === selectedClass);

  const getStatus = (studentId: string): AttendanceRecord['status'] => {
    const record = attendance.find(a => a.studentId === studentId && a.date === selectedDate && a.classId === selectedClass);
    return record?.status || 'Present';
  };

  const setStatus = (studentId: string, status: AttendanceRecord['status']) => {
    const existing = attendance.findIndex(a => a.studentId === studentId && a.date === selectedDate && a.classId === selectedClass);
    let updated: AttendanceRecord[];
    if (existing >= 0) {
      updated = attendance.map((a, i) => i === existing ? { ...a, status } : a);
    } else {
      updated = [...attendance, {
        id: store.generateId(),
        studentId,
        date: selectedDate,
        status,
        classId: selectedClass,
      }];
    }
    setAttendance(updated);
    setSaved(false);
  };

  const saveAttendance = () => {
    store.saveAttendance(attendance);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const markAllPresent = () => {
    let updated = [...attendance];
    classStudents.forEach(s => {
      const idx = updated.findIndex(a => a.studentId === s.id && a.date === selectedDate && a.classId === selectedClass);
      if (idx >= 0) {
        updated[idx] = { ...updated[idx], status: 'Present' };
      } else {
        updated.push({
          id: store.generateId(),
          studentId: s.id,
          date: selectedDate,
          status: 'Present',
          classId: selectedClass,
        });
      }
    });
    setAttendance(updated);
    setSaved(false);
  };

  const statusColors: Record<string, string> = {
    Present: 'bg-green-500 text-white',
    Absent: 'bg-red-500 text-white',
    Late: 'bg-amber-500 text-white',
    Leave: 'bg-blue-500 text-white',
  };

  const statusInactive: Record<string, string> = {
    Present: 'border-green-300 text-green-600 hover:bg-green-50',
    Absent: 'border-red-300 text-red-600 hover:bg-red-50',
    Late: 'border-amber-300 text-amber-600 hover:bg-amber-50',
    Leave: 'border-blue-300 text-blue-600 hover:bg-blue-50',
  };

  // Summary
  const dateAttendance = attendance.filter(a => a.date === selectedDate && a.classId === selectedClass);
  const summary = {
    Present: dateAttendance.filter(a => a.status === 'Present').length,
    Absent: dateAttendance.filter(a => a.status === 'Absent').length,
    Late: dateAttendance.filter(a => a.status === 'Late').length,
    Leave: dateAttendance.filter(a => a.status === 'Leave').length,
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Attendance</h1>
          <p className="text-gray-500 text-sm">Mark and manage daily attendance</p>
        </div>
        <div className="flex gap-2">
          <button onClick={markAllPresent} className="bg-green-100 text-green-700 hover:bg-green-200 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors">
            ✓ Mark All Present
          </button>
          <button onClick={saveAttendance} className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2.5 rounded-xl flex items-center gap-2 text-sm font-medium shadow-sm transition-colors">
            <Save size={18} /> Save
          </button>
        </div>
      </div>

      {saved && (
        <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-xl flex items-center gap-2 text-sm animate-pulse">
          <CheckCircle size={18} /> Attendance saved successfully!
        </div>
      )}

      {/* Filters */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex flex-col sm:flex-row gap-3">
        <div className="flex-1">
          <label className="block text-xs font-medium text-gray-500 mb-1">Select Class</label>
          <select value={selectedClass} onChange={e => setSelectedClass(e.target.value)}
            className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white">
            {classes.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
        <div className="flex-1">
          <label className="block text-xs font-medium text-gray-500 mb-1">Select Date</label>
          <input type="date" value={selectedDate} onChange={e => setSelectedDate(e.target.value)}
            className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" />
        </div>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {Object.entries(summary).map(([status, count]) => (
          <div key={status} className={`rounded-xl p-3 text-center ${
            status === 'Present' ? 'bg-green-50' : status === 'Absent' ? 'bg-red-50' : status === 'Late' ? 'bg-amber-50' : 'bg-blue-50'
          }`}>
            <p className={`text-xl font-bold ${
              status === 'Present' ? 'text-green-600' : status === 'Absent' ? 'text-red-600' : status === 'Late' ? 'text-amber-600' : 'text-blue-600'
            }`}>{count}</p>
            <p className="text-xs text-gray-500 mt-1">{status}</p>
          </div>
        ))}
      </div>

      {/* Attendance Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Roll #</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Student Name</th>
                <th className="text-center px-4 py-3 font-semibold text-gray-600">Status</th>
              </tr>
            </thead>
            <tbody>
              {classStudents.map(s => {
                const currentStatus = getStatus(s.id);
                return (
                  <tr key={s.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                    <td className="px-4 py-3 text-gray-500">{s.rollNo}</td>
                    <td className="px-4 py-3 font-medium text-gray-800">
                      <div className="flex items-center gap-2">
                        <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${s.gender === 'Male' ? 'bg-blue-100 text-blue-600' : 'bg-pink-100 text-pink-600'}`}>
                          {s.name.charAt(0)}
                        </span>
                        {s.name}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-center gap-1.5">
                        {(['Present', 'Absent', 'Late', 'Leave'] as const).map(status => (
                          <button key={status}
                            onClick={() => setStatus(s.id, status)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                              currentStatus === status ? statusColors[status] + ' border-transparent shadow-sm' : statusInactive[status]
                            }`}>
                            {status.charAt(0)}
                          </button>
                        ))}
                      </div>
                    </td>
                  </tr>
                );
              })}
              {classStudents.length === 0 && (
                <tr><td colSpan={3} className="px-4 py-8 text-center text-gray-400">No students in this class.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
