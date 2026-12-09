function Students() {
  const students = [
    {
      RollNo: 1,
      name: "Aarav Sharma",
      class: "10",
      section: "A",
      age: 16,
      email: "aarav@gmail.com",
      status: "Active",
    },
    {
      RollNo: 2,
      name: "Sita Thapa",
      class: "9",
      section: "B",
      age: 15,
      email: "sita@gmail.com",
      status: "Active",
    },
    {
      RollNo: 3,
      name: "Rohan Adhikari",
      class: "11",
      section: "A",
      age: 17,
      email: "rohan@gmail.com",
      status: "Inactive",
    },
    {
      RollNo: 4,
      name: "Priya Karki",
      class: "10",
      section: "C",
      age: 16,
      email: "priya@gmail.com",
      status: "Active",
    },
  ];

  return (
    <div className="initial-div">
      <div className="assignment-header">
        <h2>Assignments</h2>
      </div>

      <div className="table">
        <table>
          <thead>
            <tr>
              <th>Roll No</th>
              <th>name</th>
              <th>class</th>
              <th>section</th>
              <th>age</th>
              <th>status</th>
              <th>email</th>
            </tr>
          </thead>

          <tbody>
            {students.map((student) => (
              <tr key={student.RollNo}>
                <td>{student.RollNo}</td>
                <td>{student.name}</td>
                <td>{student.class}</td>
                <td>{student.section}</td>
                <td>{student.age}</td>

                <td>
                  <span className={`status ${student.status.toLowerCase()}`}>
                    {student.status}
                  </span>
                </td>
                <td>{student.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Students;
