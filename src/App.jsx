import React, { useState } from 'react';
import StudentList from './components/Studentlist.jsx';
import StudentForm from './components/StudentForm.jsx';
import StudentDetails from './components/StudentDetails.jsx';
import { getAllStudents, deleteStudent } from './services/StudentService.js';
import './App.css';

function App() {
  const [students, setStudents] = useState([]);
  const [currentView, setCurrentView] = useState('list'); // list | add | edit | details
  const [selectedStudent, setSelectedStudent] = useState(null);

  const handleLoadStudents = async () => {
    try {
      const data = await getAllStudents();
      setStudents(data);
      setCurrentView('list');
      setSelectedStudent(null);
    } catch (error) {
      alert('Error loading students: ' + error.message);
    }
  };

  const handleEdit = (student) => {
    setSelectedStudent(student);
    setCurrentView('edit');
  };

  const handleViewDetails = (student) => {
    setSelectedStudent(student);
    setCurrentView('details');
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      try {
        await deleteStudent(id);
        setStudents((prev) => prev.filter((s) => s.id !== id));
        alert('Student deleted successfully!');
      } catch (error) {
        alert('Error deleting student: ' + error.message);
      }
    }
  };

  let content = null;

  if (currentView === 'list') {
    content = (
      <StudentList
        students={students}
        loadStudents={handleLoadStudents}
        setCurrentView={setCurrentView}
        handleEdit={handleEdit}
        handleViewDetails={handleViewDetails}
        handleDelete={handleDelete}
      />
    );
  } else if (currentView === 'add' || currentView === 'edit') {
    content = (
      <StudentForm
        currentStudent={currentView === 'edit' ? selectedStudent : null}
        setCurrentView={setCurrentView}
        loadStudents={handleLoadStudents}
      />
    );
  } else if (currentView === 'details') {
    content = (
      <StudentDetails
        student={selectedStudent}
        setCurrentView={setCurrentView}
      />
    );
  }

  return (
    <div className="app-root">
      <div className="app-shell">

        {/* Header */}
        <header className="app-header">
          <div className="app-header-main">
            <h1 className="app-title">📊 Student Result Management</h1>
            <p className="app-subtitle">
              Manage results, track performance and keep your class records tidy.
            </p>
          </div>

          <div className="app-header-meta">
            <span className="app-badge">v1.0</span>
            <span className="app-tag">JSON Server Backend</span>
          </div>
        </header>

        {/* Main Content */}
        {content}

      </div>
    </div>
  );
}

export default App;
