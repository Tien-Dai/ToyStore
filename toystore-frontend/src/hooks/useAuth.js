import { useCallback } from 'react';

export const useAuth = () => {

  // LẤY TOKEN
  const getToken = useCallback(() => {

    return localStorage.getItem('token');

  }, []);


  // LẤY USER
  const getUser = useCallback(() => {

    const user = localStorage.getItem('user');

    return user ? JSON.parse(user) : null;

  }, []);


  // KIỂM TRA LOGIN
  const isAuthenticated = useCallback(() => {

    return !!localStorage.getItem('token');

  }, []);


  // LOGIN
  const login = useCallback((token, user) => {

    localStorage.setItem('token', token);

    localStorage.setItem(
      'user',
      JSON.stringify(user)
    );

  }, []);


  // LOGOUT
  const logout = useCallback(() => {

    localStorage.removeItem('token');

    localStorage.removeItem('user');

  }, []);


  return {

    getToken,

    getUser,

    isAuthenticated,

    login,

    logout,
  };
};