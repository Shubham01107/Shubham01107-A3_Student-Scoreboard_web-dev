import { useState } from "react";
import Header from "./Header";
import StudentTable from "./StudentTable";
import AddStudentForm from "./AddStudentForm";

function App() {
  const [students, setStudents] = useState([
    { name: "Rahul", score: 50 },
    { name: "Amit", score: 30 }
  ]);

  const addStudent = (name, score) => {
    setStudents([...students, { name, score }]);
  };

  const updateScore = (index, newScore) => {
    const updated = [...students];
    updated[index].score = Number(newScore);
    setStudents(updated);
  };

  // ✅ TOTAL COUNT
  const totalStudents = students.length;

  // ✅ PASS COUNT
  const passCount = students.filter(s => s.score >= 40).length;

  // ✅ AVERAGE
  const average =
    totalStudents > 0
      ? (students.reduce((sum, s) => sum + s.score, 0) / totalStudents).toFixed(2)
      : 0;

  return (
    <div className="container">
      <Header />

      {/* 🔥 Stats Section */}
      <div className="stats">
        <div className="card">
          <h3>Total Students</h3>
          <p>{totalStudents}</p>
        </div>

        <div className="card">
          <h3>Pass Count</h3>
          <p>{passCount}</p>
        </div>

        <div className="card">
          <h3>Average Score</h3>
          <p>{average}</p>
        </div>
      </div>

      <AddStudentForm addStudent={addStudent} />
      <StudentTable students={students} updateScore={updateScore} />
    </div>
  );
}

export default App;