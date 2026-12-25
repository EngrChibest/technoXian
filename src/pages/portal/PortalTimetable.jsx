import React, { useState, useEffect, useCallback } from 'react';
import { Calendar, Clock, Plus, Trash2, Edit3, MapPin, User, X, Loader2, Save } from 'lucide-react';
import { portalApi } from '../../utils/portalApi';
import { useToast } from '../../context/ToastContext';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

const emptySlot = {
  id: 0,
  courseId: 0,
  dayOfWeek: 'Saturday',
  startTime: '10:00',
  endTime: '12:00',
  roomOrLink: '',
  instructorName: '',
  topic: '',
};

const PortalTimetable = ({ role, user }) => {
  const isStaff = role === 'admin' || role === 'staff';
  const isReadOnly = Boolean(user?.readOnlyRestricted);
  const { showToast } = useToast();

  const [loading, setLoading] = useState(true);
  const [slots, setSlots] = useState([]);
  const [courses, setCourses] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(emptySlot);
  const [saving, setSaving] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    const [ttRes, ovRes] = await Promise.all([
      portalApi.getTimetable(),
      isStaff ? portalApi.getStaffOverview() : Promise.resolve({ ok: false }),
    ]);
    if (ttRes.ok) setSlots(ttRes.slots || []);
    else showToast(ttRes.message || 'Could not load timetable.', 'error');
    if (ovRes?.ok) setCourses(ovRes.courses || []);
    setLoading(false);
  }, [isStaff, showToast]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    const res = await portalApi.saveTimetableSlot(form);
    setSaving(false);
    if (!res.ok) {
      showToast(res.message || 'Failed to save timetable slot.', 'error');
      return;
    }
    showToast(res.message || 'Timetable saved!', 'success');
    setModalOpen(false);
    loadData();
  };

  const handleDelete = async (slotId) => {
    if (!window.confirm('Remove this scheduled class session?')) return;
    const res = await portalApi.deleteTimetableSlot(slotId);
    if (!res.ok) {
      showToast(res.message || 'Failed to delete slot.', 'error');
      return;
    }
    showToast('Timetable slot removed.', 'success');
    loadData();
  };

  const slotsByDay = DAYS.map((day) => ({
    day,
    items: slots.filter((s) => s.dayOfWeek === day),
  })).filter((g) => g.items.length > 0 || isStaff);

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-[2rem] border border-border/60 p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-black text-secondary flex items-center gap-2">
            <Calendar size={20} className="text-primary" /> Weekly Class &amp; Lab Schedule
          </h3>
          <p className="text-xs font-medium text-text-muted mt-0.5">
            {isStaff
              ? 'Schedule virtual, hybrid, or NXR lab sessions for your published courses.'
              : 'Live weekly sessions for your approved TechnoXian courses.'}
          </p>
        </div>
        {isStaff && !isReadOnly && (
          <button
            type="button"
            onClick={() => {
              setForm({
                ...emptySlot,
                courseId: courses[0]?.id || 0,
                instructorName: user?.fullName || '',
              });
              setModalOpen(true);
            }}
            className="tx-btn tx-btn-primary px-5 py-3 text-xs shrink-0"
          >
            <Plus size={16} /> Add Class Session
          </button>
        )}
      </div>

      {loading ? (
        <div className="py-20 flex flex-col items-center justify-center gap-2">
          <Loader2 size={28} className="animate-spin text-primary" />
          <p className="text-xs font-bold text-text-muted">Loading weekly timetable...</p>
        </div>
      ) : slots.length === 0 ? (
        <div className="bg-white rounded-[2rem] border border-border/60 p-14 text-center">
          <Calendar size={36} className="text-emerald-300 mx-auto mb-3" />
          <p className="text-sm font-black text-secondary">No Sessions Scheduled Yet</p>
          <p className="text-xs text-text-muted mt-1">
            {isStaff
              ? 'Click "Add Class Session" to publish your weekly timetable.'
              : 'Scheduled sessions for your approved courses will appear here.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {slotsByDay
            .filter((g) => g.items.length > 0)
            .map(({ day, items }) => (
              <div
                key={day}
                className="bg-white rounded-[2rem] border border-border/60 shadow-sm overflow-hidden flex flex-col"
              >
                <div className="px-6 py-4 bg-emerald-50/70 border-b border-emerald-100 flex items-center justify-between">
                  <h4 className="text-sm font-black text-primary-dark uppercase tracking-wider">
                    {day}
                  </h4>
                  <span className="text-[10px] font-black bg-white text-primary px-2.5 py-0.5 rounded-full border border-emerald-200">
                    {items.length} Session{items.length > 1 ? 's' : ''}
                  </span>
                </div>
                <div className="p-4 space-y-3">
                  {items.map((slot) => (
                    <div
                      key={slot.id}
                      className="p-4 rounded-2xl bg-bg-soft border border-border/50 space-y-2"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="text-[10px] font-black text-primary uppercase">
                            {slot.courseCode}
                          </span>
                          <p className="text-xs font-black text-secondary">{slot.courseTitle}</p>
                        </div>
                        {isStaff && !isReadOnly && (
                          <div className="flex gap-1">
                            <button
                              type="button"
                              onClick={() => {
                                setForm({
                                  id: slot.id,
                                  courseId: slot.courseId,
                                  dayOfWeek: slot.dayOfWeek,
                                  startTime: slot.startTime,
                                  endTime: slot.endTime,
                                  roomOrLink: slot.roomOrLink || '',
                                  instructorName: slot.instructorName || '',
                                  topic: slot.topic || '',
                                });
                                setModalOpen(true);
                              }}
                              className="p-1.5 rounded-lg hover:bg-white text-text-muted hover:text-primary"
                            >
                              <Edit3 size={13} />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDelete(slot.id)}
                              className="p-1.5 rounded-lg hover:bg-red-50 text-red-500"
                            >
                              <Trash2 size={13} />
                            </button>
                          </div>
                        )}
                      </div>

                      {slot.topic && (
                        <p className="text-[11px] font-semibold text-secondary">{slot.topic}</p>
                      )}

                      <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] font-bold text-text-muted pt-1">
                        <span className="flex items-center gap-1 text-primary-dark">
                          <Clock size={12} /> {slot.startTime} - {slot.endTime}
                        </span>
                        {slot.instructorName && (
                          <span className="flex items-center gap-1">
                            <User size={12} /> {slot.instructorName}
                          </span>
                        )}
                        {slot.roomOrLink && (
                          <span className="flex items-center gap-1 truncate max-w-full">
                            <MapPin size={12} /> {slot.roomOrLink}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
        </div>
      )}

      {modalOpen && (
        <div className="fixed inset-0 z-[120] bg-secondary/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-[2rem] shadow-2xl border border-border overflow-hidden">
            <div className="p-6 border-b border-border/50 flex items-center justify-between">
              <h3 className="text-base font-black text-secondary">
                {form.id ? 'Edit Timetable Slot' : 'Add Timetable Slot'}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-2 rounded-xl hover:bg-bg-soft text-text-muted"
              >
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handleSave} className="p-6 space-y-4">
              <div>
                <label className="block text-[10px] font-black uppercase text-text-muted mb-1">
                  Course
                </label>
                <select
                  required
                  value={form.courseId}
                  onChange={(e) => setForm({ ...form, courseId: Number(e.target.value) })}
                  className="w-full bg-bg-soft border border-border rounded-xl px-3.5 py-2.5 text-xs font-bold"
                >
                  <option value={0}>Select a course...</option>
                  {courses.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.code} — {c.title}
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-[10px] font-black uppercase text-text-muted mb-1">
                    Day
                  </label>
                  <select
                    value={form.dayOfWeek}
                    onChange={(e) => setForm({ ...form, dayOfWeek: e.target.value })}
                    className="w-full bg-bg-soft border border-border rounded-xl px-3 py-2.5 text-xs font-bold"
                  >
                    {DAYS.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase text-text-muted mb-1">
                    Start
                  </label>
                  <input
                    type="time"
                    required
                    value={form.startTime}
                    onChange={(e) => setForm({ ...form, startTime: e.target.value })}
                    className="w-full bg-bg-soft border border-border rounded-xl px-3 py-2.5 text-xs font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase text-text-muted mb-1">
                    End
                  </label>
                  <input
                    type="time"
                    required
                    value={form.endTime}
                    onChange={(e) => setForm({ ...form, endTime: e.target.value })}
                    className="w-full bg-bg-soft border border-border rounded-xl px-3 py-2.5 text-xs font-bold"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-black uppercase text-text-muted mb-1">
                  Topic / Lab Activity (Optional)
                </label>
                <input
                  type="text"
                  value={form.topic}
                  onChange={(e) => setForm({ ...form, topic: e.target.value })}
                  placeholder="e.g. Sensor Calibration & Motor Control"
                  className="w-full bg-bg-soft border border-border rounded-xl px-3.5 py-2.5 text-xs font-semibold"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-black uppercase text-text-muted mb-1">
                    Instructor
                  </label>
                  <input
                    type="text"
                    value={form.instructorName}
                    onChange={(e) => setForm({ ...form, instructorName: e.target.value })}
                    className="w-full bg-bg-soft border border-border rounded-xl px-3.5 py-2.5 text-xs font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase text-text-muted mb-1">
                    Room / Meeting Link
                  </label>
                  <input
                    type="text"
                    value={form.roomOrLink}
                    onChange={(e) => setForm({ ...form, roomOrLink: e.target.value })}
                    placeholder="NXR Lab 1 or Zoom URL"
                    className="w-full bg-bg-soft border border-border rounded-xl px-3.5 py-2.5 text-xs font-semibold"
                  />
                </div>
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
                  {saving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
                  Save Slot
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default PortalTimetable;
