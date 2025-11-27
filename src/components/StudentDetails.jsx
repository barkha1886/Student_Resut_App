import React from 'react';

const StudentDetails = ({ student, setCurrentView }) => {
  if (!student) {
    return (
      <section className="card-panel details-card">
        <p className="details-empty">
          No student selected. Please go back to the list.
        </p>
        <button
          className="btn btn-outline"
          onClick={() => setCurrentView('list')}
        >
          ← Back to List
        </button>
      </section>
    );
  }

  return (
    <section className="card-panel details-card">
      <div className="panel-header">
        <div>
          <h2 className="panel-title">📚 Student Details</h2>
          <p className="panel-subtitle">
            View the complete result information for this student.
          </p>
        </div>
      </div>

      <div className="details-grid">
        <div className="details-row">
          <span className="details-label">Name</span>
          <span className="details-value">{student.name}</span>
        </div>
        <div className="details-row">
          <span className="details-label">Section</span>
          <span className="details-value">{student.section}</span>
        </div>
        <div className="details-row">
          <span className="details-label">Marks</span>
          <span className="details-value">{student.marks}</span>
        </div>
        <div className="details-row">
          <span className="details-label">Grade</span>
          <span className="details-value badge-grade badge-large">
            {student.grade}
          </span>
        </div>
      </div>

      <div className="form-actions">
        <button
          className="btn btn-outline"
          onClick={() => setCurrentView('list')}
        >
          ← Back to List
        </button>
      </div>
    </section>
  );
};

export default StudentDetails;
