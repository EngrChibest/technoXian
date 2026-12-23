import React from 'react';
import { Box, Button, IconButton, Modal, Typography } from '@mui/material';
import { Link, useLocation } from 'react-router-dom';
import CloseIcon from '@mui/icons-material/Close';

export default function PopUpModal() {
  const location = useLocation();
  const isPortalRoute =
    location.pathname.startsWith('/login') || location.pathname.startsWith('/dashboard');

  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  React.useEffect(() => {
    if (isPortalRoute) {
      setOpen(false);
      return undefined;
    }
    const timer = setTimeout(() => {
      handleOpen();
    }, 2000);
    return () => clearTimeout(timer);
  }, [isPortalRoute]);

  const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: { xs: '90%', sm: 420 },
    bgcolor: 'background.paper',
    textAlign: 'center',
    boxShadow:
      'rgb(145 158 171 / 20%) 0px 11px 15px -7px, rgb(145 158 171 / 14%) 0px 24px 38px 3px, rgb(145 158 171 / 12%) 0px 9px 46px 8px',
    padding: '32px',
    borderRadius: '25px',
  };

  return (
    <React.Fragment>
      <Modal
        keepMounted
        open={open}
        onClose={handleClose}
        aria-labelledby="wrc-modal-title"
        aria-describedby="wrc-modal-body"
      >
        <Box sx={style} style={{ color: 'green' }}>
          <IconButton
            onClick={handleClose}
            aria-label="Close modal"
            size="small"
            sx={{
              position: 'absolute',
              right: 12,
              top: 12,
              color: '#4B5563',
            }}
          >
            <CloseIcon />
          </IconButton>
          <Typography
            id="wrc-modal-title"
            variant="h5"
            component="h2"
            sx={{ mt: 1, mb: 1.5, fontWeight: 700 }}
          >
            WORLD ROBOTICS CHAMPIONSHIP
          </Typography>
          <Typography
            variant="subtitle2"
            component="p"
            sx={{ my: 1.5, fontWeight: 600, letterSpacing: '0.04em' }}
          >
            UPCOMING EDITION — REGISTER YOUR INTEREST
          </Typography>
          <Typography id="wrc-modal-body" variant="body1" component="p" sx={{ mt: 2, mb: 1 }}>
            Learning, Sharing, Competing, Winning! Youngsters from around the world
            coming together to challenge in 10 categories.
          </Typography>

          <Link to="/popup">
            <Button
              onClick={handleClose}
              variant="contained"
              sx={{ backgroundColor: '#00A859', '&:hover': { backgroundColor: '#008C4A' }, mt: 3 }}
            >
              Register
            </Button>
          </Link>
        </Box>
      </Modal>
    </React.Fragment>
  );
}