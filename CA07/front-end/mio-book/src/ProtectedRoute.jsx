import React, { useContext, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { UserContext } from './UserContex';
import { isTokenExpired, getValidStoredUser } from './utils/auth';

function ProtectedRoute({ children }) {
    const { user, setUser } = useContext(UserContext);
    const localUser = !user ? getValidStoredUser() : null;
    const displayUser = user || localUser;
    const expired = !displayUser || isTokenExpired(displayUser?.userInfo?.token);

    useEffect(() => {
        if (expired && user) {
            localStorage.removeItem('activeUser');
            setUser(null);
        }
    }, [expired, user, setUser]);

    if (expired) {
        localStorage.removeItem('activeUser');
        return <Navigate to="/signin" replace />;
    }

    return children;
}

export default ProtectedRoute;
