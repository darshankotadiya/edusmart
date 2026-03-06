import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Pages Import
import Login from './pages/student/Login';
import Register from './pages/student/Register';
import StudentDashboard from './pages/student/StudentDashboard';
import CourseVideo from './pages/student/CourseVideo';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageCourses from './pages/admin/ManageCourses';
import AdminLogin from './pages/admin/Login'; // ❗ Khatri karo ke aa file 'pages/admin' ma che

import ProtectedRoute from './components/ProtectedRoute';

function App() {
    return (
        <Router>
            <Routes>
                {/* Default Route */}
                <Route path="/" element={<Navigate to="/login" replace />} />
                
                {/* Auth Routes */}
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                
                {/* ❗ ADMIN LOGIN ROUTE FIX */}
                <Route path="/admin-login" element={<AdminLogin />} />

                {/* Student Side */}
                <Route path="/student-dashboard" element={
                    <ProtectedRoute roleRequired="student"><StudentDashboard /></ProtectedRoute>
                } />
                <Route path="/course-video/:id" element={
                    <ProtectedRoute roleRequired="student"><CourseVideo /></ProtectedRoute>
                } />

                {/* Admin Side */}
                <Route path="/admin-dashboard" element={
                    <ProtectedRoute roleRequired="admin"><AdminDashboard /></ProtectedRoute>
                } />
                <Route path="/admin/manage-courses" element={
                    <ProtectedRoute roleRequired="admin"><ManageCourses /></ProtectedRoute>
                } />

                {/* Catch-all route */}
                <Route path="*" element={<div className="text-white text-center mt-20">404: Page Not Found</div>} />
            </Routes>
        </Router>
    );
}

export default App;