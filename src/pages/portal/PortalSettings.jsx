import React, { useState } from 'react';
import { User, Lock, Save, Loader2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

const PortalSettings = () => {
  const { user, updateProfile, changePassword } = useAuth();
  const { showToast } = useToast();
  const isReadOnly = Boolean(user?.readOnlyRestricted);

  const [fullName, setFullName] = useState(user?.fullName || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [title, setTitle] = useState(user?.title || '');
  const [savingProfile, setSavingProfile] = useState(false);

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [savingPassword, setSavingPassword] = useState(false);

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSavingProfile(true);
    const res = await updateProfile({
      fullName: fullName.trim(),
      phone: phone.trim(),
      title: title.trim(),
    });
    setSavingProfile(false);
    if (!res.ok) {
      showToast(res.message || 'Could not update profile.', 'error');
      return;
    }
    showToast('Profile details updated!', 'success');
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      showToast('New passwords do not match.', 'error');
      return;
    }
    setSavingPassword(true);
    const res = await changePassword({ currentPassword, newPassword });
    setSavingPassword(false);
    if (!res.ok) {
      showToast(res.message || 'Could not update password.', 'error');
      return;
    }
    showToast('Password updated successfully!', 'success');
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="bg-white rounded-[2rem] border border-border/60 p-6 md:p-8 shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <div className="h-11 w-11 rounded-2xl bg-emerald-50 text-primary flex items-center justify-center">
            <User size={20} />
          </div>
          <div>
            <h3 className="text-base font-black text-secondary">Account Profile</h3>
            <p className="text-xs text-text-muted">
              Portal ID: <span className="font-mono font-bold text-primary-dark">{user?.portalCode}</span>
            </p>
          </div>
        </div>

        <form onSubmit={handleSaveProfile} className="space-y-4">
          <div>
            <label className="block text-[10px] font-black uppercase text-text-muted mb-1">
              Full Name
            </label>
            <input
              type="text"
              required
              disabled={isReadOnly}
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full bg-bg-soft border border-border rounded-xl px-4 py-3 text-xs font-bold outline-none focus:border-primary disabled:opacity-60"
            />
          </div>
          <div>
            <label className="block text-[10px] font-black uppercase text-text-muted mb-1">
              Email Address
            </label>
            <input
              type="email"
              disabled
              value={user?.email || ''}
              className="w-full bg-slate-100 border border-border rounded-xl px-4 py-3 text-xs font-semibold text-text-muted cursor-not-allowed"
            />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-black uppercase text-text-muted mb-1">
                Phone Number
              </label>
              <input
                type="tel"
                disabled={isReadOnly}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-bg-soft border border-border rounded-xl px-4 py-3 text-xs font-semibold outline-none focus:border-primary disabled:opacity-60"
              />
            </div>
            <div>
              <label className="block text-[10px] font-black uppercase text-text-muted mb-1">
                Title / Designation
              </label>
              <input
                type="text"
                disabled={isReadOnly}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-bg-soft border border-border rounded-xl px-4 py-3 text-xs font-semibold outline-none focus:border-primary disabled:opacity-60"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={savingProfile || isReadOnly}
            className="tx-btn tx-btn-primary px-6 py-3 text-xs"
          >
            {savingProfile ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />}
            Save Profile
          </button>
        </form>
      </div>

      <div className="bg-white rounded-[2rem] border border-border/60 p-6 md:p-8 shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <div className="h-11 w-11 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
            <Lock size={20} />
          </div>
          <div>
            <h3 className="text-base font-black text-secondary">Security &amp; Password</h3>
            <p className="text-xs text-text-muted">Update your portal sign-in password</p>
          </div>
        </div>

        <form onSubmit={handleChangePassword} className="space-y-4">
          <div>
            <label className="block text-[10px] font-black uppercase text-text-muted mb-1">
              Current Password
            </label>
            <input
              type="password"
              required
              disabled={isReadOnly}
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="w-full bg-bg-soft border border-border rounded-xl px-4 py-3 text-xs font-bold outline-none focus:border-primary disabled:opacity-60"
            />
          </div>
          <div>
            <label className="block text-[10px] font-black uppercase text-text-muted mb-1">
              New Password (min 8 chars)
            </label>
            <input
              type="password"
              required
              minLength={8}
              disabled={isReadOnly}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full bg-bg-soft border border-border rounded-xl px-4 py-3 text-xs font-bold outline-none focus:border-primary disabled:opacity-60"
            />
          </div>
          <div>
            <label className="block text-[10px] font-black uppercase text-text-muted mb-1">
              Confirm New Password
            </label>
            <input
              type="password"
              required
              minLength={8}
              disabled={isReadOnly}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full bg-bg-soft border border-border rounded-xl px-4 py-3 text-xs font-bold outline-none focus:border-primary disabled:opacity-60"
            />
          </div>

          <button
            type="submit"
            disabled={savingPassword || isReadOnly}
            className="tx-btn tx-btn-primary px-6 py-3 text-xs"
          >
            {savingPassword ? <Loader2 size={15} className="animate-spin" /> : <Lock size={15} />}
            Update Password
          </button>
        </form>
      </div>
    </div>
  );
};

export default PortalSettings;
