import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle } from 'lucide-react';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import TermsAgreementModal from './TermsAgreementModal';
import { CURRENT_TERMS_VERSION } from '../../data/termsPolicies';

const PortalLayout = ({ children, role, title, user, pendingVerifications = 0 }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const needsTermsAcceptance = Boolean(
    user && (!user.termsAcceptedAt || user.termsVersion !== CURRENT_TERMS_VERSION)
  );

  return (
    <div className="tx-portal flex min-h-screen bg-bg-soft">
      {/* Mandatory Scroll-to-Read Terms & Policies Modal on First Dashboard Login */}
      <TermsAgreementModal isOpen={needsTermsAcceptance} />

      {/* Mobile Backdrop */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-secondary/30 backdrop-blur-sm z-[50] lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <Sidebar
        role={role}
        user={user}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        pendingVerifications={pendingVerifications}
      />

      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <Topbar
          title={title}
          user={user}
          role={role}
          onMenuClick={() => setIsSidebarOpen(true)}
        />

        {user?.readOnlyRestricted && (
          <div className="bg-amber-50 border-b border-amber-200 px-4 md:px-8 py-2.5 flex items-center gap-2.5 text-xs font-bold text-amber-900 no-print">
            <AlertTriangle size={16} className="text-amber-600 shrink-0" />
            <span>
              Your account is currently in <strong>Read-Only Mode</strong>. You can view records, but creating, editing, or deleting portal data is disabled.
              {user?.restrictionReason ? ` Reason: ${user.restrictionReason}` : ''}
            </span>
          </div>
        )}

        <motion.main
          key={title}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="flex-1 p-4 md:p-6 overflow-y-auto custom-scrollbar"
        >
          <div className="max-w-7xl mx-auto">{children}</div>
        </motion.main>
      </div>
    </div>
  );
};

export default PortalLayout;
