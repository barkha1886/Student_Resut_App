import React from 'react';

const StudentList = ({
  students = [],
  loadStudents,
  setCurrentView,
  handleEdit,
  handleViewDetails,
  handleDelete,
}) => {
  return (
    <section className="card-panel">
      <div className="panel-header">
        <div>
          <h2 className="panel-title">Student List</h2>
          <p className="panel-subtitle">
            View, edit or delete students from the result database.
          </p>
        </div>
        <div className="panel-actions">
          <button className="btn btn-outline" onClick={loadStudents}>
            🔄 Load Data
          </button>
          <button
            className="btn btn-primary"
            onClick={() => setCurrentView('add')}
          >
            ➕ Add New Student
          </button>
        </div>
      </div>

      {students.length === 0 ? (
        <div className="empty-state">
          <p>No students loaded yet.</p>
          <button className="btn btn-soft" onClick={loadStudents}>
            Load from Server
          </button>
        </div>
      ) : (
        <div className="table-wrapper">
          <table className="student-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Section</th>
                <th>Marks</th>
                <th>Grade</th>
                <th className="text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.id}>
                  <td>
                    <span className="student-name">{student.name}</span>
                  </td>
                  <td>{student.section}</td>
                  <td>{student.marks}</td>
                  <td>
                    <span className="badge-grade">{student.grade}</span>
                  </td>
                  <td className="text-center action-cell">
                    <button
                      className="btn btn-soft btn-sm"
                      onClick={() => handleViewDetails(student)}
                    >
                      View
                    </button>
                    <button
                      className="btn btn-warning btn-sm"
                      onClick={() => handleEdit(student)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(student.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};

export default StudentList;
