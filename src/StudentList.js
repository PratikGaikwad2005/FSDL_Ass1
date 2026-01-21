import React from "react";

function StudentList({ students }) {
  return (
    <div>
      <h3>Student List</h3>
      <ul>
        {students.map((student, index) => (
          <li key={index}>
            {student.roll} - {student.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default StudentList;
