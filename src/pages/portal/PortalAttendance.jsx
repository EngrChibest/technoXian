import React, { useState, useEffect, useCallback } from 'react';
import {
  CheckSquare,
  Save,
  Loader2,
  Calendar,
  CheckCircle2,
  XCircle,
  Clock,
  ShieldCheck,
} from 'lucide-react';
import { portalApi, formatShortDate } from '../../utils/portalApi';
import { useToast } from '../../context/ToastContext';

const PortalAttendance = ({ role, user }) => {
  const isStaff = role === 'admin' || role === 'staff';
  const isReadOnly = Boolean(user?.readOnlyRestricted);
  const { showToast } = useToast();

  const [loading, setLoading] = useState(true);
  const [courses, setCourses] = useState([]);
  const [selectedCourseId, setSelectedCourseId] = useState(0);
  const [sessionDate, setSessionDate] = useState(() => new Date().toISOString().slice(0, 10));

  // Staff roster state
  const [roster, setRoster] = useState([]);
  const [marks, setMarks] = useState({});
  const [recentDates, setRecentDates] = useState([]);
  const [saving, setSaving] = useState(false);

  // Student history state
  const [studentSummary, setStudentSummary] = useState(null);
  const [studentHistory, setStudentHistory] = useState([]);

  useEffect(() => {
    const init = async () => {
      setLoading(true);
      if (isStaff) {
        const res = await portalApi.getStaffOverview();
        if (res.ok) {
          const list = res.courses || [];
          setCourses(list);
          if (list.length > 0) setSelectedCourseId(list[0].id);
        }
        setLoading(false);
      } else {
        const res = await portalApi.getAttendance();
        if (res.ok) {
          setStudentSummary(res.summary || null);
          setStudentHistory(res.history || []);
        } else {
          showToast(res.message || 'Could not load attendance history.', 'error');
        }
        setLoading(false);
      }
    };
    init();
  }, [isStaff, showToast]);

  const loadRoster = useCallback(async () => {
    if (!isStaff || !selectedCourseId) return;
    setLoading(true);
    const res = await portalApi.getAttendance(selectedCourseId, sessionDate);
    if (res.ok) {
      const rList = res.roster || [];
      setRoster(rList);
      setRecentDates(res.recentDates || []);
      const existing = res.records || {};
      const nextMarks = {};
      rList.forEach((s) => {
        nextMarks[s.studentId] = {
          status: existing[s.studentId]?.status || 'present',
          remarks: existing[s.studentId]?.remarks || '',
        };
      });
      setMarks(nextMarks);
    } else {
      showToast(res.message || 'Failed to load attendance sheet.', 'error');
    }
    setLoading(false);
  }, [isStaff, selectedCourseId, sessionDate, showToast]);

  useEffect(() => {
    if (isStaff && selectedCourseId) loadRoster();
  }, [isStaff, selectedCourseId, sessionDate, loadRoster]);

  const handleMarkAll = (status) => {
    setMarks((prev) => {
      const next = { ...prev };
      roster.forEach((s) => {
        next[s.studentId] = { ...(next[s.studentId] || {}), status };
      });
      return next;
    });
  };

  const handleSave = async () => {
    if (!selectedCourseId || roster.length === 0) return;
    setSaving(true);
    const entries = roster.map((s) => ({
      studentId: s.studentId,
      status: marks[s.studentId]?.status || 'present',
      remarks: marks[s.studentId]?.remarks || '',
    }));
    const res = await portalApi.saveAttendanceBatch({
      courseId: selectedCourseId,
      sessionDate,
      entries,
    });
    setSaving(false);
    if (!res.ok) {
      showToast(res.message || 'Could not save attendance.', 'error');
      return;
    }
    showToast(res.message || 'Attendance saved!', 'success');
    loadRoster();
  };

  if (!isStaff) {
    return (
      <div className="space-y-6">
        {loading ? (
          <div className="py-20 flex flex-col items-center justify-center gap-3">
            <Loader2 size={28} className="animate-spin text-primary" />
            <p className="text-xs font-bold text-text-muted">Loading your attendance record...</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'Attendance Rate', value: `${studentSummary?.percentage ?? 100}%`, color: 'text-primary' },
                { label: 'Days Present', value: studentSummary?.present ?? 0, color: 'text-emerald-700' },
                { label: 'Late Arrivals', value: studentSummary?.late ?? 0, color: 'text-amber-600' },
                { label: 'Days Absent', value: studentSummary?.absent ?? 0, color: 'text-red-600' },
              ].map((stat) => (
                <div key={stat.label} className="bg-white p-5 rounded-[2rem] border border-border/60 shadow-sm">
                  <p className="text-[10px] font-black uppercase text-text-muted tracking-wider">
                    {stat.label}
                  </p>
                  <p className={`text-2xl font-black mt-1 ${stat.color}`}>{stat.value}</p>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-[2rem] border border-border/60 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-border/50">
                <h3 className="text-base font-black text-secondary">Attendance Log</h3>
              </div>
              {studentHistory.length === 0 ? (
                <div className="py-14 text-center text-xs font-bold text-text-muted">
                  No attendance sessions recorded yet.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-bg-soft border-b border-border/60 text-[10px] font-black uppercase text-text-muted">
                        <th className="px-6 py-3.5">Date</th>
                        <th className="px-6 py-3.5">Course</th>
                        <th className="px-6 py-3.5">Status</th>
                        <th className="px-6 py-3.5">Remarks</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/40">
                      {studentHistory.map((row) => (
                        <tr key={row.id}>
                          <td className="px-6 py-3.5 font-bold text-secondary">
                            {formatShortDate(row.sessionDate)}
                          </td>
                          <td className="px-6 py-3.5 font-semibold text-secondary">
                            <span className="text-primary font-black mr-1.5">{row.courseCode}</span>
                            {row.courseTitle}
                          </td>
                          <td className="px-6 py-3.5">
                            <span
                              className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase ${
                                row.status === 'present'
                                  ? 'bg-emerald-50 text-emerald-700'
                                  : row.status === 'late'
                                  ? 'bg-amber-50 text-amber-700'
                                  : row.status === 'excused'
                                  ? 'bg-sky-50 text-sky-700'
                                  : 'bg-red-50 text-red-700'
                              }`}
                            >
                              {row.status}
                            </span>
                          </td>
                          <td className="px-6 py-3.5 text-text-muted">{row.remarks || '—'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="bg-white rounded-[2rem] border border-border/60 p-6 shadow-sm flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
          <div>
            <label className="block text-[10px] font-black uppercase text-text-muted mb-1.5">
              Select Course
            </label>
            <select
              value={selectedCourseId}
              onChange={(e) => setSelectedCourseId(Number(e.target.value))}
              className="w-full bg-bg-soft border border-border rounded-2xl px-4 py-3 text-xs font-bold text-secondary outline-none focus:border-primary"
            >
              {courses.length === 0 && <option value={0}>No courses available</option>}
              {courses.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.code} — {c.title}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-[10px] font-black uppercase text-text-muted mb-1.5">
              Session Date
            </label>
            <input
              type="date"
              value={sessionDate}
              onChange={(e) => setSessionDate(e.target.value)}
              className="w-full bg-bg-soft border border-border rounded-2xl px-4 py-3 text-xs font-bold text-secondary outline-none focus:border-primary"
            />
          </div>
        </div>

        {!isReadOnly && roster.length > 0 && (
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => handleMarkAll('present')}
              className="tx-btn tx-btn-outline px-4 py-3 text-xs"
            >
              Mark All Present
            </button>
            <button
              type="button"
              onClick={handleSave}
              disabled={saving}
              className="tx-btn tx-btn-primary px-6 py-3 text-xs"
            >
              {saving ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />}
              Save Attendance
            </button>
          </div>
        )}
      </div>

      {/* Roster Table + Recent Sessions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 bg-white rounded-[2rem] border border-border/60 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-border/50 flex items-center justify-between">
            <h3 className="text-base font-black text-secondary flex items-center gap-2">
              <CheckSquare size={18} className="text-primary" /> Approved Course Roster ({roster.length})
            </h3>
            <span className="text-xs font-bold text-text-muted">{formatShortDate(sessionDate)}</span>
          </div>

          {loading ? (
            <div className="py-16 flex flex-col items-center justify-center gap-2">
              <Loader2 size={24} className="animate-spin text-primary" />
              <p className="text-xs font-bold text-text-muted">Loading roster...</p>
            </div>
          ) : roster.length === 0 ? (
            <div className="py-16 text-center text-xs font-bold text-text-muted px-6">
              No approved students enrolled in this course yet. Approve enrollments in Payments &amp; Approvals first.
            </div>
          ) : (
            <div className="divide-y divide-border/40">
              {roster.map((student) => {
                const current = marks[student.studentId] || { status: 'present', remarks: '' };
                return (
                  <div
                    key={student.studentId}
                    className="p-4 md:px-6 flex flex-col md:flex-row md:items-center justify-between gap-3"
                  >
                    <div>
                      <p className="text-xs font-black text-secondary">{student.fullName}</p>
                      <p className="text-[11px] text-text-muted">
                        {student.portalCode} &bull; {student.email}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      {[
                        { key: 'present', label: 'Present', icon: CheckCircle2, cls: 'bg-emerald-50 border-primary text-primary-dark' },
                        { key: 'late', label: 'Late', icon: Clock, cls: 'bg-amber-50 border-amber-400 text-amber-800' },
                        { key: 'excused', label: 'Excused', icon: ShieldCheck, cls: 'bg-sky-50 border-sky-400 text-sky-800' },
                        { key: 'absent', label: 'Absent', icon: XCircle, cls: 'bg-red-50 border-red-400 text-red-700' },
                      ].map((opt) => (
                        <button
                          key={opt.key}
                          type="button"
                          disabled={isReadOnly}
                          onClick={() =>
                            setMarks((prev) => ({
                              ...prev,
                              [student.studentId]: { ...current, status: opt.key },
                            }))
                          }
                          className={`px-3 py-1.5 rounded-xl border text-[11px] font-black transition-all ${
                            current.status === opt.key
                              ? opt.cls
                              : 'bg-white border-border text-text-muted hover:border-slate-300'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                      <input
                        type="text"
                        disabled={isReadOnly}
                        value={current.remarks || ''}
                        onChange={(e) =>
                          setMarks((prev) => ({
                            ...prev,
                            [student.studentId]: { ...current, remarks: e.target.value },
                          }))
                        }
                        placeholder="Note..."
                        className="bg-bg-soft border border-border rounded-xl px-3 py-1.5 text-[11px] font-medium w-32 outline-none focus:border-primary"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="lg:col-span-4 bg-white rounded-[2rem] border border-border/60 p-6 shadow-sm">
          <h3 className="text-base font-black text-secondary flex items-center gap-2 mb-4">
            <Calendar size={17} className="text-primary" /> Recent Sessions
          </h3>
          {recentDates.length === 0 ? (
            <p className="text-xs text-text-muted py-8 text-center">
              No attendance dates logged for this course yet.
            </p>
          ) : (
            <div className="space-y-2.5">
              {recentDates.map((d) => (
                <button
                  key={d.session_date}
                  type="button"
                  onClick={() => setSessionDate(d.session_date)}
                  className={`w-full p-3.5 rounded-2xl border text-left transition-all flex items-center justify-between ${
                    sessionDate === d.session_date
                      ? 'bg-emerald-50 border-primary'
                      : 'bg-bg-soft border-border/50 hover:border-primary/40'
                  }`}
                >
                  <div>
                    <p className="text-xs font-black text-secondary">
                      {formatShortDate(d.session_date)}
                    </p>
                    <p className="text-[10px] font-bold text-text-muted">
                      {d.present_count} Present &bull; {d.late_count} Late &bull; {d.absent_count}{' '}
                      Absent
                    </p>
                  </div>
                  <span className="text-xs font-black text-primary">{d.total}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PortalAttendance;
