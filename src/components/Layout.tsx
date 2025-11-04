import React, { useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Clock, 
  FileText, 
  CheckSquare, 
  Users, 
  Info, 
  Phone,
  LogOut,
  Settings,
  User,
  Menu,
  X,
  ChevronDown,
  FolderKanban,
  BarChart,
  Bell,
  CalendarDays,
  CreditCard,
  HelpCircle,
  Shield
} from 'lucide-react';

export function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);

  const isActive = (path: string) => location.pathname === path;

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className={`
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
        fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transition-transform duration-300 ease-in-out
        md:relative md:translate-x-0
      `}>
        <div className="flex items-center justify-between p-4">
          <h1 className="text-2xl font-bold text-indigo-600">TaskMaster</h1>
          <button 
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-4 border-b">
          <div 
            className="flex items-center cursor-pointer"
            onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
          >
            <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
              <span className="text-indigo-600 font-semibold">CP</span>
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-700">Chinmay Pingle</p>
              <p className="text-xs text-gray-500">Developer</p>
            </div>
            <ChevronDown className="w-4 h-4 ml-auto text-gray-500" />
          </div>

          {isProfileDropdownOpen && (
            <div className="mt-3 space-y-2">
              <NavLink to="/profile" icon={<User />} isActive={isActive('/profile')}>
                Profile
              </NavLink>
              <NavLink to="/settings" icon={<Settings />} isActive={isActive('/settings')}>
                Settings
              </NavLink>
            </div>
          )}
        </div>

        <nav className="mt-6">
          <NavLink to="/dashboard" icon={<LayoutDashboard />} isActive={isActive('/dashboard')}>
            Dashboard
          </NavLink>
          <NavLink to="/projects" icon={<FolderKanban />} isActive={isActive('/projects')}>
            Projects
          </NavLink>
          <NavLink to="/time-tracking" icon={<Clock />} isActive={isActive('/time-tracking')}>
            Time Tracking
          </NavLink>
          <NavLink to="/templates" icon={<FileText />} isActive={isActive('/templates')}>
            Templates
          </NavLink>
          <NavLink to="/task-completion" icon={<CheckSquare />} isActive={isActive('/task-completion')}>
            Task Completion
          </NavLink>
          <NavLink to="/employee-stats" icon={<Users />} isActive={isActive('/employee-stats')}>
            Employee Stats
          </NavLink>
          <NavLink to="/reports" icon={<BarChart />} isActive={isActive('/reports')}>
            Reports
          </NavLink>
          <NavLink to="/calendar" icon={<CalendarDays />} isActive={isActive('/calendar')}>
            Calendar
          </NavLink>
          <NavLink to="/notifications" icon={<Bell />} isActive={isActive('/notifications')}>
            Notifications
          </NavLink>
          <NavLink to="/about" icon={<Info />} isActive={isActive('/about')}>
            About Us
          </NavLink>
          <NavLink to="/contact" icon={<Phone />} isActive={isActive('/contact')}>
            Contact
          </NavLink>
          <NavLink to="/billing" icon={<CreditCard />} isActive={isActive('/billing')}>
            Billing
          </NavLink>
          <NavLink to="/audit-logs" icon={<Shield />} isActive={isActive('/audit-logs')}>
            Audit Logs
          </NavLink>
          <NavLink to="/help" icon={<HelpCircle />} isActive={isActive('/help')}>
            Help
          </NavLink>
          <button 
            onClick={handleLogout}
            className="w-full flex items-center px-4 py-3 text-gray-600 hover:bg-indigo-50 hover:text-indigo-600 transition-colors mt-8"
          >
            <LogOut className="w-5 h-5 mr-3" />
            Logout
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1">
        <header className="bg-white shadow-sm">
          <div className="flex items-center justify-between px-4 py-3">
            <button 
              className="md:hidden"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Menu className="w-6 h-6" />
            </button>
            <div className="flex items-center space-x-4">
              <button className="p-2 hover:bg-gray-100 rounded-full">
                {/* Add notification bell or other header items */}
              </button>
            </div>
          </div>
        </header>
        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

function NavLink({ to, icon, children, isActive }: { 
  to: string; 
  icon: React.ReactNode; 
  children: React.ReactNode;
  isActive: boolean;
}) {
  return (
    <Link
      to={to}
      className={`flex items-center px-4 py-3 ${
        isActive 
          ? 'bg-indigo-50 text-indigo-600' 
          : 'text-gray-600 hover:bg-indigo-50 hover:text-indigo-600'
      } transition-colors`}
    >
      <span className="w-5 h-5 mr-3">{icon}</span>
      {children}
    </Link>
  );
}