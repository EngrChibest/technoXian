import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  BookOpen,
  CreditCard,
  Calendar,
  ClipboardCheck,
  Award,
  Bell,
  Users,
  Shield,
  Settings,
  LogOut,
  X,
  Inbox,
  CheckSquare,
  Globe,
  Copy,
  Check,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import logo from '../../assets/images/nav-logo.png';

const Sidebar = ({ role, user, isOpen, onClose, pendingVerifications = 0 }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [copiedId, setCopiedId] = useState(false);

  const handleCopyPortalId = () => {
    if (!user?.portalCode) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(user.portalCode).catch(() => {});
    }
    setCopiedId(true);
    setTimeout(() => setCopiedId(false), 1800);
  };

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (err) {
      console.error('Failed to log out', err);
    }
  };

  const handleNavClick = () => {
    if (window.innerWidth < 1024) onClose();
  };

  const menuByRole = {
    admin: [
      { name: 'Dashboard', icon: LayoutDashboard, path: '/portal/admin' },
      { name: 'Courses & Lessons', icon: BookOpen, path: '/portal/admin/courses' },
      {
        name: 'Payments & Approvals',
        icon: CreditCard,
        path: '/portal/admin/enrollments',
        badge: pendingVerifications,
      },
      { name: 'Attendance Register', icon: CheckSquare, path: '/portal/admin/attendance' },
      { name: 'Weekly Timetable', icon: Calendar, path: '/portal/admin/timetable' },
      { name: 'CBT Quizzes', icon: ClipboardCheck, path: '/portal/admin/quizzes' },
      { name: 'Grades & Certificates', icon: Award, path: '/portal/admin/grades' },
      { name: 'Announcements', icon: Bell, path: '/portal/admin/announcements' },
      { name: 'Website Form Leads', icon: Inbox, path: '/portal/admin/leads' },
      { name: 'Users & Access', icon: Users, path: '/portal/admin/users' },
      { name: 'System Logs', icon: Shield, path: '/portal/admin/logs' },
      { name: 'Account Settings', icon: Settings, path: '/portal/admin/settings' },
    ],
    staff: [
      { name: 'Dashboard', icon: LayoutDashboard, path: '/portal/staff' },
      { name: 'Courses & Lessons', icon: BookOpen, path: '/portal/staff/courses' },
      {
        name: 'Payments & Approvals',
        icon: CreditCard,
        path: '/portal/staff/enrollments',
        badge: pendingVerifications,
      },
      { name: 'Attendance Register', icon: CheckSquare, path: '/portal/staff/attendance' },
      { name: 'Weekly Timetable', icon: Calendar, path: '/portal/staff/timetable' },
      { name: 'CBT Quizzes', icon: ClipboardCheck, path: '/portal/staff/quizzes' },
      { name: 'Grades & Certificates', icon: Award, path: '/portal/staff/grades' },
      { name: 'Announcements', icon: Bell, path: '/portal/staff/announcements' },
      { name: 'Website Form Leads', icon: Inbox, path: '/portal/staff/leads' },
      { name: 'Account Settings', icon: Settings, path: '/portal/staff/settings' },
    ],
    student: [
      { name: 'Dashboard', icon: LayoutDashboard, path: '/portal/student' },
      { name: 'My Courses & Catalog', icon: BookOpen, path: '/portal/student/courses' },
      { name: 'Applications & Fees', icon: CreditCard, path: '/portal/student/enrollments' },
      { name: 'My Attendance', icon: CheckSquare, path: '/portal/student/attendance' },
      { name: 'Class Timetable', icon: Calendar, path: '/portal/student/timetable' },
      { name: 'CBT Quizzes', icon: ClipboardCheck, path: '/portal/student/quizzes' },
      { name: 'Grades & Certificates', icon: Award, path: '/portal/student/grades' },
      { name: 'Announcements', icon: Bell, path: '/portal/student/announcements' },
      { name: 'Account Settings', icon: Settings, path: '/portal/student/settings' },
    ],
  };

  const currentItems = menuByRole[role] || menuByRole.student;
  const idLabel = role === 'student' ? 'Reg ID' : 'Portal ID';

  return (
    <aside
      className={`fixed lg:sticky top-0 left-0 z-[60] w-64 bg-white h-screen border-r border-border flex flex-col shrink-0 shadow-2xl lg:shadow-xl shadow-primary/5 transition-transform duration-300 lg:translate-x-0 no-print ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}
    >
      {/* Brand Header */}
      <div className="px-5 py-4 shrink-0 flex items-center justify-between border-b border-border/50">
        <Link to="/" className="flex items-center gap-3 min-w-0">
          <div className="h-10 w-10 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center p-1.5 shrink-0">
            <img src={logo} alt="TechnoXian" className="h-full w-full object-contain" />
          </div>
          <div className="min-w-0">
            <h1 className="text-base font-black text-secondary leading-none tracking-tight truncate">
              TECHNO<span className="text-primary">XIAN</span>
            </h1>
            <p className="text-[10px] text-text-muted font-bold tracking-widest uppercase mt-1 truncate">
              Nigeria Portal
            </p>
          </div>
        </Link>
        <button
          type="button"
          onClick={onClose}
          className="lg:hidden p-2 hover:bg-bg-soft rounded-xl text-text-muted"
          aria-label="Close sidebar"
        >
          <X size={20} />
        </button>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto custom-scrollbar">
        <div className="px-2 mb-3 space-y-1.5">
          <p className="px-1.5 text-[10px] font-black text-text-muted uppercase tracking-[0.18em]">
            {role} Portal
          </p>
          {user?.portalCode && (
            <div className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xl bg-emerald-50/80 border border-emerald-200/80">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider shrink-0">
                {idLabel}
              </span>
              <div className="flex items-center gap-1 min-w-0">
                <span className="text-[11px] font-black text-primary-dark tracking-tight truncate">
                  {user.portalCode}
                </span>
                <button
                  type="button"
                  onClick={handleCopyPortalId}
                  title={copiedId ? 'Copied!' : `Copy ${idLabel}`}
                  className="p-0.5 rounded hover:bg-emerald-100 text-primary-dark transition-colors shrink-0"
                  aria-label={`Copy ${idLabel}`}
                >
                  {copiedId ? <Check size={12} /> : <Copy size={12} />}
                </button>
              </div>
            </div>
          )}
        </div>

        {currentItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={handleNavClick}
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-bold transition-all relative ${
                isActive
                  ? 'bg-primary text-white shadow-lg shadow-primary/25'
                  : 'text-text-muted hover:bg-emerald-50/70 hover:text-primary-dark'
              }`}
            >
              <Icon size={19} className="shrink-0" />
              <span className="text-xs truncate">{item.name}</span>
              {item.badge > 0 && (
                <span
                  className={`ml-auto text-[10px] font-black px-2 py-0.5 rounded-full ${
                    isActive
                      ? 'bg-white text-primary-dark'
                      : 'bg-amber-500 text-white animate-pulse'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer Actions */}
      <div className="p-4 border-t border-border/60 shrink-0 space-y-1.5">
        <Link
          to="/"
          className="w-full flex items-center gap-3 px-4 py-2.5 rounded-2xl font-bold text-text-muted hover:bg-bg-soft hover:text-secondary transition-all text-xs"
        >
          <Globe size={17} />
          <span>Public Website</span>
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl font-bold text-red-600 hover:bg-red-50 transition-all text-sm"
        >
          <LogOut size={18} />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
