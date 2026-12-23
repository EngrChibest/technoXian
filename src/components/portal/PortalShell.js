import React from 'react';
import { Box, Button, Chip, IconButton, Tooltip, Typography } from '@mui/material';
import LogoutIcon from '@mui/icons-material/Logout';
import RefreshIcon from '@mui/icons-material/Refresh';
import { useNavigate } from 'react-router-dom';
import LayoutDefault from '../../layouts/LayoutDefault';
import { useAuth } from '../../context/AuthContext';

export default function PortalShell({ title, subtitle, onRefresh, refreshing = false, children }) {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    navigate('/login', { replace: true });
  };

  const roleLabel =
    user?.role === 'admin' ? 'Administrator' : user?.role === 'staff' ? 'Staff' : 'Student';

  return (
    <LayoutDefault>
      <Box
        sx={{
          backgroundColor: '#F8FAFC',
          minHeight: 'calc(100vh - 120px)',
          pt: { xs: '105px', md: '122px' },
          pb: 10,
          px: { xs: 2, sm: 3 },
        }}
      >
        <Box sx={{ maxWidth: 1200, mx: 'auto' }}>
          <Box
            sx={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 2,
              mb: 3.5,
              pb: 2.5,
              borderBottom: '1px solid #E2E8F0',
            }}
          >
            <Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, flexWrap: 'wrap' }}>
                <Typography
                  variant="h4"
                  component="h1"
                  sx={{ fontWeight: 700, color: '#0F172A', fontSize: { xs: '1.45rem', sm: '1.85rem' }, m: 0 }}
                >
                  {title}
                </Typography>
                <Chip
                  size="small"
                  label={roleLabel}
                  sx={{
                    backgroundColor: user?.role === 'student' ? '#ECFDF5' : '#064E3B',
                    color: user?.role === 'student' ? '#047857' : '#FFFFFF',
                    fontWeight: 600,
                    borderRadius: '8px',
                  }}
                />
              </Box>
              {subtitle && (
                <Typography variant="body2" sx={{ color: '#64748B', mt: 0.5 }}>
                  {subtitle}
                </Typography>
              )}
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flexWrap: 'wrap' }}>
              {user && (
                <Box sx={{ textAlign: { xs: 'left', sm: 'right' }, mr: 0.5 }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#0F172A', lineHeight: 1.2 }}>
                    {user.fullName}
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#64748B' }}>
                    {user.email}
                  </Typography>
                </Box>
              )}
              {onRefresh && (
                <Tooltip title="Refresh data">
                  <IconButton
                    onClick={onRefresh}
                    disabled={refreshing}
                    sx={{ border: '1px solid #E2E8F0', backgroundColor: '#FFFFFF' }}
                    aria-label="Refresh dashboard"
                  >
                    <RefreshIcon fontSize="small" />
                  </IconButton>
                </Tooltip>
              )}
              <Button
                id="portal-signout-btn"
                variant="outlined"
                color="inherit"
                startIcon={<LogoutIcon fontSize="small" />}
                onClick={handleLogout}
                sx={{
                  textTransform: 'none',
                  fontWeight: 600,
                  borderColor: '#CBD5E1',
                  backgroundColor: '#FFFFFF',
                  color: '#334155',
                  '&:hover': { borderColor: '#94A3B8', backgroundColor: '#F1F5F9' },
                }}
              >
                Sign Out
              </Button>
            </Box>
          </Box>

          {children}
        </Box>
      </Box>
    </LayoutDefault>
  );
}
