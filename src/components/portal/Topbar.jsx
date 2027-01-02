import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  Award,
  Bell,
  CalendarCheck,
  CheckCheck,
  ChevronDown,
  CreditCard,
  FileQuestion,
  Globe,
  Inbox,
  Loader2,
  LogOut,
  Megaphone,
  Menu,
  RefreshCw,
  ShieldAlert,
  User,
  UserPlus,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { portalApi } from '../../utils/portalApi';

const CATEGORY_META = {
  lead: { icon: Inbox, bg: 'bg-emerald-50 text-emerald-700', label: 'Website Form' },
  payment: { icon: CreditCard, bg: 'bg-amber-50 text-amber-700', label: 'Billing' },
  user: { icon: UserPlus, bg: 'bg-sky-50 text-sky-700', label: 'Account' },
  system: { icon: ShieldAlert, bg: 'bg-red-50 text-red-700', label: 'System' },
  announcement: { icon: Megaphone, bg: 'bg-emerald-50 text-emerald-700', label: 'Notice' },
  grade: { icon: Award, bg: 'bg-indigo-50 text-indigo-700', label: 'Grade' },
  certificate: { icon: Award, bg: 'bg-amber-50 text-amber-700', label: 'Certificate' },
  quiz: { icon: FileQuestion, bg: 'bg-sky-50 text-sky-700', label: 'CBT Quiz' },
  attendance: { icon: CalendarCheck, bg: 'bg-teal-50 text-teal-700', label: 'Attendance' },
};

