import __txAsset1 from "../../src/assets/images/section/form/corporate.png";
import { Grid } from "@mui/material";
import React from "react";
import Image from "../components/elements/Image";
import CorporateClubForm from "../components/forms/CorporateClubForm";
import LayoutDefault from '../layouts/LayoutDefault';
import AOS from "aos";
import "aos/dist/aos.css";

export default function CorporateForm() {
  React.useEffect(() => {
    AOS.init({ easing: 'ease-out-back', duration: 1200, once: true });
  }, []);

  return (
    <LayoutDefault>
      <div className="container-sm" style={{ paddingBottom: '64px' }}>
        <Grid container spacing={4} sx={{ mt: { xs: '110px', md: '130px' }, mx: 'auto', alignItems: 'flex-start' }} data-aos="fade-up">
          <Grid item xs={12} md={5}>
            <Image
              src={__txAsset1}
              alt="TechnoXian Corporate Club"
              style={{ width: '100%', maxHeight: '760px', objectFit: 'cover', borderRadius: '16px' }}
            />
          </Grid>
          <Grid item xs={12} md={7}>
            <CorporateClubForm />
          </Grid>
        </Grid>
      </div>
    </LayoutDefault>
  );
}