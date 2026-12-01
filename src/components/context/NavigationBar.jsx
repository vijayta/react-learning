import { use } from 'react';
import styles from './dashboard.module.css';
import { UserContext } from './UserContext';

export const NavigationBar = ({ isLoading = true}) => {

  if (isLoading) {
    return <div>Loading...</div>;
  }

  const {user, setUser} = use(UserContext);
  const toggleTheme = () => {
    setUser({
      ...user, 
      theme: user.theme === 'light' ? 'dark' : 'light'});
  }

  return (
    <div className={styles.navigationBar}>
      <h1>Navigation Bar</h1>
      <p>User: {user.name}</p>
      <p>Email: {user.email}</p>
      <p>Role: {user.role}</p>
      <p>Theme: {user.theme}</p>
    
      <button onClick={toggleTheme}>
        Toggle Theme
      </button>
    </div>
  );
};