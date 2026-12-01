import React from 'react';
import { NavigationBar } from './NavigationBar';
import styles from './dashboard.module.css';

export const Header = () => {
  
  return (
    <div className={styles.header}>
      <h1>Header</h1>

      <NavigationBar/>
    </div>
  )
}