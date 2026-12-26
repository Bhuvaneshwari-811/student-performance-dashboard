
import { useEffect, useState } from "react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid,
  PieChart, Pie, Cell, LineChart, Line, ResponsiveContainer
} from "recharts";
import "./App.css";

const studentsData = [
  { id: 1, name: "Bhuvana", department: "CSE", semester: "1", marks: 85, status: "Pass" },
  { id: 2, name: "Anjali", department: "ECE", semester: "1", marks: 92, status: "Pass" },
  { id: 3, name: "Rahul", department: "IT", semester: "1", marks: 45, status: "Fail" },
  { id: 4, name: "Priya", department: "CSE", semester: "2", marks: 78, status: "Pass" },
  { id: 5, name: "Kiran", department: "ECE", semester: "2", marks: 65, status: "Pass" },
  { id: 6, name: "Arjun", department: "IT", semester: "2", marks: 88, status: "Pass" },
  { id: 7, name: "Divya", department: "CSE", semester: "3", marks: 55, status: "Pass" },
  { id: 8, name: "Manoj", department: "ECE", semester: "3", marks: 35, status: "Fail" }
];

function App() {
  const [students, setStudents] = useState([]);
  const [department, setDepartment] = useState("All");
  const [semester, setSemester] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        setStudents(studentsData);
        setLoading(false);
      } catch {
        setError("Unable to load student data.");
        setLoading(false);
      }
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const filtered = students.filter(s =>
    (department === "All" || s.department === department) &&
    (semester === "All" || s.semester === semester)
  );

  const average = filtered.length
    ? (filtered.reduce((sum, s) => sum + s.marks, 0) / filtered.length).toFixed(1)
    : 0;

  const barData = ["CSE", "ECE", "IT"].map(dep => {
    const list = filtered.filter(s => s.department === dep);
    return {
      department: dep,
      average: list.length
        ? Number((list.reduce((sum, s) => sum + s.marks, 0) / list.length).toFixed(1))
        : 0
    };
  });

  const pieData = [
    { name: "Pass", value: filtered.filter(s => s.status === "Pass").length },
    { name: "Fail", value: filtered.filter(s => s.status === "Fail").length }
  ];

  const lineData = ["1", "2", "3"].map(sem => {
    const list = filtered.filter(s => s.semester === sem);
    return {
      semester: "Sem " + sem,
      average: list.length
        ? Number((list.reduce((sum, s) => sum + s.marks, 0) / list.length).toFixed(1))
        : 0
    };
  });

  if (loading) return <h2 className="message">Loading student data...</h2>;
  if (error) return <h2 className="message">{error}</h2>;

  return (
    <div className="dashboard">
      <header>
        <h1>Student Performance Dashboard</h1>
        <p>University Academic Analytics</p>
      </header>

      <section className="filters">
        <label>
          Department:
          <select value={department} onChange={e => setDepartment(e.target.value)}>
            <option>All</option>
            <option>CSE</option>
            <option>ECE</option>
            <option>IT</option>
          </select>
        </label>

        <label>
          Semester:
          <select value={semester} onChange={e => setSemester(e.target.value)}>
            <option>All</option>
            <option value="1">Semester 1</option>
            <option value="2">Semester 2</option>
            <option value="3">Semester 3</option>
          </select>
        </label>
      </section>

      <section className="stats">
        <div className="stat-card">
          <h3>Total Students</h3>
          <h2>{filtered.length}</h2>
        </div>
        <div className="stat-card">
          <h3>Average Marks</h3>
          <h2>{average}</h2>
        </div>
        <div className="stat-card">
          <h3>Passed</h3>
          <h2>{pieData[0].value}</h2>
        </div>
        <div className="stat-card">
          <h3>Failed</h3>
          <h2>{pieData[1].value}</h2>
        </div>
      </section>

      <section className="charts">
        <div className="chart-card">
          <h2>Department-wise Average Marks</h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="department" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="average" fill="#6366f1"
                onClick={data => setDepartment(data.department)} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h2>Pass / Fail Distribution</h2>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={pieData} dataKey="value" nameKey="name"
                cx="50%" cy="50%" outerRadius={85} label
                onClick={data => setSelected({ type: "status", value: data.name })}>
                <Cell fill="#16a34a" />
                <Cell fill="#ef4444" />
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card wide">
          <h2>Semester-wise Performance Trends</h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={lineData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="semester" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="average"
                stroke="#8b5cf6" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="table-card">
        <h2>Student Records</h2>
        {filtered.length === 0 ? (
          <p>No student records found.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Department</th>
                <th>Semester</th>
                <th>Marks</th>
                <th>Status</th>
                <th>Details</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(student => (
                <tr key={student.id}>
                  <td>{student.name}</td>
                  <td>{student.department}</td>
                  <td>{student.semester}</td>
                  <td>{student.marks}</td>
                  <td>{student.status}</td>
                  <td>
                    <button onClick={() => setSelected({ type: "student", value: student })}>
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      {selected && (
        <div className="modal-overlay" onClick={() => setSelected(null)}>
          <div className="modal" role="dialog" aria-modal="true"
            aria-labelledby="modal-title"
            onClick={e => e.stopPropagation()}>
            <h2 id="modal-title">Student Details</h2>
            {selected.type === "student" ? (
              <>
                <p>Name: {selected.value.name}</p>
                <p>Department: {selected.value.department}</p>
                <p>Semester: {selected.value.semester}</p>
                <p>Marks: {selected.value.marks}</p>
                <p>Status: {selected.value.status}</p>
              </>
            ) : (
              <>
                <p>Status: {selected.value}</p>
                {filtered.filter(s => s.status === selected.value).map(s =>
                  <p key={s.id}>{s.name} - {s.department} - {s.marks} marks</p>
                )}
              </>
            )}
            <button onClick={() => setSelected(null)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;