function formatRelativeTime(value) {
  if (!value) return '';
  const normalized =
    typeof value === 'string' && !value.includes('T') ? `${value.replace(' ', 'T')}Z` : value;
  const date = new Date(normalized);
  if (Number.isNaN(date.getTime())) return String(value);

  const diffSec = Math.max(0, Math.floor((Date.now() - date.getTime()) / 1000));
  if (diffSec < 60) return 'Just now';
  if (diffSec < 3600) return `${Math.floor(diffSec / 60)}m ago`;
  if (diffSec < 86400) return `${Math.floor(diffSec / 3600)}h ago`;
  if (diffSec < 604800) return `${Math.floor(diffSec / 86400)}d ago`;
  return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

const Topbar = ({ title, user, role, onMenuClick }) => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [notifFilter, setNotifFilter] = useState('all');
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [notifLoading, setNotifLoading] = useState(false);
  const [markingRead, setMarkingRead] = useState(false);

  const profileRef = useRef(null);
  const notifRef = useRef(null);
  const { logout } = useAuth();
  const navigate = useNavigate();

  const fetchNotifications = useCallback(async (silent = false) => {
    if (!silent) setNotifLoading(true);
    const res = await portalApi.getNotifications();
    if (res.ok) {
      const list = Array.isArray(res.notifications) ? res.notifications : [];
      setNotifications(list);
      setUnreadCount(
        typeof res.unreadCount === 'number'
          ? res.unreadCount
          : list.filter((n) => !n.isRead).length
      );
    }
    if (!silent) setNotifLoading(false);
  }, []);

  useEffect(() => {
    fetchNotifications(false);
    const interval = setInterval(() => fetchNotifications(true), 60000);
    return () => clearInterval(interval);
  }, [fetchNotifications, role, user?.id]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setIsNotifOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsProfileOpen(false);
        setIsNotifOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleToggleNotif = () => {
    const next = !isNotifOpen;
    setIsNotifOpen(next);
    setIsProfileOpen(false);
    if (next) {
      fetchNotifications(true);
    }
  };

  const handleNotifClick = async (item) => {
    if (!item.isRead) {
      setNotifications((prev) =>
        prev.map((n) => (n.key === item.key ? { ...n, isRead: true } : n))
      );
      setUnreadCount((prev) => Math.max(0, prev - 1));
      portalApi.markNotificationsRead([item.key]);
    }
    setIsNotifOpen(false);
    if (item.path) {
      navigate(item.path);
    }
  };

  const handleMarkAllRead = async () => {
    const unreadKeys = notifications.filter((n) => !n.isRead).map((n) => n.key);
    if (unreadKeys.length === 0) return;
    setMarkingRead(true);
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    setUnreadCount(0);
    await portalApi.markNotificationsRead(unreadKeys);
    setMarkingRead(false);
  };

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  const initials = (user?.fullName || 'TX')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join('');

  const idLabel = role === 'student' ? 'Reg ID' : 'Portal ID';
  const roleFeedLabel =
    role === 'admin' ? 'Admin Alerts' : role === 'staff' ? 'Staff Updates' : 'Your Updates';

  const visibleNotifs =
    notifFilter === 'unread' ? notifications.filter((n) => !n.isRead) : notifications;

  return (
    <header className="h-16 bg-white/90 backdrop-blur-md border-b border-border px-4 md:px-6 flex items-center justify-between sticky top-0 z-40 no-print">
      <div className="flex items-center gap-3 md:gap-4 min-w-0">
        <button
          type="button"
          onClick={onMenuClick}
          className="lg:hidden p-2.5 hover:bg-bg-soft rounded-xl text-secondary transition-colors shrink-0"
          aria-label="Open menu"
        >
          <Menu size={22} />
        </button>
        <div className="min-w-0">
          <h2 className="text-sm md:text-base font-black text-secondary truncate leading-tight">
            {title}
          </h2>
          <p className="text-[11px] text-text-muted font-semibold truncate hidden sm:block mt-0.5">
            Welcome back, <span className="text-primary-dark font-bold">{user?.fullName}</span>
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 md:gap-4">
        {user?.readOnlyRestricted && (
          <div className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-[11px] font-black">
            <ShieldAlert size={14} />
            <span>Read-Only Mode</span>
          </div>
        )}

        {/* Active Role-Scoped Notification Bell */}
        <div className="relative" ref={notifRef}>
          <button
            id="portal-notif-bell"
            type="button"
            onClick={handleToggleNotif}
            aria-label="Open notifications"
            aria-expanded={isNotifOpen}
            className={`p-2.5 rounded-xl transition-colors relative cursor-pointer ${
              isNotifOpen
                ? 'bg-emerald-50 text-primary-dark ring-2 ring-primary/20'
                : 'bg-bg-soft hover:bg-emerald-50 text-text-muted hover:text-primary-dark'
            }`}
            title="Notifications"
          >
            <Bell size={18} />
            {unreadCount > 0 && (
              <span
                id="portal-notif-badge"
                className="absolute -top-1 -right-1 min-w-[19px] h-[19px] px-1 rounded-full bg-red-500 text-white text-[10px] font-black flex items-center justify-center shadow-sm ring-2 ring-white"
              >
                {unreadCount > 9 ? '9+' : unreadCount}
              </span>
            )}
          </button>

          <AnimatePresence>
            {isNotifOpen && (
              <motion.div
                id="portal-notif-dropdown"
                initial={{ opacity: 0, y: 10, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.97 }}
                transition={{ duration: 0.16 }}
                className="absolute right-0 mt-3 w-[330px] sm:w-[400px] bg-white rounded-3xl shadow-2xl border border-border/70 overflow-hidden z-[110]"
              >
                {/* Popover Header */}
                <div className="p-4 bg-emerald-50/60 border-b border-border/50 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-black text-secondary">Notifications</h3>
                      <span className="px-2 py-0.5 rounded-full bg-white border border-emerald-200 text-primary-dark text-[10px] font-black uppercase tracking-wider">
                        {roleFeedLabel}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => fetchNotifications(false)}
                        title="Refresh notifications"
                        className="p-1.5 rounded-lg hover:bg-white text-text-muted hover:text-primary-dark transition-colors cursor-pointer"
                      >
                        <RefreshCw size={13} className={notifLoading ? 'animate-spin' : ''} />
                      </button>
                      {unreadCount > 0 && (
                        <button
                          type="button"
                          disabled={markingRead}
                          onClick={handleMarkAllRead}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white hover:bg-emerald-100/70 text-primary-dark text-[11px] font-black border border-emerald-200/80 transition-colors cursor-pointer"
                        >
                          <CheckCheck size={12} />
                          <span>Mark all read</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {/* All / Unread Filter */}
                  <div className="flex items-center gap-1.5">
                    {[
                      { id: 'all', label: `All (${notifications.length})` },
                      { id: 'unread', label: `Unread (${unreadCount})` },
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setNotifFilter(tab.id)}
                        className={`px-3 py-1 rounded-full text-[11px] font-black transition-colors cursor-pointer ${
                          notifFilter === tab.id
                            ? 'bg-secondary text-white'
                            : 'bg-white text-text-muted hover:text-secondary border border-border/60'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Notification List */}
                <div className="max-h-[380px] overflow-y-auto divide-y divide-border/40">
                  {notifLoading && notifications.length === 0 ? (
                    <div className="py-12 flex flex-col items-center justify-center gap-2 text-text-muted">
                      <Loader2 size={22} className="animate-spin text-primary" />
                      <p className="text-xs font-bold">Checking recent updates...</p>
                    </div>
                  ) : visibleNotifs.length === 0 ? (
                    <div className="py-12 px-6 text-center space-y-1.5">
                      <Bell size={28} className="text-emerald-300 mx-auto" />
                      <p className="text-xs font-black text-secondary">
                        {notifFilter === 'unread'
                          ? "You're all caught up!"
                          : 'No recent notifications yet'}
                      </p>
                      <p className="text-[11px] text-text-muted">
                        {role === 'student'
                          ? 'Announcements, enrollment updates, grades, and certificates will appear here.'
                          : 'New website form leads, payment proofs, and portal alerts will appear here.'}
                      </p>
                    </div>
                  ) : (
                    visibleNotifs.map((item) => {
                      const meta = CATEGORY_META[item.category] || CATEGORY_META.announcement;
                      const Icon = meta.icon;
                      return (
                        <button
                          key={item.key}
                          type="button"
                          onClick={() => handleNotifClick(item)}
                          className={`w-full text-left p-4 flex items-start gap-3 transition-colors cursor-pointer ${
                            item.isRead
                              ? 'bg-white hover:bg-bg-soft/70'
                              : 'bg-emerald-50/35 hover:bg-emerald-50/70'
                          }`}
                        >
                          <div
                            className={`h-9 w-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${meta.bg}`}
                          >
                            <Icon size={16} />
                          </div>
                          <div className="min-w-0 flex-1 space-y-0.5">
                            <div className="flex items-start justify-between gap-2">
                              <p
                                className={`text-xs leading-snug ${
                                  item.isRead
                                    ? 'font-bold text-secondary'
                                    : 'font-black text-secondary'
                                }`}
                              >
                                {item.title}
                              </p>
                              {!item.isRead && (
                                <span className="h-2 w-2 rounded-full bg-primary shrink-0 mt-1.5" />
                              )}
                            </div>
                            <p className="text-[11.5px] text-text-muted leading-relaxed line-clamp-2">
                              {item.message}
                            </p>
                            <div className="flex items-center gap-2 pt-1">
                              <span className="text-[10px] font-extrabold uppercase tracking-wider text-primary-dark">
                                {meta.label}
                              </span>
                              <span className="text-[10px] text-text-muted">•</span>
                              <span className="text-[10px] font-semibold text-text-muted">
                                {formatRelativeTime(item.createdAt)}
                              </span>
                            </div>
                          </div>
                        </button>
                      );
                    })
                  )}
                </div>

                {/* Popover Footer */}
                <div className="p-3 bg-bg-soft/70 border-t border-border/50 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setIsNotifOpen(false);
                      navigate(`/portal/${role}/announcements`);
                    }}
                    className="text-[11px] font-black text-primary-dark hover:underline px-2 py-1 cursor-pointer"
                  >
                    All Announcements
                  </button>
                  {(role === 'admin' || role === 'staff') && (
                    <button
                      type="button"
                      onClick={() => {
                        setIsNotifOpen(false);
                        navigate(`/portal/${role}/leads`);
                      }}
                      className="text-[11px] font-black text-secondary hover:text-primary-dark hover:underline px-2 py-1 cursor-pointer"
                    >
                      Open Website Leads &rarr;
                    </button>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="h-8 w-px bg-border mx-0.5 hidden sm:block" />

        <div className="relative" ref={profileRef}>
          <button
            type="button"
            onClick={() => {
              setIsProfileOpen(!isProfileOpen);
              setIsNotifOpen(false);
            }}
            className="flex items-center gap-2.5 p-1.5 hover:bg-bg-soft rounded-2xl transition-all group cursor-pointer"
          >
            <div className="text-right hidden sm:block">
              <p className="text-xs md:text-sm font-black text-secondary leading-none">
                {user?.fullName}
              </p>
              <p className="text-[10px] text-primary-dark font-bold uppercase tracking-wider mt-1">
                {user?.title || role}
              </p>
            </div>
            <div className="h-10 w-10 rounded-xl bg-primary text-white flex-center font-black text-xs shadow-lg shadow-primary/25 group-hover:scale-105 transition-transform">
              {initials}
            </div>
            <ChevronDown
              size={14}
              className={`text-text-muted transition-transform duration-200 ${
                isProfileOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          <AnimatePresence>
            {isProfileOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.96 }}
                className="absolute right-0 mt-3 w-64 bg-white rounded-3xl shadow-2xl border border-border/60 overflow-hidden z-[100]"
              >
                <div className="p-5 bg-emerald-50/50 border-b border-border/40">
                  <p className="text-[10px] font-black text-primary-dark uppercase tracking-[0.16em] mb-1">
                    {user?.portalCode ? `${idLabel}: ${user.portalCode}` : role}
                  </p>
                  <p className="font-black text-secondary truncate text-sm">{user?.fullName}</p>
                  <p className="text-[11px] text-text-muted font-medium truncate">{user?.email}</p>
                </div>

                <div className="p-2">
                  <button
                    type="button"
                    onClick={() => {
                      setIsProfileOpen(false);
                      navigate(`/portal/${role}/settings`);
                    }}
                    className="w-full flex items-center gap-3 p-3 rounded-xl text-xs font-bold text-text-muted hover:bg-bg-soft hover:text-secondary transition-all cursor-pointer"
                  >
                    <User size={16} /> Profile &amp; Password Settings
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsProfileOpen(false);
                      navigate('/');
                    }}
                    className="w-full flex items-center gap-3 p-3 rounded-xl text-xs font-bold text-text-muted hover:bg-bg-soft hover:text-secondary transition-all cursor-pointer"
                  >
                    <Globe size={16} /> Back to TechnoXian Website
                  </button>

                  <div className="h-px bg-border/60 my-2 mx-3" />

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 p-3 rounded-xl text-xs font-bold text-red-600 hover:bg-red-50 transition-all cursor-pointer"
                  >
                    <LogOut size={16} /> Secure Logout
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
