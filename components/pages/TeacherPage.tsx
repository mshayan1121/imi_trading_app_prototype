const students = [
  {
    initials: "AK",
    avatarBg: "#EBF4FF",
    avatarColor: "#185FA5",
    name: "Ahmed Al-Khalid",
    grade: "Grade 8",
    progress: 75,
    progressColor: "var(--teal)",
    quiz: "84%",
    trades: 12,
    status: "Active",
    statusClass: "s-active",
  },
  {
    initials: "SA",
    avatarBg: "#E1F5EE",
    avatarColor: "#0F6E56",
    name: "Sara Al-Ansari",
    grade: "Grade 8",
    progress: 90,
    progressColor: "var(--teal)",
    quiz: "92%",
    trades: 18,
    status: "Active",
    statusClass: "s-active",
  },
  {
    initials: "MH",
    avatarBg: "#FFF3E0",
    avatarColor: "#854F0B",
    name: "Mohammed Hassan",
    grade: "Grade 8",
    progress: 55,
    progressColor: "#378ADD",
    quiz: "71%",
    trades: 7,
    status: "On Track",
    statusClass: "s-ontrack",
  },
  {
    initials: "LA",
    avatarBg: "#FCEBEB",
    avatarColor: "#A32D2D",
    name: "Layla Al-Rashidi",
    grade: "Grade 8",
    progress: 22,
    progressColor: "#E24B4A",
    quiz: "58%",
    trades: 2,
    status: "At Risk",
    statusClass: "s-atrisk",
  },
  {
    initials: "KN",
    avatarBg: "#F0EEFF",
    avatarColor: "#3C3489",
    name: "Khalid Al-Nasser",
    grade: "Grade 8",
    progress: 81,
    progressColor: "var(--teal)",
    quiz: "88%",
    trades: 15,
    status: "Active",
    statusClass: "s-active",
  },
];

export default function TeacherPage() {
  return (
    <>
      <div className="page-title">Class Dashboard</div>
      <div className="page-sub">Grade 8B · 28 students · GEMS Dubai</div>

      {/* Teacher Stats */}
      <div className="teacher-stats">
        <div className="stat-card">
          <div className="stat-label">Active Students</div>
          <div className="stat-val">24</div>
          <div className="stat-sub stat-up">of 28 enrolled</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Avg. Completion</div>
          <div className="stat-val">62%</div>
          <div className="stat-sub stat-up">+8% this week</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Avg. Quiz Score</div>
          <div className="stat-val">79%</div>
          <div className="stat-sub">class average</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Total Trades</div>
          <div className="stat-val">183</div>
          <div className="stat-sub">paper trades placed</div>
        </div>
      </div>

      {/* Student Table */}
      <div className="student-table">
        <div className="st-header">
          <span>STUDENT</span>
          <span>PROGRESS</span>
          <span>QUIZ AVG</span>
          <span>TRADES</span>
          <span>STATUS</span>
        </div>

        {students.map((s) => (
          <div key={s.name} className="st-row">
            {/* Name */}
            <div className="st-name-wrap">
              <div
                className="st-avatar"
                style={{ background: s.avatarBg, color: s.avatarColor }}
              >
                {s.initials}
              </div>
              <div>
                <div className="st-name">{s.name}</div>
                <div className="st-grade">{s.grade}</div>
              </div>
            </div>

            {/* Progress */}
            <div>
              <div
                style={{
                  fontSize: "12px",
                  fontWeight: 600,
                  color: s.progressColor,
                  marginBottom: "3px",
                }}
              >
                {s.progress}%
              </div>
              <div className="st-prog-mini">
                <div
                  className="st-prog-fill"
                  style={{
                    width: `${s.progress}%`,
                    background: s.progressColor,
                  }}
                />
              </div>
            </div>

            {/* Quiz */}
            <div className="st-cell">{s.quiz}</div>

            {/* Trades */}
            <div className="st-cell">{s.trades}</div>

            {/* Status */}
            <div>
              <span className={`st-status ${s.statusClass}`}>{s.status}</span>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
