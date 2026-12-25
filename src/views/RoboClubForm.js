import __txAsset1 from "../../src/assets/images/section/form/roboclub.jpg";
import { Grid } from "@mui/material";
import React from "react";
import Image from "../components/elements/Image";
import RoboForm from "../components/sections/roboform/RoboForm";
import LayoutDefault from '../layouts/LayoutDefault';
import AOS from "aos";
import "aos/dist/aos.css";

export default function RoboClubForm() {
  React.useEffect(() => {
    AOS.init({ easing: 'ease-out-back', duration: 1200, once: true });
  }, []);

  return (
    <LayoutDefault>
      <div className="container-sm" style={{ paddingBottom: '64px' }} data-aos="fade-up">
        <Grid container spacing={4} sx={{ mt: { xs: '110px', md: '130px' }, mx: 'auto', alignItems: 'flex-start' }}>
          <Grid item xs={12} md={5}>
            <Image
              src={__txAsset1}
              alt="TechnoXian RoboClub"
              style={{ width: '100%', maxHeight: '760px', objectFit: 'cover', borderRadius: '16px' }}
            />
          </Grid>
          <Grid item xs={12} md={7}>
            <RoboForm />
          </Grid>
        </Grid>
      </div>
    </LayoutDefault>
  );
}