import React,{ useState } from 'react';
import{ X, Save, User } from 'lucide-react';
import styles from './EditStudentModal.module.css';

const EditStudentModal =({ student, onClose, onSave }) =>{
  const [formData, setFormData] = useState({
    student_name: student.student_name,
    total_marks: student.total_marks,
    marks_obtained: student.marks_obtained,
  });

  const [errors, setErrors] = useState({});

  const validateForm =() =>{
    const newErrors ={};

    if(!formData.student_name.trim()){
      newErrors.student_name = 'Student name is required';
    }

    if(!formData.total_marks || formData.total_marks <= 0){
      newErrors.total_marks = 'Total marks must be greater than 0';
    }

    if(formData.marks_obtained < 0){
      newErrors.marks_obtained = 'Marks obtained cannot be negative';
    }

    if(formData.marks_obtained > formData.total_marks){
      newErrors.marks_obtained = 'Marks obtained cannot exceed total marks';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit =(e) =>{
    e.preventDefault();
    if(validateForm()){
      onSave(student._id, formData);
    }
  };

  const handleInputChange =(field, value) =>{
    setFormData(prev =>({ ...prev, [field]: value }));
    if(errors[field]){
      setErrors(prev =>({ ...prev, [field]: '' }));
    }
  };

  return(
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.modalHeader}>
          <div className={styles.headerContent}>
            <div className={styles.iconWrapper}>
              <User className={styles.icon} />
            </div>
            <h3 className={styles.title}>Edit Student</h3>
          </div>
          <button onClick={onClose} className={styles.closeButton}>
            <X className={styles.closeIcon} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formFields}>
            <div className={styles.field}>
              <label className={styles.label}>Student ID</label>
              <input
                type="text"
                value={student.student_id}
                disabled
                className={`${styles.input} ${styles.disabled}`}
              />
            </div>

            <div className={styles.field}>
              <label className={styles.label}>
                Student Name *
              </label>
              <input
                type="text"
                value={formData.student_name}
                onChange={(e) => handleInputChange('student_name', e.target.value)}
                className={`${styles.input} ${errors.student_name ? styles.error : ''}`}
                placeholder="Enter student name"
              />
            {errors.student_name &&(
                <span className={styles.errorText}>{errors.student_name}</span>
              )}
            </div>

            <div className={styles.field}>
              <label className={styles.label}>
                Total Marks *
              </label>
              <input
                type="number"
                value={formData.total_marks}
                onChange={(e) => handleInputChange('total_marks', parseInt(e.target.value) || 0)}
                className={`${styles.input} ${errors.total_marks ? styles.error : ''}`}
                min="1"
                placeholder="Enter total marks"
              />
            {errors.total_marks &&(
                <span className={styles.errorText}>{errors.total_marks}</span>
              )}
            </div>

            <div className={styles.field}>
              <label className={styles.label}>
                Marks Obtained *
              </label>
              <input
                type="number"
                value={formData.marks_obtained}
                onChange={(e) => handleInputChange('marks_obtained', parseInt(e.target.value) || 0)}
                className={`${styles.input} ${errors.marks_obtained ? styles.error : ''}`}
                min="0"
                max={formData.total_marks}
                placeholder="Enter marks obtained"
              />
            {errors.marks_obtained &&(
                <span className={styles.errorText}>{errors.marks_obtained}</span>
              )}
            </div>

          {formData.total_marks > 0 &&(
              <div className={styles.percentageDisplay}>
                <span className={styles.percentageLabel}>Percentage:</span>
                <span className={styles.percentageValue}>
                {Math.round((formData.marks_obtained / formData.total_marks) * 100)}%
                </span>
              </div>
            )}
          </div>

          <div className={styles.modalFooter}>
            <button
              type="button"
              onClick={onClose}
              className={styles.cancelButton}
            >
              Cancel
            </button>
            <button
              type="submit"
              className={styles.saveButton}
            >
              <Save className={styles.saveIcon} />
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditStudentModal;