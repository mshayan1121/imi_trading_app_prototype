import { GraduationCap, TrendingUp, Flame, DollarSign, Trophy, Rocket, Star, Gem } from "lucide-react";

export default function ProgressPage() {
  return (
    <>
      <div className="page-title">My Progress</div>
      <div className="page-sub">
        Keep learning to unlock badges and climb the leaderboard
      </div>

      {/* Progress Rings */}
      <div className="prog-grid">
        <div className="prog-card">
          <div className="ring-wrap">
            <svg className="ring-svg" width="70" height="70" viewBox="0 0 70 70">
              <circle className="ring-bg" cx="35" cy="35" r="29" />
              <circle
                className="ring-fg"
                cx="35"
                cy="35"
                r="29"
                stroke="#378ADD"
                strokeDasharray="182"
                strokeDashoffset="45"
              />
            </svg>
            <div className="ring-label">75%</div>
          </div>
          <div className="prog-card-title">Overall Progress</div>
          <div className="prog-card-sub">6 of 8 topics started</div>
        </div>

        <div className="prog-card">
          <div className="ring-wrap">
            <svg className="ring-svg" width="70" height="70" viewBox="0 0 70 70">
              <circle className="ring-bg" cx="35" cy="35" r="29" />
              <circle
                className="ring-fg"
                cx="35"
                cy="35"
                r="29"
                stroke="var(--teal)"
                strokeDasharray="182"
                strokeDashoffset="36"
              />
            </svg>
            <div className="ring-label">84%</div>
          </div>
          <div className="prog-card-title">Quiz Average</div>
          <div className="prog-card-sub">Across 6 completed quizzes</div>
        </div>

        <div className="prog-card">
          <div className="ring-wrap">
            <svg className="ring-svg" width="70" height="70" viewBox="0 0 70 70">
              <circle className="ring-bg" cx="35" cy="35" r="29" />
              <circle
                className="ring-fg"
                cx="35"
                cy="35"
                r="29"
                stroke="var(--gold)"
                strokeDasharray="182"
                strokeDashoffset="91"
              />
            </svg>
            <div className="ring-label">50%</div>
          </div>
          <div className="prog-card-title">Trading Score</div>
          <div className="prog-card-sub">12 trades · +0.34% return</div>
        </div>
      </div>

      {/* Topic Mastery */}
      <div className="card" style={{ marginBottom: "20px" }}>
        <div className="card-title">Topic Mastery</div>
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {/* Stocks */}
          <div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: "12px",
                marginBottom: "4px",
              }}
            >
              <span style={{ color: "var(--text)" }}>Stocks</span>
              <span style={{ fontWeight: 600, color: "var(--teal)" }}>100%</span>
            </div>
            <div className="prog-bar-wrap" style={{ height: "6px" }}>
              <div
                className="prog-bar pb-blue"
                style={{ width: "100%", height: "100%" }}
              />
            </div>
          </div>

          {/* Saving & Budgeting */}
          <div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: "12px",
                marginBottom: "4px",
              }}
            >
              <span style={{ color: "var(--text)" }}>Saving &amp; Budgeting</span>
              <span style={{ fontWeight: 600, color: "var(--teal)" }}>100%</span>
            </div>
            <div className="prog-bar-wrap" style={{ height: "6px" }}>
              <div
                className="prog-bar pb-green"
                style={{ width: "100%", height: "100%" }}
              />
            </div>
          </div>

          {/* Options */}
          <div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: "12px",
                marginBottom: "4px",
              }}
            >
              <span style={{ color: "var(--text)" }}>Options</span>
              <span style={{ fontWeight: 600, color: "var(--gold)" }}>68%</span>
            </div>
            <div className="prog-bar-wrap" style={{ height: "6px" }}>
              <div
                className="prog-bar pb-amber"
                style={{ width: "68%", height: "100%" }}
              />
            </div>
          </div>

          {/* Futures */}
          <div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: "12px",
                marginBottom: "4px",
              }}
            >
              <span style={{ color: "var(--text)" }}>Futures</span>
              <span style={{ fontWeight: 600, color: "var(--text-muted)" }}>
                15%
              </span>
            </div>
            <div className="prog-bar-wrap" style={{ height: "6px" }}>
              <div
                className="prog-bar pb-purple"
                style={{ width: "15%", height: "100%" }}
              />
            </div>
          </div>

          {/* Risk Management (locked) */}
          <div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: "12px",
                marginBottom: "4px",
              }}
            >
              <span style={{ color: "var(--text)" }}>Risk Management</span>
              <span style={{ fontWeight: 600, color: "var(--text-muted)" }}>
                Locked
              </span>
            </div>
            <div className="prog-bar-wrap" style={{ height: "6px" }}>
              <div style={{ width: "0%", height: "100%", background: "#EEF2F7" }} />
            </div>
          </div>
        </div>
      </div>

      {/* Achievements */}
      <div className="card-title" style={{ marginBottom: "12px" }}>
        Badges &amp; Achievements
      </div>
      <div className="achievements-grid">
        <div className="ach-card">
          <div className="ach-icon"><GraduationCap size={24} /></div>
          <div className="ach-name">First Lesson</div>
          <div className="ach-desc">Completed your first module</div>
        </div>
        <div className="ach-card">
          <div className="ach-icon"><TrendingUp size={24} /></div>
          <div className="ach-name">First Trade</div>
          <div className="ach-desc">Placed your first paper trade</div>
        </div>
        <div className="ach-card">
          <div className="ach-icon"><Flame size={24} /></div>
          <div className="ach-name">5-Day Streak</div>
          <div className="ach-desc">Learned 5 days in a row</div>
        </div>
        <div className="ach-card">
          <div className="ach-icon"><DollarSign size={24} /></div>
          <div className="ach-name">Investor</div>
          <div className="ach-desc">Reached Level 5</div>
        </div>
        <div className="ach-card locked">
          <div className="ach-icon"><Trophy size={24} /></div>
          <div className="ach-name">Quiz Master</div>
          <div className="ach-desc">Score 90%+ on 5 quizzes</div>
        </div>
        <div className="ach-card locked">
          <div className="ach-icon"><Rocket size={24} /></div>
          <div className="ach-name">Top Trader</div>
          <div className="ach-desc">Rank #1 in class</div>
        </div>
        <div className="ach-card locked">
          <div className="ach-icon"><Star size={24} /></div>
          <div className="ach-name">All Lessons</div>
          <div className="ach-desc">Complete all 10 lessons</div>
        </div>
        <div className="ach-card locked">
          <div className="ach-icon"><Gem size={24} /></div>
          <div className="ach-name">Diamond</div>
          <div className="ach-desc">2500+ XP earned</div>
        </div>
      </div>
    </>
  );
}
