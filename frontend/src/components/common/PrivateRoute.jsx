import React from 'react';
import { Navigate } from 'react-router-dom';

const PrivateRoute = ({ children }) => {
    const token = localStorage.getItem('access_token');
    if (!token) {
        // if User is not logged in, redirect to the login page
        return <Navigate to="/login" />;
    }

    return children;
};
export default PrivateRoute;