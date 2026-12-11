import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { NavigationBar } from './NavigationBar';
import styles from './dashboard.module.css';

export const Header = () => {
  const count = useSelector((state) => state.counter.value);

  return (
    <div className={styles.header}>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px', flexWrap: 'wrap' }}>
        <h1 style={{ margin: 0 }}>Header</h1>
      </div>
      <div>
      <span style={{ fontSize: '16px', fontWeight: 'bold' }}>
          this counter value handled in "Redux More Counter" <span style={{ fontSize: '40px', fontWeight: 'bold' }}>{count}</span>
          {' '}<br />
          can be check <Link to="/counter">here</Link>
        </span>
      </div>
      <NavigationBar/>
    </div>
  )
}