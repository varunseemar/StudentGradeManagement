import React from 'react';
import { GraduationCap } from 'lucide-react';
import styles from './Header.module.css';

const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.titleSection}>
          <div className={styles.iconWrapper}>
            <GraduationCap className={styles.icon} />
          </div>
          <div>
            <h1 className={styles.title}>Student Grade Management System</h1>
            <p className={styles.subtitle}>Upload Excel or CSV files to manage student grades</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;