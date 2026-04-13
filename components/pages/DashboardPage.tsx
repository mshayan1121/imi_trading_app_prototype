import { TrendingUp, Settings2, Globe, PiggyBank, Flame } from "lucide-react";

export default function DashboardPage() {
  return (
    <>
      {/* Hero Banner */}
      <div className="hero-banner">
        <div>
          <div className="hero-greeting">WELCOME BACK</div>
          <div className="hero-name">Ahmed Al-Khalid</div>
          <div className="hero-desc">
            You&apos;re on a 5-day learning streak. Keep it up to unlock the
            Futures module!
          </div>
        </div>
        <div className="hero-right">
          <div className="xp-badge">
            <div className="xp-label">XP POINTS</div>
            <div className="xp-val">2,340</div>
          </div>
          <div style={{ color: "rgba(255,255,255,0.45)", fontSize: "12px", display: "flex", alignItems: "center", gap: 4 }}>
            <Flame size={12} /> 5-day streak
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">Lessons Done</div>
          <div className="stat-val">6</div>
          <div className="stat-sub stat-up">of 10 total</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Quiz Score</div>
          <div className="stat-val">84%</div>
          <div className="stat-sub stat-up">+6% this week</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Paper Trades</div>
          <div className="stat-val">12</div>
          <div className="stat-sub stat-up">$340 gain</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Rank in Class</div>
          <div className="stat-val">#3</div>
          <div className="stat-sub stat-down">was #2</div>
        </div>
      </div>

      {/* Two-column section */}
      <div className="two-col">
        {/* Continue Learning */}
        <div className="card">
          <div className="card-title">Continue Learning</div>

          <div className="lesson-item">
            <div className="lesson-icon li-blue"><TrendingUp size={18} /></div>
            <div className="lesson-info">
              <div className="lesson-name">How Stocks Work</div>
              <div className="lesson-meta">Stocks · Beginner</div>
              <div className="prog-bar-wrap">
                <div className="prog-bar pb-blue" style={{ width: "100%" }} />
              </div>
            </div>
            <div className="lesson-pct" style={{ color: "var(--teal)" }}>
              Done
            </div>
          </div>

          <div className="lesson-item">
            <div className="lesson-icon li-amber"><Settings2 size={18} /></div>
            <div className="lesson-info">
              <div className="lesson-name">Options Explained</div>
              <div className="lesson-meta">Options · Intermediate</div>
              <div className="prog-bar-wrap">
                <div className="prog-bar pb-amber" style={{ width: "68%" }} />
              </div>
            </div>
            <div className="lesson-pct">68%</div>
          </div>

          <div className="lesson-item">
            <div className="lesson-icon li-purple"><Globe size={18} /></div>
            <div className="lesson-info">
              <div className="lesson-name">Futures &amp; Commodities</div>
              <div className="lesson-meta">Futures · Advanced</div>
              <div className="prog-bar-wrap">
                <div className="prog-bar pb-purple" style={{ width: "15%" }} />
              </div>
            </div>
            <div className="lesson-pct">15%</div>
          </div>

          <div className="lesson-item">
            <div className="lesson-icon li-green"><PiggyBank size={18} /></div>
            <div className="lesson-info">
              <div className="lesson-name">Saving &amp; Compound Interest</div>
              <div className="lesson-meta">Basics · Beginner</div>
              <div className="prog-bar-wrap">
                <div className="prog-bar pb-green" style={{ width: "100%" }} />
              </div>
            </div>
            <div className="lesson-pct" style={{ color: "var(--teal)" }}>
              Done
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="card">
          <div className="card-title">Recent Activity</div>

          <div className="activity-item">
            <div className="act-dot ad-teal" />
            <div>
              <div className="act-text">
                Completed quiz: &quot;What is a stock?&quot; — 9/10 correct
              </div>
              <div className="act-time">2 hours ago</div>
            </div>
          </div>

          <div className="activity-item">
            <div className="act-dot ad-gold" />
            <div>
              <div className="act-text">
                Paper traded: Bought 5 shares of AAPL at $185
              </div>
              <div className="act-time">Yesterday</div>
            </div>
          </div>

          <div className="activity-item">
            <div className="act-dot ad-blue" />
            <div>
              <div className="act-text">
                Unlocked new theme: Space Finance
              </div>
              <div className="act-time">2 days ago</div>
            </div>
          </div>

          <div className="activity-item">
            <div className="act-dot ad-teal" />
            <div>
              <div className="act-text">
                Earned badge: &quot;First Trade&quot; — paper trading milestone
              </div>
              <div className="act-time">3 days ago</div>
            </div>
          </div>

          <div className="activity-item">
            <div className="act-dot ad-gold" />
            <div>
              <div className="act-text">
                Reached Level 5 — Investor tier unlocked
              </div>
              <div className="act-time">4 days ago</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
