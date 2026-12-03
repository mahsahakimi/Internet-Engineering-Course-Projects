import { createContext, useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { getValidStoredUser } from './utils/auth';

export const UserContext = createContext();

const PUBLIC_AUTH_ENDPOINTS = ['/api/auth/login', '/api/auth/google-code', '/api/users/add'];

export function UserProvider({ children }) {
  const [user, setUser] = useState(() => getValidStoredUser());
  const navigate = useNavigate();

  const handleUnauthorized = useCallback(() => {
    localStorage.removeItem('activeUser');
    setUser(null);
    navigate('/signin', { replace: true });
  }, [navigate]);

  useEffect(() => {
    const validUser = getValidStoredUser();
    if (!validUser) {
      setUser(null);
    }
  }, []);

  useEffect(() => {
    const originalFetch = window.fetch.bind(window);

    window.fetch = async (input, init) => {
      const response = await originalFetch(input, init);
      const url = typeof input === 'string' ? input : input?.url || '';
      const isPublicAuth = PUBLIC_AUTH_ENDPOINTS.some((endpoint) => url.includes(endpoint));

      if (response.status === 401 && !isPublicAuth) {
        handleUnauthorized();
        return new Promise(() => {});
      }

      return response;
    };

    return () => {
      window.fetch = originalFetch;
    };
  }, [handleUnauthorized]);

  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
}
