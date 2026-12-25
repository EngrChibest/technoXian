import React, { useState, useRef, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, ChevronRight, Lock, Loader2, ArrowDown } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { TECHNOXIAN_POLICIES, CURRENT_TERMS_VERSION } from '../../data/termsPolicies';

const TermsAgreementModal = ({ isOpen }) => {
  const { acceptTerms, logout } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const scrollRef = useRef(null);
  const sectionRefs = useRef([]);

  const [activeIdx, setActiveIdx] = useState(0);
  const [furthestIdx, setFurthestIdx] = useState(0);
  const [progress, setProgress] = useState(0);
  const [hasFullyRead, setHasFullyRead] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [declining, setDeclining] = useState(false);

  const handleScroll = useCallback(() => {
    const container = scrollRef.current;
    if (!container) return;

    const { scrollTop, clientHeight, scrollHeight } = container;
    const maxScroll = Math.max(1, scrollHeight - clientHeight);
    const pct = Math.min(100, Math.max(0, Math.round((scrollTop / maxScroll) * 100)));
    setProgress(pct);

    const containerTop = container.getBoundingClientRect().top;
    let current = 0;

    sectionRefs.current.forEach((el, idx) => {
      if (!el) return;
      const relativeTop = el.getBoundingClientRect().top - containerTop;
      if (relativeTop <= 110) {
        current = idx;
      }
    });

    const atBottom = scrollTop + clientHeight >= scrollHeight - 24;
    if (atBottom) {
      current = TECHNOXIAN_POLICIES.length - 1;
    }

    setActiveIdx(current);
    setFurthestIdx((prev) => {
      const nextFurthest = Math.max(prev, current);
      if (atBottom && nextFurthest >= TECHNOXIAN_POLICIES.length - 1) {
        setHasFullyRead(true);
      }
      return nextFurthest;
    });
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    setActiveIdx(0);
    setFurthestIdx(0);
    setProgress(0);
    setHasFullyRead(false);
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [isOpen]);

  const handleStepClick = (idx) => {
    // Allow navigating back to already-reached policies, prevent skipping unread ones
    if (idx > furthestIdx && !hasFullyRead) return;
    const container = scrollRef.current;
    const target = sectionRefs.current[idx];
    if (!container || !target) return;

    const containerTop = container.getBoundingClientRect().top;
    const targetTop = target.getBoundingClientRect().top;
    const offset = targetTop - containerTop + container.scrollTop - 16;
    container.scrollTo({ top: Math.max(0, offset), behavior: 'smooth' });
  };

  const handleAgree = async () => {
    if (!hasFullyRead || submitting || declining) return;
    setSubmitting(true);
    try {
      const res = await acceptTerms(CURRENT_TERMS_VERSION);
      if (!res.ok) {
        showToast(res.message || 'Unable to save acceptance. Please try again.', 'error');
        return;
      }
      showToast('Thank you! TechnoXian Nigeria Terms & Policies accepted.', 'success');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDecline = async () => {
    if (submitting || declining) return;
    setDeclining(true);
    try {
      await logout();
      showToast(
        'You must read and accept the TechnoXian Nigeria Terms & Policies to access the portal.',
        'warning'
      );
      navigate('/login', { replace: true });
    } finally {
      setDeclining(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[120] bg-slate-900/55 backdrop-blur-[2px] flex items-center justify-center p-3 sm:p-6 no-print"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tx-terms-modal-title"
    >
      <div className="w-full max-w-[920px] h-[min(86vh,620px)] bg-white rounded-2xl shadow-2xl border border-slate-200/90 flex flex-col overflow-hidden">
        {/* Mobile Compact Stepper Header */}
        <div className="md:hidden px-4 py-3 bg-slate-50 border-b border-slate-200/80 shrink-0">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-[12px] font-bold text-slate-900 truncate">
              {activeIdx + 1}. {TECHNOXIAN_POLICIES[activeIdx]?.title}
            </span>
            <span className="text-[11px] font-bold text-primary-dark shrink-0">
              {hasFullyRead ? '100% read' : `${progress}% read`}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            {TECHNOXIAN_POLICIES.map((pol, idx) => {
              const isActive = idx === activeIdx;
              const isDone = idx < furthestIdx || (hasFullyRead && idx !== activeIdx);
              return (
                <button
                  key={pol.id}
                  type="button"
                  onClick={() => handleStepClick(idx)}
                  disabled={idx > furthestIdx && !hasFullyRead}
                  className={`flex-1 h-1.5 rounded-full transition-all ${
                    isActive
                      ? 'bg-[#065F46]'
                      : isDone
                      ? 'bg-emerald-400'
                      : 'bg-slate-200'
                  }`}
                  aria-label={pol.title}
                />
              );
            })}
          </div>
        </div>

        {/* Main Split Content */}
        <div className="flex-1 min-h-0 flex flex-col md:flex-row overflow-hidden">
          {/* Left Numbered Policy Stepper Card (Desktop) */}
          <div className="hidden md:flex md:w-[255px] shrink-0 p-5 flex-col justify-between bg-white">
            <div className="bg-slate-50/90 border border-slate-100 rounded-2xl p-4 space-y-3">
              {TECHNOXIAN_POLICIES.map((pol, idx) => {
                const isActive = idx === activeIdx;
                const isCompleted = idx < furthestIdx || (hasFullyRead && idx !== activeIdx);
                const canClick = idx <= furthestIdx || hasFullyRead;

                return (
                  <button
                    key={pol.id}
                    type="button"
                    onClick={() => handleStepClick(idx)}
                    disabled={!canClick}
                    className={`w-full flex items-center gap-3 text-left py-1 rounded-xl transition-all ${
                      canClick ? 'cursor-pointer' : 'cursor-not-allowed'
                    }`}
                  >
                    <span
                      className={`h-6 w-6 rounded-full text-[11px] font-bold flex items-center justify-center shrink-0 transition-colors ${
                        isActive
                          ? 'bg-[#065F46] text-white shadow-sm'
                          : isCompleted
                          ? 'bg-emerald-100 text-[#00A859]'
                          : 'bg-slate-200/80 text-slate-400'
                      }`}
                    >
                      {isCompleted ? <Check size={12} strokeWidth={3} /> : pol.step}
                    </span>
                    <span
                      className={`text-[12.5px] leading-snug transition-colors ${
                        isActive
                          ? 'font-bold text-slate-900'
                          : isCompleted
                          ? 'font-semibold text-slate-700 hover:text-primary-dark'
                          : 'font-medium text-slate-400'
                      }`}
                    >
                      {pol.title}
                    </span>
                  </button>
                );
              })}

              {/* Reading Progress Bar */}
              <div className="pt-3 mt-1 border-t border-slate-200/70">
                <div className="flex items-center justify-between text-[10.5px] font-semibold mb-1.5">
                  <span className="text-slate-500">Reading Progress</span>
                  <span className={hasFullyRead ? 'text-[#00A859] font-bold' : 'text-slate-700'}>
                    {hasFullyRead ? 'Complete' : `${progress}%`}
                  </span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-slate-200 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#00A859] transition-all duration-150"
                    style={{ width: `${hasFullyRead ? 100 : progress}%` }}
                  />
                </div>
              </div>
            </div>

            {!hasFullyRead ? (
              <div className="px-2 pt-3 flex items-center gap-1.5 text-[11px] text-slate-500">
                <ArrowDown size={13} className="text-primary shrink-0 animate-bounce" />
                <span>Scroll through all 4 policies to unlock Agree.</span>
              </div>
            ) : (
              <div className="px-2 pt-3 flex items-center gap-1.5 text-[11px] font-semibold text-[#00A859]">
                <Check size={14} className="shrink-0" />
                <span>All policies read. You may now agree.</span>
              </div>
            )}
          </div>

          {/* Right Continuous Scrollable Legal Content */}
          <div
            ref={scrollRef}
            onScroll={handleScroll}
            className="flex-1 min-h-0 overflow-y-auto px-5 sm:px-7 py-5 sm:py-6 custom-scrollbar scroll-smooth"
          >
            {TECHNOXIAN_POLICIES.map((policy, pIdx) => (
              <section
                key={policy.id}
                ref={(el) => {
                  sectionRefs.current[pIdx] = el;
                }}
                className={pIdx > 0 ? 'pt-7 mt-7 border-t-2 border-slate-100' : ''}
              >
                <h2
                  id={pIdx === 0 ? 'tx-terms-modal-title' : undefined}
                  className="text-[18px] sm:text-[19px] font-extrabold text-slate-900 tracking-tight mb-3"
                >
                  {policy.title}
                </h2>

                <div className="space-y-2.5">
                  {policy.blocks.map((block, bIdx) => {
                    if (block.type === 'heading') {
                      return (
                        <h3
                          key={bIdx}
                          className="text-[12px] font-extrabold text-slate-900 uppercase tracking-wide pt-2.5"
                        >
                          {block.text}
                        </h3>
                      );
                    }
                    if (block.type === 'subheading') {
                      return (
                        <h4
                          key={bIdx}
                          className="text-[12.5px] font-bold text-slate-800 pt-1.5"
                        >
                          {block.text}
                        </h4>
                      );
                    }
                    if (block.type === 'ul') {
                      return (
                        <ul
                          key={bIdx}
                          className="list-disc pl-5 space-y-1.5 text-[12.5px] text-slate-600 leading-relaxed"
                        >
                          {block.items.map((item, iIdx) => (
                            <li key={iIdx}>{item}</li>
                          ))}
                        </ul>
                      );
                    }
                    if (block.type === 'table') {
                      return (
                        <div
                          key={bIdx}
                          className="my-3 overflow-x-auto rounded-xl border border-slate-200"
                        >
                          <table className="w-full text-left border-collapse text-[12px]">
                            <thead>
                              <tr className="bg-emerald-50/80 border-b border-slate-200">
                                {block.headers.map((h, hIdx) => (
                                  <th
                                    key={hIdx}
                                    className="px-3.5 py-2 font-bold text-slate-900"
                                  >
                                    {h}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                              {block.rows.map((row, rIdx) => (
                                <tr key={rIdx} className="bg-white">
                                  {row.map((cell, cIdx) => (
                                    <td
                                      key={cIdx}
                                      className={`px-3.5 py-2 text-slate-600 ${
                                        cIdx === 1 ? 'font-semibold text-slate-800' : ''
                                      }`}
                                    >
                                      {cell}
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      );
                    }
                    return (
                      <p
                        key={bIdx}
                        className="text-[12.5px] text-slate-600 leading-relaxed"
                      >
                        {block.text}
                      </p>
                    );
                  })}
                </div>
              </section>
            ))}

            {/* End-of-Document Confirmation Banner */}
            <div className="mt-7 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-[12px] font-medium flex items-start gap-2.5">
              <Check size={16} className="text-[#00A859] shrink-0 mt-0.5" />
              <span>
                You have reached the end of TechnoXian Nigeria&apos;s Terms and Conditions, Program
                Switching Policy, Auto Debit Policy, and Refund Policy. Click{' '}
                <strong>Agree</strong> below to accept and continue to your dashboard.
              </span>
            </div>
          </div>
        </div>

        {/* 50/50 Split Footer matching Reference UI */}
        <div className="grid grid-cols-2 border-t border-slate-200 shrink-0">
          <button
            type="button"
            onClick={handleDecline}
            disabled={submitting || declining}
            className="py-3.5 px-4 bg-white hover:bg-slate-50 text-slate-600 font-semibold text-[13.5px] transition-colors flex items-center justify-center gap-1.5 disabled:opacity-50"
          >
            {declining ? (
              <>
                <Loader2 size={14} className="animate-spin" /> Signing out...
              </>
            ) : (
              'Decline'
            )}
          </button>

          <button
            type="button"
            onClick={handleAgree}
            disabled={!hasFullyRead || submitting || declining}
            title={
              hasFullyRead
                ? 'Accept all TechnoXian Nigeria Terms & Policies'
                : 'Please scroll to the bottom to read all 4 policies before agreeing'
            }
            className={`py-3.5 px-4 font-semibold text-[13.5px] transition-all flex items-center justify-center gap-1.5 ${
              hasFullyRead
                ? 'bg-[#065F46] hover:bg-[#047857] text-white cursor-pointer'
                : 'bg-[#065F46]/45 text-white/85 cursor-not-allowed'
            }`}
          >
            {submitting ? (
              <>
                <Loader2 size={14} className="animate-spin" /> Saving...
              </>
            ) : hasFullyRead ? (
              <>
                <span>Agree</span>
                <ChevronRight size={16} />
              </>
            ) : (
              <>
                <Lock size={13} />
                <span>Read all to Agree ({progress}%)</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default TermsAgreementModal;
