import React from 'react';
import { Upload, FileSpreadsheet } from 'lucide-react';
import styles from './UploadTab.module.css';

const UploadTab = ({ onFileUpload, loading }) => {
  return (
    <div className={styles.uploadTab}>
      <div className={styles.header}>
        <h2 className={styles.title}>Upload Student Data</h2>
        <p className={styles.description}>
          Select an Excel (.xlsx) or CSV file containing student information
        </p>
      </div>

      <div className={styles.uploadArea}>
        <div className={styles.uploadZone}>
          <div className={styles.iconContainer}>
            <FileSpreadsheet className={styles.fileIcon} />
            <Upload className={styles.uploadIcon} />
          </div>
          
          <div className={styles.uploadContent}>
            <label htmlFor="file-upload" className={styles.uploadLabel}>
              <span className={styles.labelText}>
                {loading ? 'Processing file...' : 'Choose file to upload'}
              </span>
              <input
                id="file-upload"
                type="file"
                accept=".xlsx,.csv"
                onChange={onFileUpload}
                disabled={loading}
                className={styles.fileInput}
              />
            </label>
            
            {loading && (
              <div className={styles.loadingIndicator}>
                <div className={styles.spinner}></div>
              </div>
            )}
          </div>
          
          <div className={styles.requirements}>
            <h4 className={styles.requirementsTitle}>File Requirements:</h4>
            <ul className={styles.requirementsList}>
              <li>Excel (.xlsx) or CSV format</li>
              <li>Columns: Student_ID, Student_Name, Total_Marks, Marks_Obtained</li>
              <li>Maximum file size: 10MB</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UploadTab;