import React, { useState, useEffect, useCallback } from 'react';
import { Bell, Plus, Trash2, X, Loader2, Send, Megaphone } from 'lucide-react';
import { portalApi, formatDateTime } from '../../utils/portalApi';
import { useToast } from '../../context/ToastContext';

const PortalAnnouncements = ({ role, user }) => {
  const isStaff = role === 'admin' || role === 'staff';
  const isReadOnly = Boolean(user?.readOnlyRestricted);
  const { showToast } = useToast();

  const [loading, setLoading] = useState(true);
  const [items, setItems] = useState([]);
  const [courses, setCourses] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ audience: 'all', courseId: 0, title: '', body: '' });
  const [saving, setSaving] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    const [aRes, ovRes] = await Promise.all([
      portalApi.getAnnouncements(),
      isStaff ? portalApi.getStaffOverview() : Promise.resolve({ ok: false }),
    ]);
    if (aRes.ok) setItems(aRes.announcements || []);
    else showToast(aRes.message || 'Could not load announcements.', 'error');
    if (ovRes?.ok) setCourses(ovRes.courses || []);
    setLoading(false);
  }, [isStaff, showToast]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handlePost = async (e) => {
    e.preventDefault();
    setSaving(true);
    const res = await portalApi.createAnnouncement({
      audience: form.audience,
      courseId: form.audience === 'course' ? Number(form.courseId) : null,
      title: form.title.trim(),
      body: form.body.trim(),
    });
    setSaving(false);
    if (!res.ok) {
      showToast(res.message || 'Failed to post announcement.', 'error');
      return;
    }
    showToast('Announcement published!', 'success');
    setModalOpen(false);
    setForm({ audience: 'all', courseId: 0, title: '', body: '' });
    loadData();
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this announcement?')) return;
    const res = await portalApi.deleteAnnouncement(id);
    if (!res.ok) {
      showToast(res.message || 'Failed to delete announcement.', 'error');
      return;
    }
    showToast('Announcement removed.', 'success');
    loadData();
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-[2rem] border border-border/60 p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-black text-secondary flex items-center gap-2">
            <Megaphone size={20} className="text-primary" /> Announcements &amp; Broadcasts
          </h3>
          <p className="text-xs font-medium text-text-muted mt-0.5">
            Important notices from TechnoXian Nigeria administration and course instructors.
          </p>
        </div>
        {isStaff && !isReadOnly && (
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="tx-btn tx-btn-primary px-5 py-3 text-xs shrink-0"
          >
            <Plus size={16} /> Post Announcement
          </button>
        )}
      </div>

      {loading ? (
        <div className="py-20 flex flex-col items-center justify-center gap-2">
          <Loader2 size={28} className="animate-spin text-primary" />
          <p className="text-xs font-bold text-text-muted">Loading announcements...</p>
        </div>
      ) : items.length === 0 ? (
        <div className="bg-white rounded-[2rem] border border-border/60 p-14 text-center">
          <Bell size={34} className="text-emerald-300 mx-auto mb-2" />
          <p className="text-sm font-black text-secondary">No Announcements Yet</p>
        </div>
      ) : (
        <div className="space-y-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-[2rem] border border-border/60 p-6 shadow-sm space-y-2.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-primary-dark text-[10px] font-black uppercase">
                    {item.courseCode ? `${item.courseCode} • ${item.courseTitle}` : `Global (${item.audience})`}
                  </span>
                  <span className="text-[11px] font-semibold text-text-muted">
                    By {item.authorName} &bull; {formatDateTime(item.createdAt)}
                  </span>
                </div>
                {isStaff && !isReadOnly && (
                  <button
                    type="button"
                    onClick={() => handleDelete(item.id)}
                    className="p-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-600"
                    title="Delete Announcement"
                  >
                    <Trash2 size={14} />
                  </button>
                )}
              </div>
              <h4 className="text-base font-black text-secondary">{item.title}</h4>
              <p className="text-xs text-text-muted leading-relaxed whitespace-pre-wrap">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      )}

      {modalOpen && (
        <div className="fixed inset-0 z-[120] bg-secondary/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-[2rem] shadow-2xl border border-border overflow-hidden">
            <div className="p-6 border-b border-border/50 flex items-center justify-between">
              <h3 className="text-base font-black text-secondary">New Announcement</h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-2 rounded-xl hover:bg-bg-soft text-text-muted"
              >
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handlePost} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-black uppercase text-text-muted mb-1">
                    Audience
                  </label>
                  <select
                    value={form.audience}
                    onChange={(e) => setForm({ ...form, audience: e.target.value })}
                    className="w-full bg-bg-soft border border-border rounded-xl px-3 py-2.5 text-xs font-bold"
                  >
                    <option value="all">Everyone (Portal-Wide)</option>
                    <option value="students">All Students</option>
                    <option value="staff">Staff Only</option>
                    <option value="course">Specific Course</option>
                  </select>
                </div>
                {form.audience === 'course' && (
                  <div>
                    <label className="block text-[10px] font-black uppercase text-text-muted mb-1">
                      Select Course
                    </label>
                    <select
                      required
                      value={form.courseId}
                      onChange={(e) => setForm({ ...form, courseId: Number(e.target.value) })}
                      className="w-full bg-bg-soft border border-border rounded-xl px-3 py-2.5 text-xs font-bold"
                    >
                      <option value={0}>Choose course...</option>
                      {courses.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.code} — {c.title}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>
              <div>
                <label className="block text-[10px] font-black uppercase text-text-muted mb-1">
                  Title
                </label>
                <input
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="e.g. Saturday Robotics Lab Rescheduled"
                  className="w-full bg-bg-soft border border-border rounded-xl px-3.5 py-2.5 text-xs font-bold"
                />
              </div>
              <div>
                <label className="block text-[10px] font-black uppercase text-text-muted mb-1">
                  Message
                </label>
                <textarea
                  rows={5}
                  required
                  value={form.body}
                  onChange={(e) => setForm({ ...form, body: e.target.value })}
                  placeholder="Write your announcement message..."
                  className="w-full bg-bg-soft border border-border rounded-xl p-3.5 text-xs font-medium"
                />
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="tx-btn tx-btn-outline px-5 py-2.5 text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="tx-btn tx-btn-primary px-6 py-2.5 text-xs"
                >
                  {saving ? <Loader2 size={14} className="animate-spin" /> : <Send size={14} />}
                  Publish
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default PortalAnnouncements;
