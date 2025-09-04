import React from 'react';
import { Users, Edit3, Trash2 } from 'lucide-react';
import styles from './StudentsTab.module.css';

const StudentsTab = ({ students, onEditStudent, onDeleteStudent }) => {
  const getGradeColor = (percentage) => {
    if (percentage >= 90) return styles.gradeA;
    if (percentage >= 75) return styles.gradeB;
    if (percentage >= 50) return styles.gradeC;
    return styles.gradeF;
  };

  const getGradeLetter = (percentage) => {
    if (percentage >= 90) return 'A';
    if (percentage >= 75) return 'B';
    if (percentage >= 50) return 'C';
    return 'F';
  };

  return (
    <div className={styles.studentsTab}>
      <div className={styles.header}>
        <div>
          <h2 className={styles.title}>Student Records</h2>
          <p className={styles.count}>Total Students: {students.length}</p>
        </div>
      </div>

      {students.length > 0 ? (
        <div className={styles.tableContainer}>
          <table className={styles.table}>
            <thead className={styles.tableHead}>
              <tr>
                <th className={styles.th}>Student ID</th>
                <th className={styles.th}>Name</th>
                <th className={styles.th}>Total Marks</th>
                <th className={styles.th}>Marks Obtained</th>
                <th className={styles.th}>Percentage</th>
                <th className={styles.th}>Grade</th>
                <th className={styles.th}>Actions</th>
              </tr>
            </thead>
            <tbody className={styles.tableBody}>
              {students.map((student) => (
                <tr key={student._id} className={styles.tableRow}>
                  <td className={styles.td}>
                    <span className={styles.studentId}>{student.student_id}</span>
                  </td>
                  <td className={styles.td}>
                    <span className={styles.studentName}>{student.student_name}</span>
                  </td>
                  <td className={styles.td}>{student.total_marks}</td>
                  <td className={styles.td}>{student.marks_obtained}</td>
                  <td className={styles.td}>
                    <span className={`${styles.percentage} ${getGradeColor(student.percentage)}`}>
                      {student.percentage}%
                    </span>
                  </td>
                  <td className={styles.td}>
                    <span className={`${styles.grade} ${getGradeColor(student.percentage)}`}>
                      {getGradeLetter(student.percentage)}
                    </span>
                  </td>
                  <td className={styles.td}>
                    <div className={styles.actions}>
                      <button
                        onClick={() => onEditStudent(student)}
                        className={`${styles.actionButton} ${styles.editButton}`}
                        title="Edit Student"
                      >
                        <Edit3 className={styles.actionIcon} />
                      </button>
                      <button
                        onClick={() => onDeleteStudent(student._id)}
                        className={`${styles.actionButton} ${styles.deleteButton}`}
                        title="Delete Student"
                      >
                        <Trash2 className={styles.actionIcon} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className={styles.emptyState}>
          <Users className={styles.emptyIcon} />
          <h3 className={styles.emptyTitle}>No students found</h3>
          <p className={styles.emptyDescription}>Upload a file to get started.</p>
        </div>
      )}
    </div>
  );
};

export default StudentsTab;