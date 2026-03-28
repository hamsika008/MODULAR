function TableDemo() {
  const data = [
    { id: 1, name: "John", marks: 85 },
    { id: 2, name: "Emma", marks: 92 },
    { id: 3, name: "Alex", marks: 76 },
    { id: 4, name: "Sophia", marks: 89 }
  ];

  return (
    <div className="card">
      <h2 className="card-title">Student Performance</h2>

      <table className="modern-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Marks</th>
          </tr>
        </thead>
        <tbody>
          {data.map(student => (
            <tr key={student.id}>
              <td>{student.id}</td>
              <td>{student.name}</td>
              <td>
                <span className="badge">{student.marks}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TableDemo;