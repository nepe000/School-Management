function Assignment() {
  const assignments = [
    {
      id: 1,
      title: "Chapter 1 Exercise",
      subject: "Science",
      assignedDate: "2026-12-01",
      dueDate: "2026-12-08",
      status: "Submitted",
    },
    {
      id: 2,
      title: "Algebra Problems",
      subject: "Mathematics",
      assignedDate: "2026-12-02",
      dueDate: "2026-12-09",
      status: "Pending",
    },
    {
      id: 3,
      title: "Essay Writing",
      subject: "English",
      assignedDate: "2026-12-03",
      dueDate: "2026-12-10",
      status: "Submitted",
    },
    {
      id: 4,
      title: "History Project",
      subject: "Social Studies",
      assignedDate: "2026-12-04",
      dueDate: "2026-12-11",
      status: "Overdue",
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
              <th>ID</th>
              <th>Assignment Title</th>
              <th>Subject</th>
              <th>Assigned Date</th>
              <th>Due Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {assignments.map((assignment) => (
              <tr key={assignment.id}>
                <td>{assignment.id}</td>
                <td>{assignment.title}</td>
                <td>{assignment.subject}</td>
                <td>{assignment.assignedDate}</td>
                <td>{assignment.dueDate}</td>
                <td>
                  <span className={`status ${assignment.status.toLowerCase()}`}>
                    {assignment.status}
                  </span>
                </td>
                <td>
                  <button className="view-btn">View</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Assignment;
