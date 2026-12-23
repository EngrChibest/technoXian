import React from 'react';
import { Chip } from '@mui/material';

const STATUS_META = {
  pending_payment: {
    label: 'Payment Required',
    bg: '#FEF3C7',
    color: '#92400E',
  },
  payment_submitted: {
    label: 'Awaiting Verification',
    bg: '#E0F2FE',
    color: '#075985',
  },
  approved: {
    label: 'Approved & Enrolled',
    bg: '#DCFCE7',
    color: '#166534',
  },
  rejected: {
    label: 'Payment Rejected',
    bg: '#FEE2E2',
    color: '#991B1B',
  },
};

export default function EnrollmentStatusChip({ status, size = 'small' }) {
  const meta = STATUS_META[status] || {
    label: status || 'Unknown',
    bg: '#F1F5F9',
    color: '#334155',
  };

  return (
    <Chip
      size={size}
      label={meta.label}
      sx={{
        backgroundColor: meta.bg,
        color: meta.color,
        fontWeight: 600,
        fontSize: '0.75rem',
        borderRadius: '8px',
      }}
    />
  );
}
