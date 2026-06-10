import { Users, GraduationCap, School, ClipboardCheck, Award, Wallet, TrendingUp, AlertCircle } from 'lucide-react';
import { store } from '../store';
import { Page } from '../types';

interface DashboardProps {
  onNavigate: (page: Page) => void;
}

export default function Dashboard({ onNavigate }: DashboardProps) {
  const students = store.getStudents();
  const teachers = store.getTeachers();
  const classes = store.getClasses();
  const attendance = store.getAttendance();
  const fees = store.getFees();
  const announcements = store.getAnnouncements();

  const activeStudents = students.filter(s => s.status === 'Active').length;
  const activeTeachers = teachers.filter(t => t.status === 'Active').length;
  const today = new Date().toISOString().split('T')[0];
  const todayAttendance = attendance.filter(a => a.date === today);
  const presentToday = todayAttendance.filter(a => a.status === 'Present').length;
  const attendanceRate = todayAttendance.length > 0 ? Math.round((presentToday / todayAttendance.length) * 100) : 0;
  const totalFeeCollected = fees.filter(f => f.status === 'Paid').reduce((acc, f) => acc + f.paidAmount, 0);
  const pendingFees = fees.filter(f => f.status === 'Unpaid' || f.status === 'Partial').length;

  const maleStudents = students.filter(s => s.gender === 'Male').length;
  const femaleStudents = students.filter(s => s.gender === 'Female').length;

  const stats = [
    { label: 'Total Students', value: activeStudents, icon: <Users size={24} />, color: 'from-blue-500 to-blue-600', bg: 'bg-blue-50', textColor: 'text-blue-600', page: 'students' as Page },
    { label: 'Teachers', value: activeTeachers, icon: <GraduationCap size={24} />, color: 'from-purple-500 to-purple-600', bg: 'bg-purple-50', textColor: 'text-purple-600', page: 'teachers' as Page },
    { label: 'Classes', value: classes.length, icon: <School size={24} />, color: 'from-emerald-500 to-emerald-600', bg: 'bg-emerald-50', textColor: 'text-emerald-600', page: 'classes' as Page },
    { label: 'Attendance Rate', value: `${attendanceRate}%`, icon: <ClipboardCheck size={24} />, color: 'from-amber-500 to-amber-600', bg: 'bg-amber-50', textColor: 'text-amber-600', page: 'attendance' as Page },
    { label: 'Fee Collected', value: `₨${totalFeeCollected.toLocaleString()}`, icon: <Wallet size={24} />, color: 'from-green-500 to-green-600', bg: 'bg-green-50', textColor: 'text-green-600', page: 'fees' as Page },
    { label: 'Pending Fees', value: pendingFees, icon: <AlertCircle size={24} />, color: 'from-red-500 to-red-600', bg: 'bg-red-50', textColor: 'text-red-600', page: 'fees' as Page },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-2xl p-6 text-white shadow-lg">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold">Welcome to GPS Mian Kalli 🏫</h1>
            <p className="text-emerald-100 mt-1">Government Primary School — School Management Dashboard</p>
            <p className="text-emerald-200 text-sm mt-2">
              {new Date().toLocaleDateString('en-PK', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <img src="/images/school-logo.png" alt="Logo" className="w-16 h-16 rounded-full bg-white p-1 object-cover shadow-md" />
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {stats.map((stat) => (
          <button
            key={stat.label}
            onClick={() => onNavigate(stat.page)}
            className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-200 text-left group"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm font-medium">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-800 mt-1">{stat.value}</p>
              </div>
              <div className={`${stat.bg} p-3 rounded-xl group-hover:scale-110 transition-transform`}>
                <span className={stat.textColor}>{stat.icon}</span>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Content Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Class-wise Students */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            <TrendingUp size={20} className="text-emerald-600" />
            Class-wise Students
          </h2>
          <div className="space-y-3">
            {classes.map((cls) => {
              const count = students.filter(s => s.classId === cls.id && s.status === 'Active').length;
              const pct = cls.capacity > 0 ? Math.round((count / cls.capacity) * 100) : 0;
              return (
                <div key={cls.id} className="flex items-center gap-3">
                  <span className="text-sm font-medium text-gray-600 w-20">{cls.name}</span>
                  <div className="flex-1 bg-gray-100 rounded-full h-3 overflow-hidden">
                    <div 
                      className="bg-gradient-to-r from-emerald-400 to-emerald-600 h-full rounded-full transition-all duration-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="text-sm text-gray-500 w-16 text-right">{count}/{cls.capacity}</span>
                </div>
              );
            })}
          </div>

          {/* Gender Distribution */}
          <div className="mt-6 pt-4 border-t border-gray-100">
            <h3 className="text-sm font-semibold text-gray-600 mb-3">Gender Distribution</h3>
            <div className="flex items-center gap-4">
              <div className="flex-1 bg-blue-50 rounded-xl p-3 text-center">
                <p className="text-2xl font-bold text-blue-600">{maleStudents}</p>
                <p className="text-xs text-blue-400 mt-1">👦 Boys</p>
              </div>
              <div className="flex-1 bg-pink-50 rounded-xl p-3 text-center">
                <p className="text-2xl font-bold text-pink-600">{femaleStudents}</p>
                <p className="text-xs text-pink-400 mt-1">👧 Girls</p>
              </div>
            </div>
          </div>
        </div>

        {/* Announcements & Quick Actions */}
        <div className="space-y-6">
          {/* Announcements */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Award size={20} className="text-amber-500" />
              Recent Announcements
            </h2>
            <div className="space-y-3">
              {announcements.slice(0, 3).map((ann) => (
                <div key={ann.id} className="border-l-4 border-emerald-500 pl-3 py-2">
                  <div className="flex items-start justify-between">
                    <h3 className="font-semibold text-gray-800 text-sm">{ann.title}</h3>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                      ann.priority === 'High' ? 'bg-red-100 text-red-600' :
                      ann.priority === 'Medium' ? 'bg-amber-100 text-amber-600' :
                      'bg-green-100 text-green-600'
                    }`}>
                      {ann.priority}
                    </span>
                  </div>
                  <p className="text-gray-500 text-xs mt-1 line-clamp-2">{ann.message}</p>
                  <p className="text-gray-400 text-[10px] mt-1">{ann.date}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Today's Attendance Summary */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <ClipboardCheck size={20} className="text-blue-500" />
              Today's Attendance
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {['Present', 'Absent', 'Late', 'Leave'].map(status => {
                const count = todayAttendance.filter(a => a.status === status).length;
                const colors: Record<string, string> = {
                  Present: 'bg-green-50 text-green-600',
                  Absent: 'bg-red-50 text-red-600',
                  Late: 'bg-amber-50 text-amber-600',
                  Leave: 'bg-blue-50 text-blue-600',
                };
                return (
                  <div key={status} className={`${colors[status]} rounded-xl p-3 text-center`}>
                    <p className="text-xl font-bold">{count}</p>
                    <p className="text-xs mt-1">{status}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
