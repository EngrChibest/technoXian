import React, { useState, useEffect, useCallback } from 'react';
import {
  CreditCard,
  CheckCircle2,
  XCircle,
  Clock,
  Printer,
  X,
  Loader2,
  Send,
  Trash2,
} from 'lucide-react';
import { portalApi, formatNaira, formatDateTime } from '../../utils/portalApi';
import { useToast } from '../../context/ToastContext';
import logo from '../../assets/images/nav-logo.png';

const PortalEnrollments = ({ role, user }) => {
  const isStaff = role === 'admin' || role === 'staff';
  const isReadOnly = Boolean(user?.readOnlyRestricted);
  const { showToast } = useToast();

  const [loading, setLoading] = useState(true);
  const [enrollments, setEnrollments] = useState([]);
  const [filter, setFilter] = useState('all');

  // Review Modal (Staff/Admin)
  const [reviewItem, setReviewItem] = useState(null);
  const [decision, setDecision] = useState('approved');
  const [remarks, setRemarks] = useState('');
  const [savingReview, setSavingReview] = useState(false);

  // Payment Submission Modal (Student)
  const [payItem, setPayItem] = useState(null);
  const [payForm, setPayForm] = useState({
    paymentMethod: 'Bank Transfer',
    paymentAmount: '',
    paymentReference: '',
    paymentNote: '',
  });
  const [savingPay, setSavingPay] = useState(false);

  // Printable Receipt Modal
  const [receiptItem, setReceiptItem] = useState(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    const res = isStaff
      ? await portalApi.getStaffOverview()
      : await portalApi.getStudentOverview();
    if (res.ok) {
      setEnrollments(res.enrollments || []);
    } else {
      showToast(res.message || 'Could not load enrollment records.', 'error');
    }
    setLoading(false);
  }, [isStaff, showToast]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!reviewItem) return;
    setSavingReview(true);
    const res = await portalApi.reviewEnrollment({
      enrollmentId: reviewItem.id,
      decision,
      adminRemarks: remarks.trim(),
    });
    setSavingReview(false);
    if (!res.ok) {
      showToast(res.message || 'Failed to update enrollment.', 'error');
      return;
    }
    showToast(res.message || 'Enrollment reviewed!', 'success');
    setReviewItem(null);
    setRemarks('');
    loadData();
  };

  const handleSubmitPayment = async (e) => {
    e.preventDefault();
    if (!payItem) return;
    setSavingPay(true);
    const res = await portalApi.submitPayment({
      enrollmentId: payItem.id,
      paymentMethod: payForm.paymentMethod,
      paymentAmount: Number(payForm.paymentAmount || 0),
      paymentReference: payForm.paymentReference.trim(),
      paymentNote: payForm.paymentNote.trim(),
    });
    setSavingPay(false);
    if (!res.ok) {
      showToast(res.message || 'Could not submit payment details.', 'error');
      return;
    }
    showToast(res.message || 'Payment details submitted!', 'success');
    setPayItem(null);
    loadData();
  };

  const handleWithdraw = async (id) => {
    if (!window.confirm('Withdraw this course application?')) return;
    const res = await portalApi.withdrawApplication(id);
    if (!res.ok) {
      showToast(res.message || 'Could not withdraw application.', 'error');
      return;
    }
    showToast('Application withdrawn.', 'success');
    loadData();
  };

  const filtered = enrollments.filter((e) => (filter === 'all' ? true : e.status === filter));

  const badge = (status) => {
    const map = {
      approved: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      payment_submitted: 'bg-amber-50 text-amber-800 border-amber-200',
      pending_payment: 'bg-slate-100 text-slate-700 border-slate-200',
      rejected: 'bg-red-50 text-red-700 border-red-200',
    };
    const label = {
      approved: 'Approved',
      payment_submitted: 'Awaiting Verification',
      pending_payment: 'Pending Payment',
      rejected: 'Rejected',
    };
    return (
      <span
        className={`inline-flex px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border ${
          map[status] || map.pending_payment
        }`}
      >
        {label[status] || status}
      </span>
    );
  };

  return (
    <div className="space-y-6">
      {/* Filter Pills */}
      <div className="bg-white rounded-[2rem] border border-border/60 p-4 flex flex-wrap gap-2 shadow-sm">
        {[
          { id: 'all', label: `All (${enrollments.length})` },
          {
            id: 'payment_submitted',
            label: `Awaiting Verification (${
              enrollments.filter((e) => e.status === 'payment_submitted').length
            })`,
          },
          {
            id: 'approved',
            label: `Approved (${enrollments.filter((e) => e.status === 'approved').length})`,
          },
          {
            id: 'pending_payment',
            label: `Pending Payment (${
              enrollments.filter((e) => e.status === 'pending_payment').length
            })`,
          },
          {
            id: 'rejected',
            label: `Rejected (${enrollments.filter((e) => e.status === 'rejected').length})`,
          },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilter(tab.id)}
            className={`px-4 py-2 rounded-xl text-xs font-black transition-all ${
              filter === tab.id
                ? 'bg-primary text-white shadow-md shadow-primary/20'
                : 'bg-bg-soft text-text-muted hover:text-secondary'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="bg-white rounded-[2rem] border border-border/60 shadow-sm overflow-hidden">
        {loading ? (
          <div className="py-20 flex flex-col items-center justify-center gap-3">
            <Loader2 size={28} className="animate-spin text-primary" />
            <p className="text-xs font-bold text-text-muted">Loading payments &amp; enrollments...</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-16 text-center text-xs font-bold text-text-muted">
            <CreditCard size={34} className="text-emerald-300 mx-auto mb-2" />
            No enrollment records in this category.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-bg-soft border-b border-border/60 text-[10px] font-black uppercase tracking-wider text-text-muted">
                  {isStaff && <th className="px-6 py-4">Student</th>}
                  <th className="px-6 py-4">Course</th>
                  <th className="px-6 py-4">Payment Details</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/40 text-xs">
                {filtered.map((item) => (
                  <tr key={item.id} className="hover:bg-bg-soft/40 transition-colors">
                    {isStaff && (
                      <td className="px-6 py-4">
                        <p className="font-black text-secondary">{item.studentName}</p>
                        <p className="text-[11px] text-text-muted">{item.studentEmail}</p>
                      </td>
                    )}
                    <td className="px-6 py-4">
                      <p className="text-[10px] font-black text-primary uppercase">
                        {item.courseCode}
                      </p>
                      <p className="font-bold text-secondary">{item.courseTitle}</p>
                      <p className="text-[11px] text-text-muted">
                        Fee: {formatNaira(item.courseFeeNgn)}
                      </p>
                    </td>
                    <td className="px-6 py-4">
                      {item.paymentReference ? (
                        <div>
                          <p className="font-black text-secondary">
                            {formatNaira(item.paymentAmount ?? item.courseFeeNgn)} &bull;{' '}
                            {item.paymentMethod}
                          </p>
                          <p className="text-[11px] font-mono text-primary-dark">
                            Ref: {item.paymentReference}
                          </p>
                          {item.paymentNote && (
                            <p className="text-[11px] text-text-muted italic">{item.paymentNote}</p>
                          )}
                        </div>
                      ) : (
                        <span className="text-text-muted italic">Not submitted yet</span>
                      )}
                      {item.adminRemarks && (
                        <p className="text-[11px] text-amber-800 font-semibold mt-1">
                          Note: {item.adminRemarks}
                        </p>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      {badge(item.status)}
                      {item.verifiedAt && (
                        <p className="text-[10px] text-text-muted mt-1">
                          {formatDateTime(item.verifiedAt)}
                        </p>
                      )}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="inline-flex items-center gap-2 justify-end">
                        {item.status === 'approved' && (
                          <button
                            type="button"
                            onClick={() => setReceiptItem(item)}
                            className="px-3 py-1.5 rounded-xl bg-emerald-50 text-primary-dark border border-emerald-200 font-black text-[11px] flex items-center gap-1 hover:bg-emerald-100"
                          >
                            <Printer size={13} /> Receipt
                          </button>
                        )}
                        {isStaff && !isReadOnly && (
                          <button
                            type="button"
                            onClick={() => {
                              setReviewItem(item);
                              setDecision('approved');
                              setRemarks(item.adminRemarks || '');
                            }}
                            className="px-3.5 py-1.5 rounded-xl bg-primary text-white font-black text-[11px] hover:bg-primary-dark"
                          >
                            Review
                          </button>
                        )}
                        {!isStaff && item.status !== 'approved' && (
                          <>
                            <button
                              type="button"
                              onClick={() => {
                                setPayItem(item);
                                setPayForm({
                                  paymentMethod: item.paymentMethod || 'Bank Transfer',
                                  paymentAmount: String(
                                    item.paymentAmount ?? item.courseFeeNgn ?? 0
                                  ),
                                  paymentReference: item.paymentReference || '',
                                  paymentNote: item.paymentNote || '',
                                });
                              }}
                              className="px-3.5 py-1.5 rounded-xl bg-primary text-white font-black text-[11px] flex items-center gap-1"
                            >
                              <Send size={12} />{' '}
                              {item.paymentReference ? 'Update Payment' : 'Submit Payment'}
                            </button>
                            {(item.status === 'pending_payment' || item.status === 'rejected') && (
                              <button
                                type="button"
                                onClick={() => handleWithdraw(item.id)}
                                className="p-1.5 rounded-xl bg-red-50 text-red-600 hover:bg-red-100"
                                title="Withdraw Application"
                              >
                                <Trash2 size={14} />
                              </button>
                            )}
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Staff Review Modal */}
      {reviewItem && (
        <div className="fixed inset-0 z-[120] bg-secondary/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-[2rem] shadow-2xl border border-border overflow-hidden">
            <div className="p-6 border-b border-border/50 flex items-center justify-between">
              <div>
                <h3 className="text-base font-black text-secondary">Verify Payment &amp; Enrollment</h3>
                <p className="text-xs text-text-muted">
                  {reviewItem.studentName} &bull; {reviewItem.courseCode}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setReviewItem(null)}
                className="p-2 rounded-xl hover:bg-bg-soft text-text-muted"
              >
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handleSubmitReview} className="p-6 space-y-4">
              <div className="p-4 rounded-2xl bg-bg-soft border border-border/50 text-xs space-y-1">
                <p>
                  <strong>Amount:</strong>{' '}
                  {formatNaira(reviewItem.paymentAmount ?? reviewItem.courseFeeNgn)}
                </p>
                <p>
                  <strong>Method:</strong> {reviewItem.paymentMethod || 'Not specified'}
                </p>
                <p>
                  <strong>Reference:</strong> {reviewItem.paymentReference || 'None'}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setDecision('approved')}
                  className={`p-3 rounded-2xl border text-xs font-black flex items-center justify-center gap-1.5 ${
                    decision === 'approved'
                      ? 'bg-emerald-50 border-primary text-primary-dark'
                      : 'bg-white border-border text-text-muted'
                  }`}
                >
                  <CheckCircle2 size={16} /> Approve Access
                </button>
                <button
                  type="button"
                  onClick={() => setDecision('rejected')}
                  className={`p-3 rounded-2xl border text-xs font-black flex items-center justify-center gap-1.5 ${
                    decision === 'rejected'
                      ? 'bg-red-50 border-red-400 text-red-700'
                      : 'bg-white border-border text-text-muted'
                  }`}
                >
                  <XCircle size={16} /> Reject Payment
                </button>
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase text-text-muted mb-1">
                  Admin Remarks {decision === 'rejected' ? '(Required)' : '(Optional)'}
                </label>
                <textarea
                  rows={3}
                  required={decision === 'rejected'}
                  value={remarks}
                  onChange={(e) => setRemarks(e.target.value)}
                  placeholder="Verification confirmation or reason for rejection..."
                  className="w-full bg-bg-soft border border-border rounded-xl p-3 text-xs font-medium"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setReviewItem(null)}
                  className="tx-btn tx-btn-outline px-5 py-2.5 text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingReview}
                  className="tx-btn tx-btn-primary px-6 py-2.5 text-xs"
                >
                  {savingReview && <Loader2 size={14} className="animate-spin" />}
                  Confirm Decision
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Student Submit Payment Modal */}
      {payItem && (
        <div className="fixed inset-0 z-[120] bg-secondary/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-[2rem] shadow-2xl border border-border overflow-hidden">
            <div className="p-6 border-b border-border/50 flex items-center justify-between">
              <div>
                <h3 className="text-base font-black text-secondary">Submit Payment Proof</h3>
                <p className="text-xs text-text-muted">{payItem.courseTitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setPayItem(null)}
                className="p-2 rounded-xl hover:bg-bg-soft text-text-muted"
              >
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handleSubmitPayment} className="p-6 space-y-4">
              {payItem.paymentInstructions && (
                <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-950 whitespace-pre-wrap">
                  {payItem.paymentInstructions}
                </div>
              )}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-black uppercase text-text-muted mb-1">
                    Method
                  </label>
                  <select
                    value={payForm.paymentMethod}
                    onChange={(e) => setPayForm({ ...payForm, paymentMethod: e.target.value })}
                    className="w-full bg-bg-soft border border-border rounded-xl px-3 py-2.5 text-xs font-bold"
                  >
                    <option value="Bank Transfer">Bank Transfer</option>
                    <option value="POS / Card">POS / Card</option>
                    <option value="Online Transfer">Online Transfer</option>
                    <option value="Cash at Center">Cash at Center</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase text-text-muted mb-1">
                    Amount (₦)
                  </label>
                  <input
                    type="number"
                    min="0"
                    required
                    value={payForm.paymentAmount}
                    onChange={(e) => setPayForm({ ...payForm, paymentAmount: e.target.value })}
                    className="w-full bg-bg-soft border border-border rounded-xl px-3 py-2.5 text-xs font-bold"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-black uppercase text-text-muted mb-1">
                  Transaction Reference / Receipt ID
                </label>
                <input
                  type="text"
                  required
                  value={payForm.paymentReference}
                  onChange={(e) => setPayForm({ ...payForm, paymentReference: e.target.value })}
                  className="w-full bg-bg-soft border border-border rounded-xl px-3.5 py-2.5 text-xs font-bold"
                />
              </div>
              <div>
                <label className="block text-[10px] font-black uppercase text-text-muted mb-1">
                  Note (Optional)
                </label>
                <input
                  type="text"
                  value={payForm.paymentNote}
                  onChange={(e) => setPayForm({ ...payForm, paymentNote: e.target.value })}
                  className="w-full bg-bg-soft border border-border rounded-xl px-3.5 py-2.5 text-xs font-semibold"
                />
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setPayItem(null)}
                  className="tx-btn tx-btn-outline px-5 py-2.5 text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingPay}
                  className="tx-btn tx-btn-primary px-6 py-2.5 text-xs"
                >
                  {savingPay && <Loader2 size={14} className="animate-spin" />}
                  Submit Payment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Printable Official Payment Receipt Modal */}
      {receiptItem && (
        <div className="fixed inset-0 z-[130] bg-secondary/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-[2rem] shadow-2xl border border-border overflow-hidden">
            <div className="p-6 md:p-8 space-y-5">
              <div className="flex items-center justify-between border-b-2 border-primary pb-4">
                <img src={logo} alt="TechnoXian" className="h-9 object-contain" />
                <div className="text-right">
                  <p className="text-xs font-black uppercase text-primary tracking-wider">
                    Official Payment Receipt
                  </p>
                  <p className="text-[11px] font-mono text-text-muted">
                    TXN-RCP-{String(receiptItem.id).padStart(5, '0')}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <p className="text-[10px] font-black uppercase text-text-muted">Student Name</p>
                  <p className="font-black text-secondary mt-0.5">
                    {receiptItem.studentName || user?.fullName}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase text-text-muted">Course</p>
                  <p className="font-black text-secondary mt-0.5">
                    {receiptItem.courseCode} — {receiptItem.courseTitle}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase text-text-muted">Amount Paid</p>
                  <p className="text-base font-black text-primary mt-0.5">
                    {formatNaira(receiptItem.paymentAmount ?? receiptItem.courseFeeNgn)}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase text-text-muted">Payment Method</p>
                  <p className="font-bold text-secondary mt-0.5">
                    {receiptItem.paymentMethod || 'Verified Transfer'}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase text-text-muted">Reference</p>
                  <p className="font-mono font-bold text-secondary mt-0.5">
                    {receiptItem.paymentReference || 'N/A'}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase text-text-muted">Verified On</p>
                  <p className="font-bold text-secondary mt-0.5">
                    {formatDateTime(receiptItem.verifiedAt || receiptItem.appliedAt)}
                  </p>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-between text-xs font-black text-emerald-800">
                <span>STATUS: VERIFIED &amp; APPROVED</span>
                <span>Verified by: {receiptItem.verifiedByName || 'TechnoXian Admin'}</span>
              </div>

              <div className="flex justify-end gap-3 pt-2 no-print">
                <button
                  type="button"
                  onClick={() => setReceiptItem(null)}
                  className="tx-btn tx-btn-outline px-5 py-2.5 text-xs"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="tx-btn tx-btn-primary px-6 py-2.5 text-xs"
                >
                  <Printer size={14} /> Print Receipt
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PortalEnrollments;
