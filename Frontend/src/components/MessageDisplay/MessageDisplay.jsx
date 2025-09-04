import React from 'react';
import { CheckCircle, AlertCircle, X } from 'lucide-react';
import styles from './MessageDisplay.module.css';

const MessageDisplay = ({ message, onClose }) => {
  if (!message.text) return null;

  const isSuccess = message.type === 'success';

  return (
    <div className={`${styles.message} ${isSuccess ? styles.success : styles.error}`}>
      <div className={styles.content}>
        <div className={styles.iconText}>
          {isSuccess ? (
            <CheckCircle className={styles.icon} />
          ) : (
            <AlertCircle className={styles.icon} />
          )}
          <span className={styles.text}>{message.text}</span>
        </div>
        {onClose && (
          <button onClick={onClose} className={styles.closeButton}>
            <X className={styles.closeIcon} />
          </button>
        )}
      </div>
    </div>
  );
};

export default MessageDisplay;