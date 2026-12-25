import React, { useState, useEffect, useCallback } from 'react';
import { Shield, Search, Loader2, ChevronLeft, ChevronRight, RefreshCw } from 'lucide-react';
import { portalApi, formatDateTime } from '../../utils/portalApi';
import { useToast } from '../../context/ToastContext';

const PortalLogs = () => {
  const { showToast } = useToast();
  const [loading, setLoading] = useState(true);
  const [logs, setLogs] = useState([]);
  const [modules, setModules] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);

  const [search, setSearch] = useState('');
  const [moduleFilter, setModuleFilter] = useState('all');
  const [severityFilter, setSeverityFilter] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const loadLogs = useCallback(async () => {
    setLoading(true);
    const res = await portalApi.getActivityLogs({
      page,
      limit: 30,
      module: moduleFilter,
      severity: severityFilter,
      search: search.trim(),
      dateFrom,
      dateTo,
    });
    if (res.ok) {
      setLogs(res.logs || []);
      setModules(res.modules || []);
      setTotal(res.total || 0);
      setTotalPages(res.totalPages || 1);
    } else {
      showToast(res.message || 'Could not load activity logs.', 'error');
    }
    setLoading(false);
  }, [page, moduleFilter, severityFilter, search, dateFrom, dateTo, showToast]);

  useEffect(() => {
    loadLogs();
  }, [loadLogs]);

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-[2rem] border border-border/60 p-6 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-black text-secondary flex items-center gap-2">
              <Shield size={20} className="text-primary" /> Forensic System Activity Logs
            </h3>
            <p className="text-xs font-medium text-text-muted mt-0.5">
              Immutable MySQL audit trail recording logins, access restrictions, payment approvals, grading, and data changes ({total} events).
            </p>
          </div>
          <button
            type="button"
            onClick={loadLogs}
            className="tx-btn tx-btn-outline px-4 py-2.5 text-xs self-start"
          >
            <RefreshCw size={14} /> Refresh
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <div className="relative lg:col-span-2">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setPage(1);
                setSearch(e.target.value);
              }}
              placeholder="Search actor, action, details..."
              className="w-full bg-bg-soft border border-border rounded-xl pl-10 pr-3.5 py-2.5 text-xs font-semibold outline-none focus:border-primary"
            />
          </div>
          <select
            value={moduleFilter}
            onChange={(e) => {
              setPage(1);
              setModuleFilter(e.target.value);
            }}
            className="bg-bg-soft border border-border rounded-xl px-3 py-2.5 text-xs font-bold"
          >
            <option value="all">All Modules</option>
            {modules.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
          <select
            value={severityFilter}
            onChange={(e) => {
              setPage(1);
              setSeverityFilter(e.target.value);
            }}
            className="bg-bg-soft border border-border rounded-xl px-3 py-2.5 text-xs font-bold"
          >
            <option value="">All Severities</option>
            <option value="info">Info</option>
            <option value="warning">Warning</option>
            <option value="critical">Critical</option>
          </select>
          <div className="flex gap-1.5">
            <input
              type="date"
              value={dateFrom}
              onChange={(e) => {
                setPage(1);
                setDateFrom(e.target.value);
              }}
              className="w-1/2 bg-bg-soft border border-border rounded-xl px-2 py-2 text-[11px] font-bold"
              title="From date"
            />
            <input
              type="date"
              value={dateTo}
              onChange={(e) => {
                setPage(1);
                setDateTo(e.target.value);
              }}
              className="w-1/2 bg-bg-soft border border-border rounded-xl px-2 py-2 text-[11px] font-bold"
              title="To date"
            />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-[2rem] border border-border/60 shadow-sm overflow-hidden">
        {loading ? (
          <div className="py-20 flex flex-col items-center justify-center gap-2">
            <Loader2 size={28} className="animate-spin text-primary" />
            <p className="text-xs font-bold text-text-muted">Loading audit trail...</p>
          </div>
        ) : logs.length === 0 ? (
          <div className="py-16 text-center text-xs font-bold text-text-muted">
            No audit events match your current filters.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-bg-soft border-b border-border/60 text-[10px] font-black uppercase text-text-muted">
                  <th className="px-5 py-4">Timestamp</th>
                  <th className="px-5 py-4">Actor</th>
                  <th className="px-5 py-4">Module &amp; Action</th>
                  <th className="px-5 py-4">Details</th>
                  <th className="px-5 py-4">Severity</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/40">
                {logs.map((log) => (
                  <tr key={log.id} className="hover:bg-bg-soft/40">
                    <td className="px-5 py-3.5 whitespace-nowrap text-text-muted font-semibold">
                      <p>{formatDateTime(log.createdAt)}</p>
                      {log.ipAddress && <p className="text-[10px] font-mono">{log.ipAddress}</p>}
                    </td>
                    <td className="px-5 py-3.5">
                      <p className="font-black text-secondary">{log.actorName}</p>
                      <p className="text-[10px] text-text-muted">
                        {log.actorRole ? `${log.actorRole} • ` : ''}
                        {log.actorEmail || 'system'}
                      </p>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="text-[10px] font-black uppercase text-primary block">
                        {log.module}
                      </span>
                      <span className="font-bold text-secondary">{log.action}</span>
                    </td>
                    <td className="px-5 py-3.5 text-text-muted max-w-md break-words">
                      {log.details || '—'}
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase ${
                          log.severity === 'critical'
                            ? 'bg-red-50 text-red-700 border border-red-200'
                            : log.severity === 'warning'
                            ? 'bg-amber-50 text-amber-800 border border-amber-200'
                            : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        }`}
                      >
                        {log.severity}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        <div className="px-6 py-4 border-t border-border/50 flex items-center justify-between text-xs font-bold text-text-muted">
          <span>
            Page {page} of {totalPages} ({total} total records)
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="tx-btn tx-btn-outline px-3 py-1.5 text-xs"
            >
              <ChevronLeft size={14} /> Prev
            </button>
            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="tx-btn tx-btn-outline px-3 py-1.5 text-xs"
            >
              Next <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PortalLogs;
