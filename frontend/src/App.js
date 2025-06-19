import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Services from './pages/Services';
import About from './pages/About';
import CaseStudies from './pages/CaseStudies';
import Blog from './pages/Blog';
import Contact from './pages/Contact';

// Admin components
import AdminLogin from './admin/components/AdminLogin';
import AdminLayout from './admin/components/AdminLayout';
import ProtectedRoute from './admin/components/ProtectedRoute';
import Dashboard from './admin/pages/Dashboard';
import UserManagement from './admin/pages/UserManagement';
import PageManagement from './admin/pages/PageManagement';
import ContactManagement from './admin/pages/ContactManagement';
import Settings from './admin/pages/Settings';

import './App.css';

// Public Layout Component
const PublicLayout = ({ children }) => (
  <div className="flex flex-col min-h-screen">
    <Header />
    <main className="flex-grow">
      {children}
    </main>
    <Footer />
  </div>
);

function App() {
  return (
    <div className="App">
      <Router>
        <Routes>
          {/* Admin Routes - Must be exact and come first */}
          <Route exact path="/admin" element={<AdminLogin />} />
          <Route exact path="/admin/dashboard" element={
            <ProtectedRoute>
              <AdminLayout>
                <Dashboard />
              </AdminLayout>
            </ProtectedRoute>
          } />
          <Route exact path="/admin/users" element={
            <ProtectedRoute>
              <AdminLayout>
                <UserManagement />
              </AdminLayout>
            </ProtectedRoute>
          } />
          <Route exact path="/admin/pages" element={
            <ProtectedRoute>
              <AdminLayout>
                <PageManagement />
              </AdminLayout>
            </ProtectedRoute>
          } />
          <Route exact path="/admin/contact" element={
            <ProtectedRoute>
              <AdminLayout>
                <ContactManagement />
              </AdminLayout>
            </ProtectedRoute>
          } />
          <Route exact path="/admin/settings" element={
            <ProtectedRoute>
              <AdminLayout>
                <Settings />
              </AdminLayout>
            </ProtectedRoute>
          } />

          {/* Public Routes with Layout */}
          <Route exact path="/" element={
            <PublicLayout>
              <Home />
            </PublicLayout>
          } />
          <Route exact path="/services" element={
            <PublicLayout>
              <Services />
            </PublicLayout>
          } />
          <Route exact path="/about" element={
            <PublicLayout>
              <About />
            </PublicLayout>
          } />
          <Route exact path="/case-studies" element={
            <PublicLayout>
              <CaseStudies />
            </PublicLayout>
          } />
          <Route exact path="/blog" element={
            <PublicLayout>
              <Blog />
            </PublicLayout>
          } />
          <Route exact path="/contact" element={
            <PublicLayout>
              <Contact />
            </PublicLayout>
          } />

          {/* Catch-all route for undefined paths */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;