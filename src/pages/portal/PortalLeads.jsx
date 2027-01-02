import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Inbox, Search, Download, Trash2, Eye, X, Loader2 } from 'lucide-react';
import * as XLSX from 'xlsx';
import { portalApi, formatDateTime } from '../../utils/portalApi';
import { useToast } from '../../context/ToastContext';

const LEAD_TABS = [
  { key: 'tech_centre', label: 'School Tech Centres' },
  { key: 'roboclub', label: 'RoboClub' },
  { key: 'nxr_lab', label: 'NXR Lab' },
  { key: 'corporate', label: 'Corporate Club' },
  { key: 'volunteer', label: 'Volunteers' },
  { key: 'wrc', label: 'WRC Championship' },
  { key: 'contact', label: 'Contact Messages' },
  { key: 'newsletter', label: 'Newsletter' },
];

const VALID_TAB_KEYS = new Set(LEAD_TABS.map((t) => t.key));

const PortalLeads = ({ role, user }) => {
  const isAdmin = role === 'admin';
  const isReadOnly = Boolean(user?.readOnlyRestricted);
  const { showToast } = useToast();
  const [searchParams, setSearchParams] = useSearchParams();

  const tabFromUrl = searchParams.get('tab');
  const [activeTab, setActiveTab] = useState(
    tabFromUrl && VALID_TAB_KEYS.has(tabFromUrl) ? tabFromUrl : 'tech_centre'
  );
  const [counts, setCounts] = useState({});
  const [rows, setRows] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [selectedRow, setSelectedRow] = useState(null);

  useEffect(() => {
    if (tabFromUrl && VALID_TAB_KEYS.has(tabFromUrl) && tabFromUrl !== activeTab) {
      setActiveTab(tabFromUrl);
    }
  }, [tabFromUrl, activeTab]);

  const handleSelectTab = (key) => {
    setActiveTab(key);
    setSearchParams({ tab: key }, { replace: true });
  };

  const loadLeads = useCallback(async () => {
    setLoading(true);
    const res = await portalApi.getLeads(activeTab);
    if (res.ok) {
      setCounts(res.counts || {});
      setRows(res.records?.[activeTab] || []);
    } else {
      showToast(res.message || 'Could not load website form submissions.', 'error');
    }
    setLoading(false);
  }, [activeTab, showToast]);

  useEffect(() => {
    loadLeads();
  }, [loadLeads]);

  const filtered = rows.filter((r) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return JSON.stringify(r).toLowerCase().includes(q);
  });

  const handleExportExcel = () => {
    if (filtered.length === 0) {
      showToast('No records to export.', 'warning');
      return;
    }
    const ws = XLSX.utils.json_to_sheet(filtered);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, activeTab.toUpperCase());
    XLSX.writeFile(wb, `TechnoXian_${activeTab}_leads_${new Date().toISOString().slice(0, 10)}.xlsx`);
    showToast(`Exported ${filtered.length} records to Excel!`, 'success');
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Permanently delete this website submission?')) return;
    const res = await portalApi.deleteLead(activeTab, id);
    if (!res.ok) {
      showToast(res.message || 'Could not delete record.', 'error');
      return;
    }
    showToast('Submission deleted.', 'success');
    loadLeads();
  };

  const getPrimaryName = (r) =>
    r.school_name ||
    r.full_name ||
    (r.first_name ? `${r.first_name} ${r.last_name || ''}`.trim() : '') ||
    r.entity_name ||
    r.rep_name ||
    `Record #${r.id}`;

  const getPrimaryEmail = (r) => r.email || r.rep_email || r.liaison_email || '—';
  const getPrimaryPhone = (r) => r.mobile_number || r.rep_phone || r.liaison_mobile || '—';
  const getSummaryField = (r) =>
    r.partnership_model ||
    r.learning_focus ||
    r.membership_plan ||
    r.interest_category ||
    r.subject ||
    r.job_designation ||
    r.city_of_residence ||
    '—';

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-[2rem] border border-border/60 p-5 shadow-sm space-y-4">
        <div className="flex flex-wrap gap-2">
          {LEAD_TABS.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => handleSelectTab(tab.key)}
              className={`px-3.5 py-2 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTab === tab.key
                  ? 'bg-primary text-white shadow-md shadow-primary/20'
                  : 'bg-bg-soft text-text-muted hover:text-secondary'
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`px-1.5 py-0.5 rounded-full text-[10px] ${
                  activeTab === tab.key ? 'bg-white/20 text-white' : 'bg-white text-secondary'
                }`}
              >
                {counts[tab.key] ?? 0}
              </span>
            </button>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search leads by name, email, phone, organization..."
              className="w-full bg-bg-soft border border-border rounded-2xl pl-10 pr-4 py-2.5 text-xs font-semibold outline-none focus:border-primary"
            />
          </div>
          <button
            type="button"
            onClick={handleExportExcel}
            className="tx-btn tx-btn-outline px-4 py-2.5 text-xs"
          >
            <Download size={14} /> Export Excel (.xlsx)
          </button>
        </div>
      </div>

      <div className="bg-white rounded-[2rem] border border-border/60 shadow-sm overflow-hidden">
        {loading ? (
          <div className="py-20 flex flex-col items-center justify-center gap-2">
            <Loader2 size={28} className="animate-spin text-primary" />
            <p className="text-xs font-bold text-text-muted">Loading website submissions...</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-16 text-center text-xs font-bold text-text-muted">
            <Inbox size={34} className="text-emerald-300 mx-auto mb-2" />
            No submissions found in this table.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-bg-soft border-b border-border/60 text-[10px] font-black uppercase text-text-muted">
                  <th className="px-6 py-4">Applicant / Organization</th>
                  <th className="px-6 py-4">Email &amp; Phone</th>
                  <th className="px-6 py-4">Focus / Category</th>
                  <th className="px-6 py-4">Submitted</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/40">
                {filtered.map((row) => (
                  <tr key={row.id} className="hover:bg-bg-soft/40">
                    <td className="px-6 py-4 font-black text-secondary">{getPrimaryName(row)}</td>
                    <td className="px-6 py-4">
                      <p className="font-semibold text-secondary">{getPrimaryEmail(row)}</p>
                      <p className="text-[11px] text-text-muted">{getPrimaryPhone(row)}</p>
                    </td>
                    <td className="px-6 py-4 font-semibold text-primary-dark">
                      {getSummaryField(row)}
                    </td>
                    <td className="px-6 py-4 text-text-muted">{formatDateTime(row.created_at)}</td>
                    <td className="px-6 py-4 text-right">
                      <div className="inline-flex gap-2">
                        <button
                          type="button"
                          onClick={() => setSelectedRow(row)}
                          className="px-3 py-1.5 rounded-xl bg-bg-soft hover:bg-emerald-50 text-secondary hover:text-primary font-black text-[11px] flex items-center gap-1"
                        >
                          <Eye size={13} /> View
                        </button>
                        {isAdmin && !isReadOnly && (
                          <button
                            type="button"
                            onClick={() => handleDelete(row.id)}
                            className="p-1.5 rounded-xl bg-red-50 text-red-600 hover:bg-red-100"
                          >
                            <Trash2 size={13} />
                          </button>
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

      {selectedRow && (
        <div className="fixed inset-0 z-[120] bg-secondary/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-xl rounded-[2rem] shadow-2xl border border-border overflow-hidden max-h-[85vh] flex flex-col">
            <div className="p-6 border-b border-border/50 flex items-center justify-between">
              <h3 className="text-base font-black text-secondary">
                Submission Details (#{selectedRow.id})
              </h3>
              <button
                type="button"
                onClick={() => setSelectedRow(null)}
                className="p-2 rounded-xl hover:bg-bg-soft text-text-muted"
              >
                <X size={18} />
              </button>
            </div>
            <div className="p-6 overflow-y-auto grid sm:grid-cols-2 gap-4 text-xs">
              {Object.entries(selectedRow).map(([k, v]) => (
                <div key={k} className="p-3 rounded-xl bg-bg-soft border border-border/40">
                  <p className="text-[10px] font-black uppercase text-text-muted">
                    {k.replace(/_/g, ' ')}
                  </p>
                  <p className="font-bold text-secondary mt-0.5 break-words">{String(v ?? '—')}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PortalLeads;
