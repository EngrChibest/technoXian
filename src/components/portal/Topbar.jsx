import React, { useState, useRef, useEffect } from 'react';
import { Menu, LogOut, ChevronDown, User, ShieldAlert, Globe, Bell } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Topbar = ({ title, user, role, onMenuClick }) => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const dropdownRef = useRef(null);
  const { logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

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

        <button
          type="button"
          onClick={() => navigate(`/portal/${role}/announcements`)}
          className="p-2.5 rounded-xl bg-bg-soft hover:bg-emerald-50 text-text-muted hover:text-primary-dark transition-colors relative"
          title="Announcements"
        >
          <Bell size={18} />
        </button>

        <div className="h-8 w-px bg-border mx-0.5 hidden sm:block" />

        <div className="relative" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            className="flex items-center gap-2.5 p-1.5 hover:bg-bg-soft rounded-2xl transition-all group"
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
                    className="w-full flex items-center gap-3 p-3 rounded-xl text-xs font-bold text-text-muted hover:bg-bg-soft hover:text-secondary transition-all"
                  >
                    <User size={16} /> Profile &amp; Password Settings
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsProfileOpen(false);
                      navigate('/');
                    }}
                    className="w-full flex items-center gap-3 p-3 rounded-xl text-xs font-bold text-text-muted hover:bg-bg-soft hover:text-secondary transition-all"
                  >
                    <Globe size={16} /> Back to TechnoXian Website
                  </button>

                  <div className="h-px bg-border/60 my-2 mx-3" />

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 p-3 rounded-xl text-xs font-bold text-red-600 hover:bg-red-50 transition-all"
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
