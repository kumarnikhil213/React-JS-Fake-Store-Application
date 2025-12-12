import React, { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return JSON.parse(localStorage.getItem("isLoggedIn")) || false;
  });
  const [currentUser, setCurrentUser] = useState(() => {
    return JSON.parse(localStorage.getItem("currentUser")) || null;
  });

  // Ensure users object exists in localStorage
  useEffect(() => {
    if (!localStorage.getItem("users")) {
      localStorage.setItem("users", JSON.stringify({}));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("isLoggedIn", JSON.stringify(isLoggedIn));
    localStorage.setItem("currentUser", JSON.stringify(currentUser));
  }, [isLoggedIn, currentUser]);

  const login = (email, password) => {
    if (!email || !password) {
      return { ok: false, message: "Email and password required" };
    }

    // Get users object from localStorage
    const storedUsers = JSON.parse(localStorage.getItem("users"));

    if (storedUsers[email]) {
      // Existing user: password must match
      if (storedUsers[email] === password) {
        setIsLoggedIn(true);
        setCurrentUser(email);
        return { ok: true, message: "Login successful" };
      } else {
        return { ok: false, message: "Incorrect password" };
      }
    } else {
      // New user: register and login
      const newUsers = { ...storedUsers, [email]: password };
      localStorage.setItem("users", JSON.stringify(newUsers));
      setIsLoggedIn(true);
      setCurrentUser(email);
      return { ok: true, message: "User registered and logged in" };
    }
  };

  const logout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, currentUser, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
