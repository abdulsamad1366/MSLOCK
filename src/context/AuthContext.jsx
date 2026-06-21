import React, { createContext, useState, useEffect } from 'react';

/**
 * @typedef {Object} User
 * @property {string} username - Logged-in username.
 * @property {string} role - The security role (e.g. 'admin' or 'customer').
 */

/**
 * @typedef {Object} AuthContextType
 * @property {User|null} user - Active authenticated user details or null.
 * @property {boolean} isAuthenticated - Whether a user is currently authenticated.
 * @property {function(string, string): Promise<boolean>} login - Method to authenticate a user.
 * @property {function(): void} logout - Method to terminate the user session.
 * @property {string|null} authError - Errors related to last login attempt.
 */

/**
 * React Context for Authentication.
 * @type {React.Context<AuthContextType | null>}
 */
export const AuthContext = createContext(null);

const AUTH_STORAGE_KEY = 'malik_hardware_auth';

/**
 * Provider component for Auth Context.
 * @param {Object} props
 * @param {React.ReactNode} props.children
 */
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem(AUTH_STORAGE_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch (e) {
      console.error("Failed to parse user from localStorage", e);
      return null;
    }
  });

  const [authError, setAuthError] = useState(null);

  // Sync state to local storage
  useEffect(() => {
    if (user) {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(AUTH_STORAGE_KEY);
    }
  }, [user]);

  /**
   * Authenticates a user with a mock credentials database.
   * Admin credentials: admin / admin1972
   * Customer credentials: customer / customer1972
   * @param {string} username - Input username.
   * @param {string} password - Input password.
   * @returns {Promise<boolean>} Resolves to true if authentication succeeded, false otherwise.
   */
  const login = async (username, password) => {
    setAuthError(null);
    
    // Simulate brief network delay
    return new Promise((resolve) => {
      setTimeout(() => {
        const normalizedUser = username.trim().toLowerCase();
        
        if (normalizedUser === 'admin' && password === 'admin1972') {
          setUser({ username: 'Admin', role: 'admin' });
          resolve(true);
        } else if (normalizedUser === 'customer' && password === 'customer1972') {
          setUser({ username: 'Malik Customer', role: 'customer' });
          resolve(true);
        } else {
          setAuthError("Invalid username or password. (Hint: use admin / admin1972)");
          resolve(false);
        }
      }, 500);
    });
  };

  /**
   * Logs out the current user and clears the session.
   */
  const logout = () => {
    setUser(null);
    setAuthError(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        logout,
        authError,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
