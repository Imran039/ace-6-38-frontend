/**
 * AuthContext - Authentication context for managing user sessions
 */

import { createContext, useContext, useState, useCallback, useEffect } from "react";
import PropTypes from "prop-types";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load user from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem("currentUser");
    if (storedUser) {
      try {
        setCurrentUser(JSON.parse(storedUser));
      } catch (e) {
        localStorage.removeItem("currentUser");
      }
    }
    setLoading(false);
  }, []);

  const login = useCallback((email, password) => {
    // Mock login - Check registered businesses first
    const registeredBusinesses = JSON.parse(localStorage.getItem("registeredBusinesses") || "[]");
    const business = registeredBusinesses.find((b) => b.email === email && b.password === password);

    if (business) {
      const user = {
        id: business.businessID.toString(),
        email: business.email,
        name: business.displayName,
        role: "business",
        businessUUID: business.businessUUID,
      };
      setCurrentUser(user);
      localStorage.setItem("currentUser", JSON.stringify(user));
      return { success: true, user };
    }

    // Fallback to default demo account
    if (email === "business@example.com" && password === "business123") {
      const user = {
        id: "1",
        email: "business@example.com",
        name: "Business User",
        role: "business",
      };
      setCurrentUser(user);
      localStorage.setItem("currentUser", JSON.stringify(user));
      return { success: true, user };
    }

    return {
      success: false,
      error: "Invalid email or password",
    };
  }, []);

  const register = useCallback(({ displayName, email, password, description, businessImage }) => {
    // Mock registration - In real app, this would call an API
    // Check if email already exists
    const existingUsers = JSON.parse(localStorage.getItem("registeredBusinesses") || "[]");
    const emailExists = existingUsers.some((user) => user.email === email);

    if (emailExists) {
      return {
        success: false,
        error: "Email already registered. Please use a different email or sign in.",
      };
    }

    // Generate UUID (mock - in real app, backend would do this)
    const generateUUID = () => {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
        const r = (Math.random() * 16) | 0;
        const v = c === "x" ? r : (r & 0x3) | 0x8;
        return v.toString(16);
      });
    };

    // Create new business user
    const newBusiness = {
      businessID: Date.now(),
      businessUUID: generateUUID(),
      displayName,
      email,
      description: description || null,
      businessImage: businessImage || null,
      active: true,
      createdTimestamp: new Date().toISOString(),
      modifiedTimestamp: new Date().toISOString(),
      password, // In real app, this would be hashed
    };

    // Store in localStorage (mock - in real app, this would be sent to backend)
    existingUsers.push(newBusiness);
    localStorage.setItem("registeredBusinesses", JSON.stringify(existingUsers));

    // Auto-login after registration
    const user = {
      id: newBusiness.businessID.toString(),
      email: newBusiness.email,
      name: newBusiness.displayName,
      role: "business",
      businessUUID: newBusiness.businessUUID,
    };

    setCurrentUser(user);
    localStorage.setItem("currentUser", JSON.stringify(user));

    return { success: true, user };
  }, []);

  const logout = useCallback(() => {
    setCurrentUser(null);
    localStorage.removeItem("currentUser");
  }, []);

  const value = {
    currentUser,
    loading,
    login,
    register,
    logout,
    isAuthenticated: !!currentUser,
    isBusiness: currentUser?.role === "business",
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

AuthProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
