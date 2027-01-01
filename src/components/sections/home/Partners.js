import __txAsset1 from "./../../../assets/images/section/home/Ministry.png";
import __txAsset2 from "./../../../assets/images/section/home/abira-logo.png";
import __txAsset3 from "./../../../assets/images/section/home/Digital.png";
import __txAsset4 from "./../../../assets/images/section/home/NEGD.png";
import __txAsset5 from "./../../../assets/images/section/home/AICRA.png";
import { Container, Grid } from "@mui/material";
import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Building2 } from "lucide-react";
import Image from "../../elements/Image";

export default function Partners (){
    return (
        <Container maxWidth='false' sx={{backgroundColor: '#F4F4F4', mt: '10%', mb: '5%'}} data-aos="fade-up">
            <div className="container-sm">
                <h3 className="partner-header">Our Partners</h3>
                <Grid container spacing={6} sx={{pb: '4%', px: 'auto',display: 'flex', justifyContent: 'center'}}>
                    <Grid item xs={12} sm={3} md={3}>
                        <Image
                            src={__txAsset1}
                            alt="Ministry Partner" 
                            style={{margin: '0 auto'}}
                        />
                    </Grid>
                    <Grid item xs={12} sm={3} md={3}>
                        <Image
                            src={__txAsset2}
                            alt="Abira Automation" 
                            style={{margin: '0 auto'}}
                        />
                    </Grid>
                    <Grid item xs={12} sm={3} md={3}>
                        <Image
                            src={__txAsset3}
                            alt="Digital India" 
                            style={{margin: '0 auto'}}
                        />
                    </Grid>
                    <Grid item xs={12} sm={3} md={3}>
                        <Image
                            src={__txAsset4}
                            alt="NeGD" 
                            style={{margin: '0 auto'}}
                        />
                    </Grid>
                    <Grid item xs={12} sm={3} md={3}>
                        <Image
                            src={__txAsset5}
                            alt="AICRA" 
                            style={{margin: '0 auto'}}
                        />
                    </Grid>
                </Grid>

                {/* Co-Branded Partner School Tech Centres Banner */}
                <div className="tx-tc-page !bg-transparent pb-[48px]">
                    <div className="rounded-[18px] bg-white border border-[#E2E8F0] p-[24px] sm:p-[30px] shadow-xs">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-[16px]">
                            <div className="flex items-start gap-[14px]">
                                <div className="w-[46px] h-[46px] rounded-[12px] bg-[#ECFDF5] text-[#007A41] flex items-center justify-center shrink-0 mt-[2px]">
                                    <Building2 size={22} />
                                </div>
                                <div>
                                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#007A41] mb-[4px]">
                                        Partner School Tech Centres
                                    </p>
                                    <h4 className="text-[20px] sm:text-[22px] font-extrabold text-[#0F172A] mb-[6px]">
                                        Launch a Co-Branded TechnoXian Tech Centre at Your School
                                    </h4>
                                    <p className="text-[14px] text-[#475569] leading-[1.6] max-w-[680px]">
                                        We are onboarding forward-thinking schools across Nigeria to deliver hands-on Coding, Robotics, UI/UX, Web Development, Data Analysis, and AI for learners aged 7+ under our zero-CapEx Hub Model or Franchise Model.
                                    </p>
                                </div>
                            </div>
                            <div className="flex flex-wrap gap-[10px] shrink-0">
                                <Link
                                    to="/tech-centre"
                                    className="inline-flex items-center gap-[8px] px-[18px] py-[10px] rounded-[10px] bg-[#00A859] hover:bg-[#007A41] text-white font-bold text-[13.5px] whitespace-nowrap transition-colors"
                                >
                                    Explore Models
                                    <ArrowRight size={15} />
                                </Link>
                                <Link
                                    to="/tech-centre-form"
                                    className="inline-flex items-center gap-[6px] px-[16px] py-[10px] rounded-[10px] bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#0F172A] font-bold text-[13.5px] whitespace-nowrap transition-colors"
                                >
                                    Partner Your School
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Container>
    )
}