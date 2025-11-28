// src/components/StudentForm.jsx
import { useState } from 'react';

function StudentForm({ onAdd, students }) {
  const [name, setName] = useState('');
  const [grade, setGrade] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(e) {
    e.preventDefault();

    const trimmedName = name.trim();
    const numericGrade = Number(grade);

    if (!trimmedName) {
      setError('Name is required.');
      return;
    }

    if (Number.isNaN(numericGrade)) {
      setError('Grade must be a number.');
      return;
    }

    if (numericGrade < 0 || numericGrade > 100) {
      setError('Grade must be between 0 and 100.');
      return;
    }

    const exists = students.some(
      (s) => s.name.toLowerCase() === trimmedName.toLowerCase()
    );
    if (exists) {
      setError('A student with this name already exists.');
      return;
    }

    onAdd({
      id: Date.now(),
      name: trimmedName,
      grade: numericGrade,
    });

    setName('');
    setGrade('');
    setError('');
  }

  return (
    <form className="student-form" onSubmit={handleSubmit}>
      <input
        className="input"
        type="text"
        placeholder="Student name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        className="input input-grade"
        type="number"
        placeholder="Grade"
        value={grade}
        onChange={(e) => setGrade(e.target.value)}
      />

      <button className="btn" type="submit">
        Add
      </button>

      {error && <span className="form-error">{error}</span>}
    </form>
  );
}

export default StudentForm;
