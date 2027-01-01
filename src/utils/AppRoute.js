import React, { useEffect } from 'react';
import { BrowserRouter as Router, Navigate, Route, Routes, useLocation } from 'react-router-dom';

import Home from '../views/Home';
import HomePreview from '../views/HomePreview';
import About from '../views/About';
import RoboClub from '../views/RoboClub';
import RoboCup from '../views/RobotCompetition';
import NXRLab from '../views/NXRLab';
import Corporate from '../views/Corporate';
import CorporateForm from '../views/CorporateForm';
import Enterpreneurship from '../views/Enterpreneurship';
import FAQs from '../views/FAQs';
import Contact from '../views/Contact';
import Register from '../views/RoboClubForm';
import Volunteer from '../views/Volunteer';
import VolunteerForm from '../views/VolunteerForm';
import NXRLabForm from '../views/NXRLabFom';
import PopUp from '../views/PopUp';
import TechCentre from '../views/TechCentre';
import TechCentreForm from '../views/TechCentreForm';
import Login from '../views/Login';
import SignUp from '../views/SignUp';
import StudentDashboard from '../views/StudentDashboard';
import StaffDashboard from '../views/StaffDashboard';
import PortalWrapper from '../pages/portal/PortalWrapper';
import NotFound from '../views/NotFound';
import ScrollToTop from './ScrollToTop';

const RouteChromeManager = () => {
  const { pathname } = useLocation();
  const isPortalOrAuth =
    pathname.startsWith('/portal') ||
    pathname.startsWith('/login') ||
    pathname.startsWith('/signup') ||
    pathname.startsWith('/sign-up') ||
    pathname.startsWith('/auth') ||
    pathname.startsWith('/dashboard');

  const isLegacyHome = pathname === '/home-legacy';
  const isModernFullWidth = !isPortalOrAuth && !isLegacyHome;

  useEffect(() => {
    document.documentElement.classList.toggle('tx-portal-root', isPortalOrAuth);
    document.documentElement.classList.toggle('tx-modern-root', isModernFullWidth);
    return () => {
      document.documentElement.classList.remove('tx-portal-root');
      document.documentElement.classList.remove('tx-modern-root');
    };
  }, [isPortalOrAuth, isModernFullWidth]);

  return null;
};

const AppRoute = () => {
  return (
    <Router>
      <ScrollToTop />
      <RouteChromeManager />
      <Routes>
        <Route path="/" element={<HomePreview />} />
        <Route path="/home-v2" element={<Navigate to="/" replace />} />
        <Route path="/home-preview" element={<Navigate to="/" replace />} />
        <Route path="/home-legacy" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/tech-centre" element={<TechCentre />} />
        <Route path="/school-tech-centres" element={<TechCentre />} />
        <Route path="/tech-centre-form" element={<TechCentreForm />} />
        <Route path="/robotics-club" element={<RoboClub />} />
        <Route path="/robotics-competition" element={<RoboCup />} />
        <Route path="/nxr-lab" element={<NXRLab />} />
        <Route path="/corporate-club" element={<Corporate />} />
        <Route path="/corporate-form" element={<CorporateForm />} />
        <Route path="/enterpreneurship" element={<Enterpreneurship />} />
        <Route path="/entrepreneurship" element={<Enterpreneurship />} />
        <Route path="/faqs" element={<FAQs />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/register" element={<Register />} />
        <Route path="/nxr-lab-form" element={<NXRLabForm />} />
        <Route path="/volunteer" element={<Volunteer />} />
        <Route path="/popup" element={<PopUp />} />
        <Route path="/volunteer-form" element={<VolunteerForm />} />
        <Route path="/login" element={<Login />} />
        <Route path="/auth/sign-in" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/sign-up" element={<SignUp />} />
        <Route path="/auth/sign-up" element={<SignUp />} />
        <Route path="/dashboard/student" element={<StudentDashboard />} />
        <Route path="/dashboard/staff" element={<StaffDashboard />} />
        <Route path="/portal/:role" element={<PortalWrapper />} />
        <Route path="/portal/:role/:tab" element={<PortalWrapper />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
};

export default AppRoute;
