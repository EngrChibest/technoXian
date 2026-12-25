import React, { useState, useEffect, useCallback } from 'react';
import {
  Users,
  UserPlus,
  Shield,
  Lock,
  Search,
  X,
  Loader2,
  Save,
  AlertTriangle,
} from 'lucide-react';
import { authApi, portalApi, formatDateTime } from '../../utils/portalApi';
import { useToast } from '../../context/ToastContext';

const PortalUsers = ({ user }) => {
  const isReadOnly = Boolean(user?.readOnlyRestricted);
  const { showToast } = useToast();

  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');

  // Create Account Modal
  const [createOpen, setCreateOpen] = useState(false);
  const [createForm, setCreateForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    title: '',
    role: 'staff',
    password: '',
  });
  const [creating, setCreating] = useState(false);

  // Peak Point-Style Access & Role Control Modal
  const [accessTarget, setAccessTarget] = useState(null);
  const [accessForm, setAccessForm] = useState({
    role: 'staff',
    title: '',
    isActive: true,
    accessRestricted: false,
    readOnlyRestricted: false,
    adminDashboardRestricted: false,
    restrictionReason: '',
  });
  const [savingAccess, setSavingAccess] = useState(false);

  const loadUsers = useCallback(async () => {
    setLoading(true);
    const res = await portalApi.getStaffOverview();
    if (res.ok) setUsers(res.users || []);
    else showToast(res.message || 'Could not load users.', 'error');
    setLoading(false);
  }, [showToast]);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  const handleCreateUser = async (e) => {
    e.preventDefault();
    setCreating(true);
    const res = await authApi.createStaff(createForm);
    setCreating(false);
    if (!res.ok) {
      showToast(res.message || 'Could not create account.', 'error');
      return;
    }
    showToast(res.message || 'Account created!', 'success');
    setCreateOpen(false);
    setCreateForm({ fullName: '', email: '', phone: '', title: '', role: 'staff', password: '' });
    loadUsers();
  };

  const openAccessModal = (target) => {
    setAccessTarget(target);
    setAccessForm({
      role: target.role,
      title: target.title || '',
      isActive: Boolean(target.isActive),
      accessRestricted: Boolean(target.accessRestricted),
      readOnlyRestricted: Boolean(target.readOnlyRestricted),
      adminDashboardRestricted: Boolean(target.adminDashboardRestricted),
      restrictionReason: target.restrictionReason || '',
    });
  };

  const handleSaveAccess = async (e) => {
    e.preventDefault();
    if (!accessTarget) return;
    setSavingAccess(true);
    const res = await authApi.updateUserAccess({
      userId: accessTarget.id,
      ...accessForm,
    });
    setSavingAccess(false);
    if (!res.ok) {
      showToast(res.message || 'Could not update access controls.', 'error');
      return;
    }
    showToast('User access & role updated!', 'success');
    setAccessTarget(null);
    loadUsers();
  };

  const filtered = users.filter((u) => {
    if (roleFilter !== 'all' && u.role !== roleFilter) return false;
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      u.fullName.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q) ||
      (u.portalCode || '').toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-[2rem] border border-border/60 p-6 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3 flex-1">
          <div className="relative flex-1 min-w-[220px] max-w-md">
            <Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search users by name, email, or ID..."
              className="w-full bg-bg-soft border border-border rounded-2xl pl-10 pr-4 py-2.5 text-xs font-semibold outline-none focus:border-primary"
            />
          </div>
          <div className="flex gap-1.5 bg-bg-soft p-1 rounded-xl border border-border/60">
            {['all', 'admin', 'staff', 'student'].map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRoleFilter(r)}
                className={`px-3 py-1.5 rounded-lg text-[11px] font-black uppercase ${
                  roleFilter === r ? 'bg-primary text-white' : 'text-text-muted hover:text-secondary'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
        {!isReadOnly && (
          <button
            type="button"
            onClick={() => setCreateOpen(true)}
            className="tx-btn tx-btn-primary px-5 py-3 text-xs shrink-0"
          >
            <UserPlus size={16} /> Create User Account
          </button>
        )}
      </div>

      <div className="bg-white rounded-[2rem] border border-border/60 shadow-sm overflow-hidden">
        {loading ? (
          <div className="py-20 flex flex-col items-center justify-center gap-2">
            <Loader2 size={28} className="animate-spin text-primary" />
            <p className="text-xs font-bold text-text-muted">Loading users...</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-bg-soft border-b border-border/60 text-[10px] font-black uppercase text-text-muted">
                  <th className="px-6 py-4">User</th>
                  <th className="px-6 py-4">Role &amp; Title</th>
                  <th className="px-6 py-4">Access Status</th>
                  <th className="px-6 py-4">Last Login / Joined</th>
                  <th className="px-6 py-4 text-right">Access Control</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/40">
                {filtered.map((u) => (
                  <tr key={u.id} className="hover:bg-bg-soft/40">
                    <td className="px-6 py-4">
                      <p className="font-black text-secondary">{u.fullName}</p>
                      <p className="text-[11px] text-text-muted">
                        {u.portalCode} &bull; {u.email}
                      </p>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase ${
                          u.role === 'admin'
                            ? 'bg-purple-50 text-purple-700'
                            : u.role === 'staff'
                            ? 'bg-sky-50 text-sky-700'
                            : 'bg-emerald-50 text-emerald-700'
                        }`}
                      >
                        {u.role}
                      </span>
                      {u.title && <p className="text-[11px] text-text-muted mt-1">{u.title}</p>}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-wrap gap-1.5">
                        {!u.isActive || u.accessRestricted ? (
                          <span className="px-2.5 py-0.5 rounded-full bg-red-50 text-red-700 border border-red-200 text-[10px] font-black uppercase">
                            Locked Out
                          </span>
                        ) : (
                          <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-black uppercase">
                            Active
                          </span>
                        )}
                        {u.readOnlyRestricted && (
                          <span className="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200 text-[10px] font-black uppercase">
                            Read-Only
                          </span>
                        )}
                        {u.adminDashboardRestricted && (
                          <span className="px-2.5 py-0.5 rounded-full bg-orange-50 text-orange-800 border border-orange-200 text-[10px] font-black uppercase">
                            Admin Paused
                          </span>
                        )}
                      </div>
                      {u.restrictionReason && (
                        <p className="text-[10px] text-red-600 font-semibold mt-1">
                          {u.restrictionReason}
                        </p>
                      )}
                    </td>
                    <td className="px-6 py-4 text-text-muted">
                      <p>{u.lastLoginAt ? formatDateTime(u.lastLoginAt) : 'Never signed in'}</p>
                      <p className="text-[10px]">Joined {formatDateTime(u.createdAt)}</p>
                    </td>
                    <td className="px-6 py-4 text-right">
                      {u.id === user?.id ? (
                        <span className="text-[11px] font-bold text-text-muted italic">
                          Current Session
                        </span>
                      ) : (
                        !isReadOnly && (
                          <button
                            type="button"
                            onClick={() => openAccessModal(u)}
                            className="px-3.5 py-1.5 rounded-xl bg-bg-soft hover:bg-emerald-50 border border-border hover:border-primary text-secondary hover:text-primary font-black text-[11px] inline-flex items-center gap-1.5"
                          >
                            <Shield size={13} /> Manage Access
                          </button>
                        )
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Create Staff/Admin/Student Account Modal */}
      {createOpen && (
        <div className="fixed inset-0 z-[120] bg-secondary/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-[2rem] shadow-2xl border border-border overflow-hidden">
            <div className="p-6 border-b border-border/50 flex items-center justify-between">
              <h3 className="text-base font-black text-secondary">Create Portal Account</h3>
              <button
                type="button"
                onClick={() => setCreateOpen(false)}
                className="p-2 rounded-xl hover:bg-bg-soft text-text-muted"
              >
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handleCreateUser} className="p-6 space-y-4">
              <div>
                <label className="block text-[10px] font-black uppercase text-text-muted mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={createForm.fullName}
                  onChange={(e) => setCreateForm({ ...createForm, fullName: e.target.value })}
                  className="w-full bg-bg-soft border border-border rounded-xl px-3.5 py-2.5 text-xs font-bold"
                />
              </div>
              <div>
                <label className="block text-[10px] font-black uppercase text-text-muted mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={createForm.email}
                  onChange={(e) => setCreateForm({ ...createForm, email: e.target.value })}
                  className="w-full bg-bg-soft border border-border rounded-xl px-3.5 py-2.5 text-xs font-bold"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-black uppercase text-text-muted mb-1">
                    Role
                  </label>
                  <select
                    value={createForm.role}
                    onChange={(e) => setCreateForm({ ...createForm, role: e.target.value })}
                    className="w-full bg-bg-soft border border-border rounded-xl px-3 py-2.5 text-xs font-bold"
                  >
                    <option value="staff">Staff / Instructor</option>
                    <option value="admin">Administrator</option>
                    <option value="student">Student</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase text-text-muted mb-1">
                    Title
                  </label>
                  <input
                    type="text"
                    value={createForm.title}
                    onChange={(e) => setCreateForm({ ...createForm, title: e.target.value })}
                    placeholder="e.g. Robotics Coach"
                    className="w-full bg-bg-soft border border-border rounded-xl px-3 py-2.5 text-xs font-semibold"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-black uppercase text-text-muted mb-1">
                    Phone
                  </label>
                  <input
                    type="tel"
                    value={createForm.phone}
                    onChange={(e) => setCreateForm({ ...createForm, phone: e.target.value })}
                    className="w-full bg-bg-soft border border-border rounded-xl px-3 py-2.5 text-xs font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase text-text-muted mb-1">
                    Temp Password (8+)
                  </label>
                  <input
                    type="password"
                    required
                    minLength={8}
                    value={createForm.password}
                    onChange={(e) => setCreateForm({ ...createForm, password: e.target.value })}
                    className="w-full bg-bg-soft border border-border rounded-xl px-3 py-2.5 text-xs font-bold"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setCreateOpen(false)}
                  className="tx-btn tx-btn-outline px-5 py-2.5 text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={creating}
                  className="tx-btn tx-btn-primary px-6 py-2.5 text-xs"
                >
                  {creating && <Loader2 size={14} className="animate-spin" />}
                  Create Account
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Peak Point-Style Access & Role Control Modal */}
      {accessTarget && (
        <div className="fixed inset-0 z-[120] bg-secondary/45 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-[2rem] shadow-2xl border border-border overflow-hidden">
            <div className="p-6 border-b border-border/50 flex items-center justify-between bg-bg-soft/40">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-2xl bg-primary text-white">
                  <Lock size={18} />
                </div>
                <div>
                  <h3 className="text-base font-black text-secondary">Access &amp; Role Control</h3>
                  <p className="text-xs font-semibold text-text-muted">
                    {accessTarget.fullName} &bull; {accessTarget.email}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setAccessTarget(null)}
                className="p-2 rounded-xl hover:bg-bg-soft text-text-muted"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSaveAccess} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-black uppercase text-text-muted mb-1">
                    Account Role
                  </label>
                  <select
                    value={accessForm.role}
                    onChange={(e) => setAccessForm({ ...accessForm, role: e.target.value })}
                    className="w-full bg-bg-soft border border-border rounded-xl px-3.5 py-2.5 text-xs font-bold"
                  >
                    <option value="student">Student</option>
                    <option value="staff">Staff / Instructor</option>
                    <option value="admin">Administrator</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase text-text-muted mb-1">
                    Job Title
                  </label>
                  <input
                    type="text"
                    value={accessForm.title}
                    onChange={(e) => setAccessForm({ ...accessForm, title: e.target.value })}
                    className="w-full bg-bg-soft border border-border rounded-xl px-3.5 py-2.5 text-xs font-semibold"
                  />
                </div>
              </div>

              <div className="space-y-2.5 pt-1">
                <label className="flex items-start gap-3 p-3.5 rounded-2xl border border-red-200 bg-red-50/40 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={accessForm.accessRestricted}
                    onChange={(e) =>
                      setAccessForm({
                        ...accessForm,
                        accessRestricted: e.target.checked,
                        isActive: !e.target.checked,
                      })
                    }
                    className="mt-0.5"
                  />
                  <div>
                    <p className="text-xs font-black text-red-800">Full Portal Lockout</p>
                    <p className="text-[11px] text-red-700/80">
                      Immediately terminates active sessions and blocks sign-in.
                    </p>
                  </div>
                </label>

                <label className="flex items-start gap-3 p-3.5 rounded-2xl border border-amber-200 bg-amber-50/40 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={accessForm.readOnlyRestricted}
                    onChange={(e) =>
                      setAccessForm({ ...accessForm, readOnlyRestricted: e.target.checked })
                    }
                    className="mt-0.5"
                  />
                  <div>
                    <p className="text-xs font-black text-amber-900">Read-Only Mode (Block Edits)</p>
                    <p className="text-[11px] text-amber-800/80">
                      User can sign in and view pages, but PHP server blocks all writes, grading, and approvals.
                    </p>
                  </div>
                </label>

                {accessForm.role === 'admin' && (
                  <label className="flex items-start gap-3 p-3.5 rounded-2xl border border-orange-200 bg-orange-50/40 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={accessForm.adminDashboardRestricted}
                      onChange={(e) =>
                        setAccessForm({
                          ...accessForm,
                          adminDashboardRestricted: e.target.checked,
                        })
                      }
                      className="mt-0.5"
                    />
                    <div>
                      <p className="text-xs font-black text-orange-900">
                        Pause Admin Dashboard (Switch Temporarily to Staff)
                      </p>
                      <p className="text-[11px] text-orange-800/80">
                        Demotes admin to Staff portal without removing their Admin role record.
                      </p>
                    </div>
                  </label>
                )}
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase text-text-muted mb-1">
                  Restriction / Audit Note (Optional)
                </label>
                <input
                  type="text"
                  value={accessForm.restrictionReason}
                  onChange={(e) =>
                    setAccessForm({ ...accessForm, restrictionReason: e.target.value })
                  }
                  placeholder="Reason logged to System Activity Logs..."
                  className="w-full bg-bg-soft border border-border rounded-xl px-3.5 py-2.5 text-xs font-semibold"
                />
              </div>

              <div className="p-3 rounded-xl bg-bg-soft text-[11px] text-text-muted flex items-center gap-2">
                <AlertTriangle size={14} className="text-amber-600 shrink-0" />
                Every access change is permanently recorded in System Activity Logs.
              </div>

              <div className="flex justify-end gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setAccessTarget(null)}
                  className="tx-btn tx-btn-outline px-5 py-2.5 text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingAccess}
                  className="tx-btn tx-btn-primary px-6 py-2.5 text-xs"
                >
                  {savingAccess ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
                  Apply Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default PortalUsers;
