import { useState } from 'react';
import { Page } from './types';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Students from './components/Students';
import Teachers from './components/Teachers';
import Classes from './components/Classes';
import Attendance from './components/Attendance';
import Results from './components/Results';
import Fees from './components/Fees';
import Announcements from './components/Announcements';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard': return <Dashboard onNavigate={setCurrentPage} />;
      case 'students': return <Students />;
      case 'teachers': return <Teachers />;
      case 'classes': return <Classes />;
      case 'attendance': return <Attendance />;
      case 'results': return <Results />;
      case 'fees': return <Fees />;
      case 'announcements': return <Announcements />;
      default: return <Dashboard onNavigate={setCurrentPage} />;
    }
  };

  const getPageTitle = () => {
    const titles: Record<Page, string> = {
      dashboard: '📊 Dashboard',
      students: '👨‍🎓 Students',
      teachers: '👩‍🏫 Teachers',
      classes: '🏫 Classes',
      attendance: '📋 Attendance',
      results: '🏆 Results',
      fees: '💰 Fees',
      announcements: '📢 Announcements',
    };
    return titles[currentPage];
  };

  return (
    <div className="min-h-screen bg-gray-50/80">
      <Sidebar
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
      />

      {/* Main Content */}
      <main className="lg:ml-64 min-h-screen">
        {/* Top Bar */}
        <header className="bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-30">
          <div className="px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="lg:hidden w-10" /> {/* Spacer for mobile menu button */}
              <h2 className="text-lg font-semibold text-gray-800">{getPageTitle()}</h2>
            </div>
            <div className="flex items-center gap-3">
              <div className="hidden sm:block text-right">
                <p className="text-sm font-medium text-gray-700">GPS Mian Kalli</p>
                <p className="text-xs text-gray-400">Admin Panel</p>
              </div>
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-white text-sm font-bold shadow-sm">
                A
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-4 sm:p-6 lg:p-8">
          {renderPage()}
        </div>
      </main>
    </div>
  );
}
