import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Home } from '@/pages/Home';
import { About } from '@/pages/About';
import { Careers } from '@/pages/Careers';
import { CareerDetails } from '@/pages/CareerDetails';
import { Blog } from '@/pages/Blog';
import { BlogDetails } from '@/pages/BlogDetails';
import { Contact } from '@/pages/Contact';
import { Login } from '@/pages/Login';
import { Register } from '@/pages/Register';
import { StudentDashboard } from '@/pages/dashboard/StudentDashboard';
import { StudentAssessments } from '@/pages/dashboard/StudentAssessments';
import { StudentRecommendations } from '@/pages/dashboard/StudentRecommendations';
import { StudentSavedCareers } from '@/pages/dashboard/StudentSavedCareers';
import { StudentExplore } from '@/pages/dashboard/StudentExplore';
import { StudentCounseling } from '@/pages/dashboard/StudentCounseling';
import { CounselorDashboard } from '@/pages/dashboard/CounselorDashboard';
import { CounselorAppointments } from '@/pages/dashboard/CounselorAppointments';
import { CounselorStudents } from '@/pages/dashboard/CounselorStudents';
import { AdminDashboard } from '@/pages/dashboard/AdminDashboard';
import { AdminStudents } from '@/pages/dashboard/AdminStudents';
import { AdminCounselors } from '@/pages/dashboard/AdminCounselors';
import { AdminCareers } from '@/pages/dashboard/AdminCareers';
import { AdminContent } from '@/pages/dashboard/AdminContent';
import { AdminSettings } from '@/pages/dashboard/AdminSettings';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-career-paper">
      <Navbar />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/careers/:id" element={<CareerDetails />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:id" element={<BlogDetails />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard/student" element={<StudentDashboard />} />
          <Route path="/dashboard/student/assessments" element={<StudentAssessments />} />
          <Route path="/dashboard/student/recommendations" element={<StudentRecommendations />} />
          <Route path="/dashboard/student/saved" element={<StudentSavedCareers />} />
          <Route path="/dashboard/student/explore" element={<StudentExplore />} />
          <Route path="/dashboard/student/counseling" element={<StudentCounseling />} />
          <Route path="/dashboard/counselor" element={<CounselorDashboard />} />
          <Route path="/dashboard/counselor/appointments" element={<CounselorAppointments />} />
          <Route path="/dashboard/counselor/students" element={<CounselorStudents />} />
          <Route path="/dashboard/admin" element={<AdminDashboard />} />
          <Route path="/dashboard/admin/students" element={<AdminStudents />} />
          <Route path="/dashboard/admin/counselors" element={<AdminCounselors />} />
          <Route path="/dashboard/admin/careers" element={<AdminCareers />} />
          <Route path="/dashboard/admin/content" element={<AdminContent />} />
          <Route path="/dashboard/admin/settings" element={<AdminSettings />} />
          <Route path="/dashboard/*" element={<StudentDashboard />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Layout />
    </BrowserRouter>
  );
}
