import React, { createContext, useState, useContext } from "react";

// Create a context for user
const UserContext = createContext();

// Create a provider component for the context
export const UserProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);

  // Function to set the user when they log in
  const login = (user) => {
    setCurrentUser(user);
  };

  // Function to log out the user
  const logout = () => {
    setCurrentUser(null);
  };

  return (
    <UserContext.Provider value={{ currentUser, setCurrentUser, login, logout }}>
      {children}
    </UserContext.Provider>
  );
};

// Custom hook to access user context in other components
export const useUser = () => useContext(UserContext);
