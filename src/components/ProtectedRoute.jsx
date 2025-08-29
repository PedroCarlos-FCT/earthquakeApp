import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';



const ProtectedRoute = ({
  children,
  requiredRole = null,
  requireAuth = true
}) => {
  const { user, userRole, loading, USER_ROLES } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (requireAuth && !user) {
    return navigate('/signin', { state: { from: location } });
  }

  if (requiredRole && userRole) {
    if (!Object.values(USER_ROLES).includes(requiredRole)) {
      console.error(`Invalid required role: ${requiredRole}`);
    }

    if (requiredRole === USER_ROLES.ADMIN && userRole !== USER_ROLES.ADMIN) {
      navigate('/');
    }
  }

  if (user && ['/signin', '/signup'].includes(location.pathname)) {
    navigate('/');
  }

  return children;
};

export default ProtectedRoute;
