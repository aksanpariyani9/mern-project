

import React from 'react';
import { Routes, Route, Navigate, Outlet } from 'react-router-dom';
import AppNavbar from './Components/AppNavbar';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useAuth } from './Context/AuthContext';

import HomePage from './Pages/HomePage';
import ProductsPage from './Pages/ProductsPage';
import CategoriesPage from './Pages/CategoriesPage';
import AboutUsPage from './Pages/AboutUsPage';
import ContactPage from './Pages/ContactPage';
import LoginPage from './Pages/LoginPage';
import RegisterPage from './Pages/RegisterPage';
import ProductDetailsPage from './Pages/ProductDetailsPage';
import CategoryProductsPage from './Pages/CategoryProductsPage';

const App = () => {
    const { isLoggedIn } = useAuth();

    return (
        <>
            <div className="bg-dark text-white min-vh-100">
                <Routes>
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/register" element={<RegisterPage />} />
                    
                    <Route
                        path="/"
                        element={
                            isLoggedIn ? (
                                <>
                                    <AppNavbar />
                                    <Outlet />
                                </>
                            ) : (
                                <Navigate to="/login" replace />
                            )
                        }
                    >
                        <Route index element={<HomePage />} />
                        <Route path="products" element={<ProductsPage />} />
                        <Route path="products/:id" element={<ProductDetailsPage />} />
                        <Route path="categories" element={<CategoriesPage />} />
                        <Route path="categories/:id" element={<CategoryProductsPage />} /> {/* Add this new route */}
                        <Route path="about" element={<AboutUsPage />} />
                        <Route path="contact" element={<ContactPage />} />
                    </Route>
                    
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </div>
        </>
    );
};

export default App;