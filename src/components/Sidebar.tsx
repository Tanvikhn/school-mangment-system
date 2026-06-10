import { 
  LayoutDashboard, Users, GraduationCap, School, 
  ClipboardCheck, Award, Wallet, Megaphone, X, Menu
} from 'lucide-react';
import { Page } from '../types';

const menuItems: { id: Page; label: string; icon: React.ReactNode }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
  { id: 'students', label: 'Students', icon: <Users size={20} /> },
  { id: 'teachers', label: 'Teachers', icon: <GraduationCap size={20} /> },
  { id: 'classes', label: 'Classes', icon: <School size={20} /> },
  { id: 'attendance', label: 'Attendance', icon: <ClipboardCheck size={20} /> },
  { id: 'results', label: 'Results', icon: <Award size={20} /> },
  { id: 'fees', label: 'Fees', icon: <Wallet size={20} /> },
  { id: 'announcements', label: 'Announcements', icon: <Megaphone size={20} /> },
];

interface SidebarProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
  isOpen: boolean;
  onToggle: () => void;
}

export default function Sidebar({ currentPage, onNavigate, isOpen, onToggle }: SidebarProps) {
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onToggle}
        />
      )}

      {/* Mobile toggle button */}
      <button
        onClick={onToggle}
        className="fixed top-4 left-4 z-50 lg:hidden bg-emerald-700 text-white p-2 rounded-lg shadow-lg"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar */}
      <aside className={`
        fixed top-0 left-0 h-full z-40 w-64 bg-gradient-to-b from-emerald-800 to-emerald-950 
        text-white shadow-2xl transition-transform duration-300 flex flex-col
        ${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0
      `}>
        {/* School Header */}
        <div className="p-4 border-b border-emerald-700/50">
          <div className="flex items-center gap-3">
            <img 
              src="/images/school-logo.png" 
              alt="GPS Mian Kalli Logo" 
              className="w-12 h-12 rounded-full bg-white p-0.5 object-cover"
            />
            <div>
              <h1 className="font-bold text-lg leading-tight">GPS Mian Kalli</h1>
              <p className="text-emerald-300 text-xs">School Management System</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-4 overflow-y-auto">
          <ul className="space-y-1 px-3">
            {menuItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => {
                    onNavigate(item.id);
                    if (window.innerWidth < 1024) onToggle();
                  }}
                  className={`
                    w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium
                    transition-all duration-200
                    ${currentPage === item.id
                      ? 'bg-white/20 text-white shadow-lg backdrop-blur-sm'
                      : 'text-emerald-100 hover:bg-white/10 hover:text-white'
                    }
                  `}
                >
                  {item.icon}
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-emerald-700/50 text-center">
          <p className="text-emerald-400 text-xs">© 2025 GPS Mian Kalli</p>
          <p className="text-emerald-500 text-[10px] mt-1">Government Primary School</p>
        </div>
      </aside>
    </>
  );
}
