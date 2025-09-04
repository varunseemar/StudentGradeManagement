import React from 'react';
import { FileText, Calendar, Users } from 'lucide-react';
import styles from './HistoryTab.module.css';

const HistoryTab = ({ uploadHistory }) => {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className={styles.historyTab}>
      <div className={styles.header}>
        <h2 className={styles.title}>Upload History</h2>
        <p className={styles.description}>Track your previous file uploads</p>
      </div>

      {uploadHistory.length > 0 ? (
        <div className={styles.historyList}>
          {uploadHistory.map((upload, index) => (
            <div key={index} className={styles.historyItem}>
              <div className={styles.itemIcon}>
                <FileText className={styles.fileIcon} />
              </div>
              
              <div className={styles.itemContent}>
                <div className={styles.itemHeader}>
                  <h4 className={styles.filename}>{upload.filename}</h4>
                  <div className={styles.studentCount}>
                    <Users className={styles.countIcon} />
                    <span>{upload.students_count} students</span>
                  </div>
                </div>
                
                <div className={styles.itemFooter}>
                  <div className={styles.uploadDate}>
                    <Calendar className={styles.dateIcon} />
                    <span>{formatDate(upload.upload_date)}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className={styles.emptyState}>
          <FileText className={styles.emptyIcon} />
          <h3 className={styles.emptyTitle}>No upload history</h3>
          <p className={styles.emptyDescription}>
            Upload your first file to see the history here.
          </p>
        </div>
      )}
    </div>
  );
};

export default HistoryTab;