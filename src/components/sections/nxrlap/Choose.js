import { Button, Grid } from "@mui/material";
import React from "react";
import { Link } from "react-router-dom";
import styled from 'styled-components';


export default function Beneficts (){

    const HeroButton = styled(Button)({
        textTransform: 'capitalize',
        fontSize: '16px',
        textAlign: 'center'
      })


    return (
        <div className="container-sm" data-aos="fade-up" style={{marginTop: '13%', marginBottom: '5%'}}>
            <h3 className=" mt-0 mb-16 reveal-from-bottom " data-reveal-delay="200" style={{ marginTop: '5%', textAlign: 'center', textTransform: 'capitalize'}}>Are you interested?</h3>
            <Grid container spacing={2}>
                <Grid item xs={12} sm={12} md={12} data-aos="fade-up">
                    <p style={{textAlign: 'center'}}> Send us a message, and our team will reach out to you shortly. </p>
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '14px', flexWrap: 'wrap' }}>
                        <Link to='/nxr-lab-form'>
                            <HeroButton
                            variant="contained"
                            >
                            Request NXR Lab Setup
                            </HeroButton>
                        </Link>
                        <Link to='/tech-centre'>
                            <HeroButton
                            variant="outlined"
                            >
                            Explore Zero-CapEx School Tech Centres
                            </HeroButton>
                        </Link>
                    </div>
                </Grid>
            </Grid>
        </div>
    )
}