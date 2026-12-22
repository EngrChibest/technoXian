import { Grid } from "@mui/material";
import React from "react";
import Image from "../components/elements/Image";
import WRCRegistrationForm from "../components/forms/WRCRegistrationForm";
import LayoutDefault from '../layouts/LayoutDefault';
import AOS from "aos";
import "aos/dist/aos.css";

export default function PopUp() {
  React.useEffect(() => {
    AOS.init({ easing: 'ease-out-back', duration: 1200, once: true });
  }, []);

  return (
    <LayoutDefault>
      <div className="container-sm" style={{ paddingBottom: '64px' }}>
        <Grid container spacing={4} sx={{ mt: { xs: '110px', md: '130px' }, mx: 'auto', alignItems: 'flex-start' }} data-aos="fade-up">
          <Grid item xs={12} md={5}>
            <Image
              src={require('../../src/assets/images/section/form/nxr-lab.jpg')}
              alt="World Robotics Championship 2026"
              style={{ width: '100%', maxHeight: '760px', objectFit: 'cover', borderRadius: '16px' }}
            />
          </Grid>
          <Grid item xs={12} md={7}>
            <WRCRegistrationForm />
          </Grid>
        </Grid>
      </div>
    </LayoutDefault>
  );
}