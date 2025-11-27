import React, { useState, useEffect } from 'react';
import { createStudent, updateStudent } from '../services/StudentService.js';

const StudentForm = ({ currentStudent, setCurrentView, loadStudents }) => {
  const emptyForm = { name: '', section: '', marks: '', grade: '' };
  const [formData, setFormData] = useState(emptyForm);

  const isEditMode = !!(currentStudent && currentStudent.id);

  useEffect(() => {
    if (isEditMode) {
      setFormData({
        name: currentStudent.name,
        section: currentStudent.section,
        marks: currentStudent.marks,
        grade: currentStudent.grade,
      });
    } else {
      setFormData(emptyForm);
    }
  }, [currentStudent, isEditMode]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      ...formData,
      marks: Number(formData.marks),
    };

    try {
      if (isEditMode) {
        await updateStudent(currentStudent.id, payload);
        alert('Student updated successfully!');
      } else {
        await createStudent(payload);
        alert('Student added successfully!');
      }

      await loadStudents();
      setCurrentView('list');
    } catch (error) {
      alert('Error saving student: ' + error.message);
    }
  };

  return (
    <section className="card-panel form-card">
      <div className="panel-header">
        <div>
          <h2 className="panel-title">
            {isEditMode ? '✏️ Edit Student' : '➕ Add New Student'}
          </h2>
          <p className="panel-subtitle">
            {isEditMode
              ? 'Update the details for this student.'
              : 'Fill in the fields below to add a new record.'}
          </p>
        </div>
      </div>

      <form className="form-grid" onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter full name"
          />
        </div>

        <div className="form-field">
          <label htmlFor="section">Section</label>
          <input
            id="section"
            name="section"
            type="text"
            required
            value={formData.section}
            onChange={handleChange}
            placeholder="e.g. CB"
          />
        </div>

        <div className="form-field">
          <label htmlFor="marks">Marks (out of 100)</label>
          <input
            id="marks"
            name="marks"
            type="number"
            min="0"
            max="100"
            required
            value={formData.marks}
            onChange={handleChange}
            placeholder="e.g. 87"
          />
        </div>

        <div className="form-field">
          <label htmlFor="grade">Grade</label>
          <input
            id="grade"
            name="grade"
            type="text"
            required
            value={formData.grade}
            onChange={handleChange}
            placeholder="e.g. A"
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {isEditMode ? 'Save Changes' : 'Add Student'}
          </button>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => setCurrentView('list')}
          >
            Cancel
          </button>
        </div>
      </form>
    </section>
  );
};

export default StudentForm;
