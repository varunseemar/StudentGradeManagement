import React from 'react';
import { Upload, Users, FileText } from 'lucide-react';
import styles from './TabNavigation.module.css';

const TabNavigation = ({ activeTab, setActiveTab, studentsCount }) => {
  const tabs = [
    {
      id: 'upload',
      label: 'Upload Data',
      icon: Upload,
    },
    {
      id: 'students',
      label: `Students (${studentsCount})`,
      icon: Users,
    },
    {
      id: 'history',
      label: 'Upload History',
      icon: FileText,
    },
  ];

  return (
    <nav className={styles.tabNavigation}>
      <div className={styles.tabList}>
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`${styles.tab} ${activeTab === tab.id ? styles.active : ''}`}
            >
              <Icon className={styles.tabIcon} />
              <span className={styles.tabLabel}>{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default TabNavigation;