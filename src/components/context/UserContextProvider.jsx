import React, { useState } from 'react';
import { UserContext } from './UserContext';

export const UserContextProvider = ({ children }) => {
  const [user, setUser] = useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
    role: 'admin',
    theme: 'light',
  });

  const contextValue = {
    user,
    setUser,
  };
  return <UserContext value={contextValue}>{children}</UserContext>;
};