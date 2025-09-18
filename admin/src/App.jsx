import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import AdminNavbar from './Components/AdminNavbar';
import { useAuth } from './Context/AuthContext';

import AdminLoginPage from './Pages/AdminLoginPage';
import AdminDashboardPage from './Pages/AdminDashboardPage';
import ProductManagementPage from './Pages/ProductManagementPage';
import CategoryManagementPage from './Pages/CategoryManagementPage';
import UserManagementPage from './Pages/UserManagementPage';

const App = () => {
  const { isLoggedIn } = useAuth();

  return (
    <div>
      {isLoggedIn && <AdminNavbar />}
      <div className=" bg-dark">
        <Routes>
          {/* Public Route: Admin Login */}
          <Route
            path="/login"
            element={isLoggedIn ? <Navigate to="/dashboard" replace /> : <AdminLoginPage />}
          />

          {/* Protected Routes */}
          <Route
            path="/dashboard"
            element={isLoggedIn ? <AdminDashboardPage /> : <Navigate to="/login" replace />}
          />
          <Route
            path="/products"
            element={isLoggedIn ? <ProductManagementPage /> : <Navigate to="/login" replace />}
          />
          <Route
            path="/categories"
            element={isLoggedIn ? <CategoryManagementPage /> : <Navigate to="/login" replace />}
          />
          <Route
            path="/users"
            element={isLoggedIn ? <UserManagementPage /> : <Navigate to="/login" replace />}
          />
          
          {/* Default Route */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          
          {/* Fallback for unknown routes */}
          <Route path="*" element={<h1>404 - Page Not Found</h1>} />
        </Routes>
      </div>
    </div>
  );
};

export default App;