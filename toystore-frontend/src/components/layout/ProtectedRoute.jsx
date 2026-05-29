import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

const ProtectedRoute = ({ children }) => {

    const { isAuthenticated } = useAuth();

    // Nếu chưa đăng nhập
    if (!isAuthenticated()) {

        return <Navigate to="/login" replace />;
    }

    // Nếu đã đăng nhập
    return children;
};

export default ProtectedRoute;