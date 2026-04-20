import React, { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import HeroSection from './components/HeroSection';
import FeaturesSection from './components/FeaturesSection';
import UserTypesSection from './components/UserTypesSection';
import CTASection from './components/CTASection';
import Footer from './components/Footer';
import StudentLogin from './components/logins/StudentLogin';
import AlumniLogin from './components/logins/AlumniLogin';
import FacultyLogin from './components/logins/FacultyLogin';
import AdminLogin from './components/logins/AdminLogin';
import StudentDashboard from './components/dashboards/StudentDasboard';
import AlumniDashboard from './components/alumni/AlumniDashboard';
import AdminDashboard from './components/dashboards/AdminDashboard';
import AdminUserLists from './components/admin/AdminUserLists';
const FacultyBulkUpload = lazy(() => import('./components/admin/FacultyBulkUpload'));
const AdminStudentList = lazy(() => import('./components/admin/AdminStudentList'));
const AdminFacultyList = lazy(() => import('./components/admin/AdminFacultyList'));
const AdminAlumniList = lazy(() => import('./components/admin/AdminAlumniList'));
import FacultyDashboard from './components/dashboards/FacultyDashboard';

// student
import StudentFindAlumni from './components/student/StudentFindAlumni';

// faculty
import FacultyInternship from './components/faculty/FacultyInternship';
import FacultyForum from './components/faculty/FacultyForum'

// alumni
import AlumniEvents from './components/alumni/AlumniEvents';
import AlumniProfile from './components/alumni/AlumniProfile'
import AlumniOverview from './components/alumni/AlumniOverview'
import AlumniMentorship from './components/alumni/AlumniMentorship';

// Homepage Component
function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <HeroSection />
      <FeaturesSection />
      <UserTypesSection />
      <CTASection />
      <Footer />
    </div>
  );
}



function App() {
  return (
    <ToastProvider>
      <Router>
        <Routes>
          <Route path="/" element={<HomePage />} />
          
          <Route path="/alumni-login" element={<AlumniLogin />} />
          <Route path="/faculty-login" element={<FacultyLogin />} />
          <Route path="/admin-login" element={<AdminLogin />} />
          <Route path="/alumni-dashboard" element={<AlumniDashboard />} />
          {/* <Route path="/opportunities" element={<Opportunities />} /> */}
          
          <Route path="/alumni/forum" element={<AlumniForum />} />
          <Route path="/register" element={<Register />} />
          <Route path="/admin-dashboard" element={<AdminDashboard />} />
          <Route path="/admin/faculty-upload" element={<Suspense fallback={<div>Loading...</div>}><FacultyBulkUpload /></Suspense>} />
          
          <Route path="/faculty-dashboard" element={<FacultyDashboard />} />
          <Route path="/faculty/profile" element={<FacultyProfile />} />
          <Route path="/mentorship-oversight" element={<MentorshipOversight />} />
          <Route path="/content-moderation" element={<ContentModeration />} />


          {/* admin */}
          <Route path="/admin/student-list" element={<Suspense fallback={<div>Loading...</div>}><AdminStudentList /></Suspense>} />
          <Route path="/admin/faculty-list" element={<Suspense fallback={<div>Loading...</div>}><AdminFacultyList /></Suspense>} />
          <Route path="/admin/alumni-list" element={<Suspense fallback={<div>Loading...</div>}><AdminAlumniList /></Suspense>} />

          {/* student */}
          <Route path="/student-login" element={<StudentLogin />} />
          <Route path="/student-dashboard" element={<StudentDashboard />} />
          <Route path="/student/overview" element={<StudentOverview />} />
          <Route path="/student/my-mentors" element={<StudentMyMentors />} />
          <Route path="/student/internships" element={<StudentInternships />} />
          <Route path="/student/personal-profile" element={<StudentProfile />} />
          <Route path="/student/events" element={<StudentEvents />} />
          <Route path="/student/forum" element={<StudentForum />} />
          <Route path="/student/find-alumni" element={<StudentFindAlumni />} />


          {/* faculty */}
          <Route path="/faculty/add-students" element={<AddStudents />} />
          <Route path="/faculty/event-oversight" element={<EventOversight />} />
          <Route path="/faculty/add-alumni" element={<AddAlumni />} />
          <Route path="/faculty/internships" element={<FacultyInternship />} />
          <Route path="/faculty/forum" element={<FacultyForum />} />

          {/* alumni */}
          <Route path="/alumni/overview" element={<AlumniOverview />} />
          <Route path="/alumni/profile" element={<AlumniProfile />} />
          <Route path="/alumni/opportunities" element={<Opportunities />} />
          <Route path="/alumni/post-opportunity" element={<PostOpportunity />} />
          <Route path="/alumni/my-events" element={<AlumniEvents />} />
          <Route path="/alumni/mentorship-data" element={<AlumniMentorship />} />



          {/* TODO: Add other dashboard routes when components are created */}
          {/* <Route path="/faculty-dashboard" element={<FacultyDashboard />} /> */}
          {/* <Route path="/admin-dashboard" element={<AdminDashboard />} /> */}
        </Routes>
      </Router>
    </ToastProvider>
  );
}

export default App;