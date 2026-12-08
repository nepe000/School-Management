import {
  FaGraduationCap,
  FaChalkboardTeacher,
  FaUserTie,
} from "react-icons/fa";

import {
  Line,
  XAxis,
  YAxis,
  Tooltip,
  AreaChart,
  Area,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from "recharts";

const managementData = [
  { week: "Week1", earning: 55, absent: 45, present: 50 },
  { week: "Week2", earning: 50, absent: 60, present: 40 },
  { week: "Week3", earning: 75, absent: 55, present: 35 },
  { week: "Week4", earning: 60, absent: 70, present: 50 },
  { week: "Week5", earning: 48, absent: 65, present: 45 },
  { week: "Week6", earning: 65, absent: 55, present: 50 },
];

const data = [
  { name: "Female", value: 3500 },
  { name: "Others", value: 500 },
  { name: "Male", value: 6000 },
];

const COLORS = ["#2563eb", "#16a34a", "#d97706"];

const subjectData = [
  { subject: "Mathematics", percentage: 80, color: "#f59e65" },
  { subject: "English", percentage: 92, color: "#8172d5" },
  { subject: "Physics", percentage: 75, color: "#12b5c9" },
  { subject: "English 02", percentage: 60, color: "#475b9e" },
  { subject: "Islam", percentage: 85, color: "#d1d5db" },
];

const topStudents = [
  { id: 1, name: "Lucas Jones", score: 95 },
  { id: 2, name: "Emma Watson", score: 92 },
  { id: 3, name: "Oliver Smith", score: 90 },
  { id: 4, name: "Sophia Brown", score: 88 },
];

function Dashboard() {
  return (
    <div className="initial-div">
      <div className="dashboard">
        <div className="top-section">
          <div className="stat-card students-card">
            <div className="stat-info">
              <h2>125</h2>
              <p>Students</p>
            </div>

            <div className="stat-icon">
              <FaGraduationCap />
            </div>
          </div>

          <div className="stat-card teachers-card">
            <div className="stat-info">
              <h2>102</h2>
              <p>Teachers</p>
            </div>

            <div className="stat-icon">
              <FaChalkboardTeacher />
            </div>
          </div>

          <div className="stat-card private-teachers-card">
            <div className="stat-info">
              <h2>102</h2>
              <p>Private Teachers</p>
            </div>

            <div className="stat-icon">
              <FaUserTie />
            </div>
          </div>
        </div>

        <div className="chart-section">
          <div className="management-chart">
            <div className="chart-header">
              <h3>Management Value</h3>

              <div className="chart-filters">
                <span className="earning">Earning</span>
                <span className="absent">Absent</span>
                <span className="present">Present</span>
              </div>
            </div>

            <div className="line-chart-container">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={managementData}
                  margin={{ top: 15, right: 10, bottom: 0 }}
                >
                  <defs>
                    <linearGradient
                      id="orangeGradient"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="0%" stopColor="#f59e65" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="#f59e65" stopOpacity={0} />
                    </linearGradient>
                  </defs>

                  <XAxis
                    dataKey="week"
                    axisLine={true}
                    tick={{ fontSize: 11 }}
                  />

                  <YAxis axisLine={true} tick={{ fontSize: 11 }} />

                  <Tooltip />

                  <Area
                    type="monotone"
                    dataKey="present"
                    stroke="#f59e65"
                    strokeWidth={2.5}
                    fill="url(#orangeGradient)"
                    dot={{ fill: "#f59e65", r: 3 }}
                    activeDot={{ r: 5 }}
                  />

                  <Line
                    type="monotone"
                    dataKey="earning"
                    stroke="#b7a9e8"
                    strokeWidth={1.5}
                    strokeOpacity={0.5}
                    dot={false}
                  />

                  <Line
                    type="monotone"
                    dataKey="absent"
                    stroke="#75c9c8"
                    strokeWidth={1.5}
                    strokeOpacity={0.5}
                    dot={false}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="pie-chart">
            <div className="pie-chart-container">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="45%"
                    innerRadius={48}
                    outerRadius={75}
                    paddingAngle={2}
                    stroke="none"
                  >
                    {data.map((entry, index) => (
                      <Cell key={entry.name} fill={COLORS[index]} />
                    ))}
                  </Pie>

                  <Tooltip formatter={(value) => value.toLocaleString()} />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="pie-legend">
              <span>
                <i className="male-dot"></i>
                Male 60%
              </span>

              <span>
                <i className="female-dot"></i>
                Female 35%
              </span>

              <span>
                <i className="others-dot"></i>
                Others 5%
              </span>
            </div>
          </div>
        </div>

        <div className="bottom-section">
          <div className="subject-chart">
            <div className="bottom-header">
              <h3>Subject Task</h3>

              <div className="subject-legend">
                {subjectData.map((subject) => (
                  <span key={subject.subject}>
                    <i
                      style={{
                        backgroundColor: subject.color,
                      }}
                    ></i>
                    {subject.subject}
                  </span>
                ))}
              </div>
            </div>

            <div className="bar-chart-container">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={subjectData}
                  layout="vertical"
                  margin={{
                    top: 5,
                    right: 15,
                    bottom: 5,
                    left: 10,
                  }}
                >
                  <XAxis
                    type="number"
                    domain={[0, 100]}
                    tick={{ fontSize: 11 }}
                  />

                  <YAxis
                    type="category"
                    dataKey="subject"
                    width={95}
                    tick={{ fontSize: 11 }}
                  />

                  <Tooltip />

                  <Bar dataKey="percentage" radius={[0, 5, 5, 0]} barSize={18}>
                    {subjectData.map((subject) => (
                      <Cell key={subject.subject} fill={subject.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          =
          <div className="top-students">
            <div className="bottom-header">
              <h3>Top Students</h3>
            </div>

            <div className="student-list">
              {topStudents.map((student) => (
                <div className="student-item" key={student.id}>
                  <div className="student-avatar">{student.name.charAt(0)}</div>

                  <div className="student-info">
                    <h4>{student.name}</h4>
                    <p> Average score: {student.score}%</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
