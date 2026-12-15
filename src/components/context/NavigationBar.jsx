import { useContext, useEffect, useState } from 'react';
import styles from './dashboard.module.css';
import { UserContext } from './UserContext';

export const NavigationBar = ({ isLoading = true }) => {
  const [showLoading, setShowLoading] = useState(isLoading);
  const { user, setUser } = useContext(UserContext);

  useEffect(() => {
    if (!isLoading) {
      setShowLoading(false);
      return;
    }

    setShowLoading(true);
    const timer = setTimeout(() => {
      setShowLoading(false);
    }, 4000);

    return () => clearTimeout(timer);
  }, [isLoading]);

  if (showLoading) {
    return <div>Loading... <br /><small>(this loading..  will show for 4 seconds added it static with timer)</small></div>;
  }

  const toggleTheme = () => {
    setUser({
      ...user,
      theme: user.theme === 'light' ? 'dark' : 'light',
    });
  };

  return (
    <div className={styles.navigationBar}>
      <h1>Navigation Bar</h1>
      <p>User: {user.name}</p>
      <p>Email: {user.email}</p>
      <p>Role: {user.role}</p>
      <p>Theme: {user.theme}</p>

      <button onClick={toggleTheme} className={`${user.theme === 'light' ? styles.lightTheme : styles.darkTheme}`}>Toggle Theme</button>
    </div>
  );
};
