// src/App.jsx
import { useState, useMemo } from 'react';
import './styles/lab-styles.css';

import StudentForm from './components/StudentForm.jsx';
import StudentControls from './components/StudentControls.jsx';
import StudentList from './components/StudentList.jsx';

const initialStudents = [
  { id: 1, name: 'Ali', grade: 85 },
  { id: 2, name: 'Siti', grade: 72 },
  { id: 3, name: 'Rahim', grade: 55 },
];

function App() {
  const [students, setStudents] = useState(initialStudents);
  const [filter, setFilter] = useState('all'); 
  const [search, setSearch] = useState('');
  const [sortOrder, setSortOrder] = useState('desc'); 

  function addStudent(newStudent) {
    setStudents((prev) => [...prev, newStudent]);
  }

  function deleteStudent(id) {
    setStudents((prev) => prev.filter((s) => s.id !== id));
  }

  function toggleSortOrder() {
    setSortOrder((prev) => (prev === 'desc' ? 'asc' : 'desc'));
  }

  const visibleStudents = useMemo(() => {
    let list = [...students];

    list = list.filter((s) => {
      if (filter === 'pass') return s.grade >= 60;
      if (filter === 'fail') return s.grade < 60;
      return true; 
    });

    const trimmedSearch = search.trim().toLowerCase();
    if (trimmedSearch) {
      list = list.filter((s) =>
        s.name.toLowerCase().includes(trimmedSearch)
      );
    }

    list.sort((a, b) => {
      if (sortOrder === 'desc') {
        return b.grade - a.grade; 
      }
      return a.grade - b.grade; 
    });

    return list;
  }, [students, filter, search, sortOrder]);

  const trimmedSearch = search.trim();
  const hasStudents = students.length > 0;
  const showSearchNoData =
    hasStudents &&
    visibleStudents.length === 0 &&
    trimmedSearch !== '';

  return (
    <div className="app">
      <h1 className="header">Student Dashboard</h1>

      <StudentForm onAdd={addStudent} students={students} />

      <StudentControls
        filter={filter}
        onFilterChange={setFilter}
        search={search}
        onSearchChange={setSearch}
        sortOrder={sortOrder}
        onToggleSort={toggleSortOrder}
      />

      {showSearchNoData ? (
        <p className="no-data">
          No students match “<em>{trimmedSearch}</em>”
        </p>
      ) : (
        <StudentList
          students={visibleStudents}
          onDelete={deleteStudent}
        />
      )}
    </div>
  );
}

export default App;
