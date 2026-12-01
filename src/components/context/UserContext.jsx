import { createContext } from 'react';

export const UserContext = createContext({
  user: {
    name: 'Guest',
    email: 'guest@example.com',
    role: 'visitor',
    theme: 'light',
  },
  setUser: () => {},
});