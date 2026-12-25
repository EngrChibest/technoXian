import React, { useState, useEffect, useCallback } from 'react';
import { Award, Save, Printer, X, Loader2, ShieldOff, CheckCircle2 } from 'lucide-react';
import { portalApi, formatShortDate } from '../../utils/portalApi';
import { useToast } from '../../context/ToastContext';
import logo from '../../assets/images/nav-logo.png';

const PortalGradesCertificates = ({ role, user }) => {
  const isStaff = role === 'admin' || role === 'staff';
  const isAdmin = role === 'admin';
  const isReadOnly = Boolean(user?.readOnlyRestricted);
  const { showToast } = useToast();

  const [loading, setLoading] = useState(true);
  const [courses, setCourses] = useState([]);
  const [courseFilter, setCourseFilter] = useState(0);
  const [rows, setRows] = useState([]);
  const [drafts, setDrafts] = useState({});
  const [savingKey, setSavingKey] = useState('');
  const [certPreview, setCertPreview] = useState(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    const [gRes, ovRes] = await Promise.all([
      portalApi.getGrades(courseFilter),
      isStaff ? portalApi.getStaffOverview() : Promise.resolve({ ok: false }),
    ]);
    if (gRes.ok) {
      const list = gRes.grades || [];
      setRows(list);
      const nextDrafts = {};
      list.forEach((r) => {
        const key = `${r.courseId}_${r.studentId}`;
        nextDrafts[key] = {
          caScore: r.caScore ?? 0,
          projectScore: r.projectScore ?? 0,
          examScore: r.examScore ?? 0,
          remark: r.remark || '',
        };
      });
      setDrafts(nextDrafts);
    } else {
      showToast(gRes.message || 'Could not load grades.', 'error');
    }
    if (ovRes?.ok) setCourses(ovRes.courses || []);
    setLoading(false);
  }, [courseFilter, isStaff, showToast]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleSaveGrade = async (row) => {
    const key = `${row.courseId}_${row.studentId}`;
    const d = drafts[key];
    if (!d) return;
    setSavingKey(key);
    const res = await portalApi.saveGrade({
      courseId: row.courseId,
      studentId: row.studentId,
      caScore: Number(d.caScore || 0),
      projectScore: Number(d.projectScore || 0),
      examScore: Number(d.examScore || 0),
      remark: d.remark,
    });
    setSavingKey('');
    if (!res.ok) {
      showToast(res.message || 'Could not save grade.', 'error');
      return;
    }
    showToast(`Saved ${row.studentName}: ${res.totalScore}% (${res.grade})`, 'success');
    loadData();
  };

  const handleIssueCertificate = async (row) => {
    const key = `cert_${row.courseId}_${row.studentId}`;
    setSavingKey(key);
    const res = await portalApi.issueCertificate({
      courseId: row.courseId,
      studentId: row.studentId,
    });
    setSavingKey('');
    if (!res.ok) {
      showToast(res.message || 'Could not issue certificate.', 'error');
      return;
    }
    showToast(res.message || 'Certificate issued!', 'success');
    loadData();
  };

  const handleRevokeCertificate = async (certId) => {
    if (!window.confirm('Revoke this certificate?')) return;
    const res = await portalApi.revokeCertificate(certId);
    if (!res.ok) {
      showToast(res.message || 'Could not revoke certificate.', 'error');
      return;
    }
    showToast('Certificate revoked.', 'warning');
    loadData();
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-[2rem] border border-border/60 p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-black text-secondary flex items-center gap-2">
            <Award size={20} className="text-primary" /> Grades &amp; Verified Certificates
          </h3>
          <p className="text-xs font-medium text-text-muted mt-0.5">
            {isStaff
              ? 'Score students (CA 30 + Project 30 + Exam 40 = 100) and issue verifiable TechnoXian completion certificates.'
              : 'View your official course evaluations and download/print verified TechnoXian certificates.'}
          </p>
        </div>
        {isStaff && (
          <select
            value={courseFilter}
            onChange={(e) => setCourseFilter(Number(e.target.value))}
            className="bg-bg-soft border border-border rounded-2xl px-4 py-2.5 text-xs font-bold text-secondary outline-none focus:border-primary"
          >
            <option value={0}>All Courses</option>
            {courses.map((c) => (
              <option key={c.id} value={c.id}>
                {c.code} — {c.title}
              </option>
            ))}
          </select>
        )}
      </div>

      <div className="bg-white rounded-[2rem] border border-border/60 shadow-sm overflow-hidden">
        {loading ? (
          <div className="py-20 flex flex-col items-center justify-center gap-2">
            <Loader2 size={28} className="animate-spin text-primary" />
            <p className="text-xs font-bold text-text-muted">Loading grades &amp; certificates...</p>
          </div>
        ) : rows.length === 0 ? (
          <div className="py-16 text-center text-xs font-bold text-text-muted">
            No approved course enrollments available for grading yet.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-bg-soft border-b border-border/60 text-[10px] font-black uppercase text-text-muted">
                  {isStaff && <th className="px-5 py-4">Student</th>}
                  <th className="px-5 py-4">Course</th>
                  <th className="px-3 py-4 text-center">CA (30)</th>
                  <th className="px-3 py-4 text-center">Project (30)</th>
                  <th className="px-3 py-4 text-center">Exam (40)</th>
                  <th className="px-3 py-4 text-center">Total / Grade</th>
                  <th className="px-5 py-4 text-right">Certificate &amp; Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/40">
                {rows.map((row) => {
                  const key = `${row.courseId}_${row.studentId}`;
                  const d = drafts[key] || { caScore: 0, projectScore: 0, examScore: 0, remark: '' };
                  const previewTotal =
                    Number(d.caScore || 0) + Number(d.projectScore || 0) + Number(d.examScore || 0);

                  return (
                    <tr key={key} className="hover:bg-bg-soft/40">
                      {isStaff && (
                        <td className="px-5 py-4">
                          <p className="font-black text-secondary">{row.studentName}</p>
                          <p className="text-[10px] text-text-muted">{row.portalCode}</p>
                        </td>
                      )}
                      <td className="px-5 py-4">
                        <p className="text-[10px] font-black text-primary uppercase">
                          {row.courseCode}
                        </p>
                        <p className="font-bold text-secondary">{row.courseTitle}</p>
                      </td>
                      <td className="px-3 py-4 text-center">
                        {isStaff && !isReadOnly ? (
                          <input
                            type="number"
                            min="0"
                            max="30"
                            value={d.caScore}
                            onChange={(e) =>
                              setDrafts((p) => ({
                                ...p,
                                [key]: { ...d, caScore: e.target.value },
                              }))
                            }
                            className="w-16 text-center bg-bg-soft border border-border rounded-xl py-1.5 font-bold"
                          />
                        ) : (
                          <span className="font-bold">{row.caScore}</span>
                        )}
                      </td>
                      <td className="px-3 py-4 text-center">
                        {isStaff && !isReadOnly ? (
                          <input
                            type="number"
                            min="0"
                            max="30"
                            value={d.projectScore}
                            onChange={(e) =>
                              setDrafts((p) => ({
                                ...p,
                                [key]: { ...d, projectScore: e.target.value },
                              }))
                            }
                            className="w-16 text-center bg-bg-soft border border-border rounded-xl py-1.5 font-bold"
                          />
                        ) : (
                          <span className="font-bold">{row.projectScore}</span>
                        )}
                      </td>
                      <td className="px-3 py-4 text-center">
                        {isStaff && !isReadOnly ? (
                          <input
                            type="number"
                            min="0"
                            max="40"
                            value={d.examScore}
                            onChange={(e) =>
                              setDrafts((p) => ({
                                ...p,
                                [key]: { ...d, examScore: e.target.value },
                              }))
                            }
                            className="w-16 text-center bg-bg-soft border border-border rounded-xl py-1.5 font-bold"
                          />
                        ) : (
                          <span className="font-bold">{row.examScore}</span>
                        )}
                      </td>
                      <td className="px-3 py-4 text-center">
                        <p className="font-black text-secondary">
                          {isStaff ? previewTotal : row.totalScore ?? '—'}%
                        </p>
                        <span className="inline-flex px-2 py-0.5 rounded-full bg-emerald-50 text-primary-dark text-[10px] font-black">
                          {row.grade}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-right">
                        <div className="inline-flex flex-wrap items-center justify-end gap-2">
                          {isStaff && !isReadOnly && (
                            <button
                              type="button"
                              onClick={() => handleSaveGrade(row)}
                              disabled={savingKey === key}
                              className="px-3 py-1.5 rounded-xl bg-primary text-white font-black text-[11px] flex items-center gap-1"
                            >
                              {savingKey === key ? (
                                <Loader2 size={12} className="animate-spin" />
                              ) : (
                                <Save size={12} />
                              )}
                              Save
                            </button>
                          )}

                          {row.certificateCode && row.certificateStatus === 'active' ? (
                            <>
                              <button
                                type="button"
                                onClick={() => setCertPreview(row)}
                                className="px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-primary-dark font-black text-[11px] flex items-center gap-1 hover:bg-emerald-100"
                              >
                                <Award size={13} /> View Certificate
                              </button>
                              {isAdmin && !isReadOnly && (
                                <button
                                  type="button"
                                  onClick={() => handleRevokeCertificate(row.certificateId)}
                                  className="p-1.5 rounded-xl bg-red-50 text-red-600 hover:bg-red-100"
                                  title="Revoke Certificate"
                                >
                                  <ShieldOff size={13} />
                                </button>
                              )}
                            </>
                          ) : isStaff && !isReadOnly ? (
                            <button
                              type="button"
                              onClick={() => handleIssueCertificate(row)}
                              disabled={savingKey === `cert_${key}`}
                              className="px-3 py-1.5 rounded-xl bg-bg-soft border border-border text-secondary hover:border-primary hover:text-primary font-black text-[11px] flex items-center gap-1"
                            >
                              <CheckCircle2 size={12} /> Issue Cert
                            </button>
                          ) : (
                            <span className="text-[11px] text-text-muted italic">Not issued</span>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Printable TechnoXian Certificate Modal */}
      {certPreview && (
        <div className="fixed inset-0 z-[130] bg-secondary/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-3xl rounded-[2rem] shadow-2xl border-4 border-primary overflow-hidden">
            <div className="p-8 md:p-12 text-center relative bg-gradient-to-b from-emerald-50/40 via-white to-emerald-50/40">
              <button
                type="button"
                onClick={() => setCertPreview(null)}
                className="absolute top-5 right-5 p-2 rounded-xl hover:bg-bg-soft text-text-muted no-print"
              >
                <X size={20} />
              </button>

              <img src={logo} alt="TechnoXian Nigeria" className="h-12 mx-auto mb-4 object-contain" />
              <p className="text-[11px] font-black uppercase tracking-[0.35em] text-primary">
                Certificate of Completion
              </p>
              <h2 className="text-3xl md:text-4xl font-black text-secondary mt-3 font-serif">
                {certPreview.studentName}
              </h2>
              <p className="text-xs font-bold text-text-muted mt-3 max-w-lg mx-auto leading-relaxed">
                This certifies that the above-named learner has successfully completed the TechnoXian Nigeria Robotics &amp; Innovation training program in
              </p>
              <div className="my-5 py-3 px-6 inline-block rounded-2xl bg-emerald-50 border border-emerald-200">
                <p className="text-lg md:text-xl font-black text-primary-dark">
                  {certPreview.courseTitle}
                </p>
                <p className="text-[11px] font-bold text-text-muted mt-0.5">
                  Course Code: {certPreview.courseCode}
                  {certPreview.grade && certPreview.grade !== '—'
                    ? ` • Grade Achieved: ${certPreview.grade} (${certPreview.totalScore}%)`
                    : ''}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-4 mt-8 pt-6 border-t border-border/60 text-xs">
                <div>
                  <p className="text-[10px] font-black uppercase text-text-muted">Certificate ID</p>
                  <p className="font-mono font-black text-secondary mt-1">
                    {certPreview.certificateCode}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase text-text-muted">Date Issued</p>
                  <p className="font-bold text-secondary mt-1">
                    {formatShortDate(certPreview.issuedAt)}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase text-text-muted">Authorized By</p>
                  <p className="font-black text-primary-dark mt-1">TechnoXian Nigeria</p>
                </div>
              </div>

              <div className="mt-8 flex justify-center gap-3 no-print">
                <button
                  type="button"
                  onClick={() => setCertPreview(null)}
                  className="tx-btn tx-btn-outline px-6 py-2.5 text-xs"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="tx-btn tx-btn-primary px-7 py-2.5 text-xs"
                >
                  <Printer size={15} /> Print / Save PDF
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PortalGradesCertificates;
