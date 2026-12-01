import { useState } from 'react';
import {Header} from './header';
import styles from './dashboard.module.css';
import { UserContextProvider } from './UserContextProvider';

function Dashboard() {
  return (
    <div className={styles.dashboard}>
      <UserContextProvider>
        <h1>Dashboard</h1>
        <Header/>
      </UserContextProvider>
    </div>
  )
}

export default Dashboard;