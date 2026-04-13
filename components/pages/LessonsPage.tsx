"use client";

import { useState } from "react";
import { TrendingUp, PiggyBank, Settings2, Wallet, Globe, Lock, Clock } from "lucide-react";

const LESSON_ICONS: Record<string, React.ReactNode> = {
  stocks: <TrendingUp size={22} />,
  saving: <PiggyBank size={22} />,
  options: <Settings2 size={22} />,
  budgeting: <Wallet size={22} />,
  futures: <Globe size={22} />,
  risk: <Lock size={22} />,
};

const FILTERS = ["All", "Beginner", "Intermediate", "Advanced", "Stocks", "Options", "Futures"];

type Lesson = {
  id: string;
  thumbClass: string;
  tag: string;
  tagClass: string;
  name: string;
  desc: string;
  duration: string;
  status: string;
  statusColor?: string;
  locked?: boolean;
  progress: number;
  filters: string[];
  content: {
    overview: string;
    keyPoints: string[];
    example: string;
  };
  chartType: "stock" | "interest" | "options" | "budget" | "commodity" | "risk";
};

const LESSONS: Lesson[] = [
  {
    id: "stocks",
    thumbClass: "lc-stocks",
    tag: "BEGINNER",
    tagClass: "tag-beginner",
    name: "How Stocks Work",
    desc: "Learn what a stock is, how companies list, and how prices move.",
    duration: "15 min",
    status: "Completed",
    progress: 100,
    filters: ["All", "Beginner", "Stocks"],
    content: {
      overview:
        "A stock represents a share of ownership in a company. When you buy stock, you become a part-owner of that business and share in its profits and growth.",
      keyPoints: [
        "Companies sell shares to raise money for growth",
        "Stock prices rise and fall based on supply and demand",
        "Shareholders earn money through dividends and price appreciation",
        "Stock exchanges like NYSE and NASDAQ facilitate trading",
      ],
      example:
        "If Apple (AAPL) earns more profit than expected, investors want to own more shares. Higher demand pushes the price up — that's how you profit!",
    },
    chartType: "stock",
  },
  {
    id: "saving",
    thumbClass: "lc-saving",
    tag: "BEGINNER",
    tagClass: "tag-beginner",
    name: "Saving & Interest",
    desc: "Understand simple vs compound interest and why starting early matters.",
    duration: "12 min",
    status: "Completed",
    progress: 100,
    filters: ["All", "Beginner"],
    content: {
      overview:
        "Saving money and earning interest is the foundation of financial health. Compound interest — earning interest on your interest — is one of the most powerful forces in finance.",
      keyPoints: [
        "Simple interest earns a fixed amount each period",
        "Compound interest grows exponentially over time",
        "Starting early dramatically increases your final balance",
        "Even small regular deposits become large sums over decades",
      ],
      example:
        "$1,000 at 7% annual interest for 30 years = $7,612 with compound interest vs $3,100 with simple interest. Time is your biggest asset!",
    },
    chartType: "interest",
  },
  {
    id: "options",
    thumbClass: "lc-options",
    tag: "INTERMEDIATE",
    tagClass: "tag-intermediate",
    name: "Options Explained",
    desc: "Calls, puts, strike prices — demystified with real-world analogies.",
    duration: "20 min",
    status: "68% done",
    statusColor: "var(--gold)",
    progress: 68,
    filters: ["All", "Intermediate", "Options"],
    content: {
      overview:
        "An option is a contract giving you the right (but not the obligation) to buy or sell a stock at a specific price before a certain date.",
      keyPoints: [
        "CALL option: right to BUY shares at the strike price",
        "PUT option: right to SELL shares at the strike price",
        "Premium: the price you pay for the option contract",
        "Expiry date: the deadline to exercise your option",
      ],
      example:
        "Analogy: You pay $5 to reserve the right to buy limited-edition sneakers for $100 for the next month. If demand surges and they're worth $150, you exercise your option and profit $45!",
    },
    chartType: "options",
  },
  {
    id: "budgeting",
    thumbClass: "lc-budgeting",
    tag: "BEGINNER",
    tagClass: "tag-beginner",
    name: "Budgeting Basics",
    desc: "Build your first budget and learn about needs vs wants.",
    duration: "10 min",
    status: "Completed",
    progress: 100,
    filters: ["All", "Beginner"],
    content: {
      overview:
        "A budget is a plan for how you spend your money. The 50/30/20 rule is a simple framework: 50% needs, 30% wants, 20% savings.",
      keyPoints: [
        "Needs: housing, food, transport, utilities",
        "Wants: entertainment, dining out, hobbies",
        "Savings: emergency fund, investments, future goals",
        "Track every expense to find hidden spending leaks",
      ],
      example:
        "If you earn $500/month: $250 on needs (school supplies, transport), $150 on wants (gaming, snacks), $100 into savings. In one year, that's $1,200 saved!",
    },
    chartType: "budget",
  },
  {
    id: "futures",
    thumbClass: "lc-futures",
    tag: "ADVANCED",
    tagClass: "tag-advanced",
    name: "Futures & Commodities",
    desc: "Oil, gold, wheat — how commodity markets work and who uses them.",
    duration: "25 min",
    status: "15% done",
    statusColor: "var(--gold)",
    progress: 15,
    filters: ["All", "Advanced", "Futures"],
    content: {
      overview:
        "Futures contracts lock in the price of a commodity (oil, gold, wheat) for delivery on a future date. Farmers, airlines, and investors all use futures markets.",
      keyPoints: [
        "Futures let buyers and sellers lock in prices in advance",
        "Airlines buy oil futures to hedge against price spikes",
        "Farmers sell wheat futures to guarantee income",
        "Speculators profit (or lose) from price movements",
      ],
      example:
        "An airline needs 1 million gallons of jet fuel in 6 months. By buying oil futures at today's price ($3/gallon), it's protected if prices rise to $4/gallon.",
    },
    chartType: "commodity",
  },
  {
    id: "risk",
    thumbClass: "lc-crypto",
    tag: "ADVANCED",
    tagClass: "tag-advanced",
    name: "Risk Management",
    desc: "Diversification, stop-losses, and protecting your portfolio.",
    duration: "22 min",
    status: "Locked",
    locked: true,
    progress: 0,
    filters: ["All", "Advanced"],
    content: {
      overview:
        "Risk management is about protecting your investments from large losses. Never put all your eggs in one basket — diversification is key.",
      keyPoints: [
        "Diversification: spread investments across sectors",
        "Stop-loss: automatically sell if a stock drops too much",
        "Position sizing: never risk more than 2% on one trade",
        "Risk/reward ratio: aim for at least 2:1 on every trade",
      ],
      example:
        "If you put all your money in one company and it goes bankrupt, you lose everything. Spread across 10 stocks — even if one fails, you only lose 10% of your portfolio.",
    },
    chartType: "risk",
  },
];

/* ─── Interactive chart panels ─── */

function StockChart() {
  const [answer, setAnswer] = useState<string | null>(null);
  const correct = "Market correction";
  const points = [120, 135, 128, 145, 140, 158, 152, 165, 170, 162, 175, 185];
  const W = 300, H = 150;
  const min = Math.min(...points) - 10;
  const max = Math.max(...points) + 10;
  const tx = (i: number) => (i / (points.length - 1)) * W;
  const ty = (v: number) => H - ((v - min) / (max - min)) * H;
  const linePath = points.map((p, i) => `${i === 0 ? "M" : "L"} ${tx(i)} ${ty(p)}`).join(" ");
  const areaPath = linePath + ` L ${W} ${H} L 0 ${H} Z`;

  return (
    <div className="chart-widget">
      <div className="chart-header">
        <span className="chart-ticker">AAPL</span>
        <span className="chart-price">$185.20</span>
        <span className="chart-chg chg-up">▲ +12.5% (YTD)</span>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", height: 140 }}>
        <defs>
          <linearGradient id="sg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--teal)" stopOpacity="0.25" />
            <stop offset="100%" stopColor="var(--teal)" stopOpacity="0.02" />
          </linearGradient>
        </defs>
        <path d={areaPath} fill="url(#sg)" />
        <path d={linePath} fill="none" stroke="var(--teal)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        {points.map((p, i) => (
          <circle key={i} cx={tx(i)} cy={ty(p)} r={i === points.length - 1 ? 4 : 0} fill="var(--teal)" />
        ))}
      </svg>
      <div className="chart-labels">
        <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span>
      </div>

      <div className="chart-quiz">
        <div className="cq-label">Quick Check</div>
        <div className="cq-q">Why might a stock price dip temporarily?</div>
        <div className="cq-options">
          {["Earnings miss", "Market correction", "CEO resignation"].map((opt) => (
            <button
              key={opt}
              className={`cq-btn${answer === opt ? (opt === correct ? " cq-correct" : " cq-wrong") : ""}`}
              onClick={() => !answer && setAnswer(opt)}
            >
              {opt}{answer === correct && opt === correct ? " ✓" : ""}
            </button>
          ))}
        </div>
        {answer && (
          <div className={`cq-feedback ${answer === correct ? "cq-feedback-ok" : "cq-feedback-err"}`}>
            {answer === correct
              ? "Correct! Market corrections are temporary dips — normal and healthy."
              : "Not quite — all are possible, but market correction is the most common cause of temporary dips."}
          </div>
        )}
      </div>
    </div>
  );
}

function InterestChart() {
  const years = [0, 5, 10, 15, 20, 25, 30];
  const compound = years.map((y) => 1000 * Math.pow(1.07, y));
  const simple = years.map((y) => 1000 + 70 * y);
  const W = 300, H = 150;
  const maxV = Math.max(...compound) + 200;
  const tx = (i: number) => 10 + (i / (years.length - 1)) * (W - 20);
  const ty = (v: number) => H - 10 - ((v - 0) / maxV) * (H - 20);
  const cPath = compound.map((p, i) => `${i === 0 ? "M" : "L"} ${tx(i)} ${ty(p)}`).join(" ");
  const sPath = simple.map((p, i) => `${i === 0 ? "M" : "L"} ${tx(i)} ${ty(p)}`).join(" ");

  return (
    <div className="chart-widget">
      <div className="chart-header">
        <span className="chart-ticker">$1,000 invested at 7%/year</span>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", height: 140 }}>
        <path d={cPath} fill="none" stroke="var(--teal)" strokeWidth="2.5" strokeLinecap="round" />
        <path d={sPath} fill="none" stroke="var(--gold)" strokeWidth="2" strokeDasharray="6,3" strokeLinecap="round" />
        {compound.map((p, i) => (
          <circle key={i} cx={tx(i)} cy={ty(p)} r={i === compound.length - 1 ? 4 : 2} fill="var(--teal)" />
        ))}
        <text x={tx(6) - 4} y={ty(compound[6]) - 8} fontSize="10" fill="var(--teal)" textAnchor="end" fontWeight="600">$7,612</text>
        <text x={tx(6) - 4} y={ty(simple[6]) + 14} fontSize="10" fill="var(--gold)" textAnchor="end" fontWeight="600">$3,100</text>
      </svg>
      <div className="chart-labels">
        {years.map((y) => <span key={y}>{y}yr</span>)}
      </div>
      <div className="chart-legend">
        <span style={{ color: "var(--teal)" }}>— Compound interest</span>
        <span style={{ color: "var(--gold)" }}>-- Simple interest</span>
      </div>
      <div className="chart-quiz">
        <div className="cq-label">Key Insight</div>
        <div className="cq-q" style={{ fontWeight: 400, fontSize: 12 }}>
          The compound line grows exponentially because you earn interest on your interest — a snowball effect. Starting at age 14 vs 24 can mean <strong>double the final amount</strong>.
        </div>
      </div>
    </div>
  );
}

function OptionsChart() {
  const [showPut, setShowPut] = useState(false);
  const strike = 100, premium = 5;
  const prices = [70, 80, 90, 100, 110, 120, 130];
  const callPayoff = prices.map((p) => Math.max(0, p - strike) - premium);
  const putPayoff = prices.map((p) => Math.max(0, strike - p) - premium);
  const payoff = showPut ? putPayoff : callPayoff;
  const W = 300, H = 130;
  const min = Math.min(...payoff) - 3, max = Math.max(...payoff) + 3;
  const tx = (i: number) => 16 + (i / (prices.length - 1)) * (W - 24);
  const ty = (v: number) => H - 10 - ((v - min) / (max - min)) * (H - 20);
  const path = payoff.map((p, i) => `${i === 0 ? "M" : "L"} ${tx(i)} ${ty(p)}`).join(" ");
  const zeroY = ty(0);

  return (
    <div className="chart-widget">
      <div className="chart-header">
        <span className="chart-ticker">Option Payoff — Strike $100, Premium $5</span>
      </div>
      <div style={{ display: "flex", gap: 6, marginBottom: 8 }}>
        <button className={`cq-btn${!showPut ? " cq-correct" : ""}`} style={{ flex: 1, textAlign: "center" }} onClick={() => setShowPut(false)}>CALL</button>
        <button className={`cq-btn${showPut ? " cq-correct" : ""}`} style={{ flex: 1, textAlign: "center" }} onClick={() => setShowPut(true)}>PUT</button>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", height: 120 }}>
        <line x1={16} y1={zeroY} x2={W - 8} y2={zeroY} stroke="var(--border)" strokeWidth="1" strokeDasharray="4,2" />
        <text x={W - 6} y={zeroY - 3} fontSize="9" fill="var(--text-muted)" textAnchor="end">Break-even</text>
        <path d={path} fill="none" stroke={showPut ? "var(--gold)" : "var(--teal)"} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        {payoff.map((p, i) => (
          <circle key={i} cx={tx(i)} cy={ty(p)} r={2} fill={p >= 0 ? "var(--teal)" : "#e24b4a"} />
        ))}
      </svg>
      <div className="chart-labels">
        {prices.map((p) => <span key={p}>${p}</span>)}
      </div>
      <div className="chart-quiz">
        <div className="cq-label">Key Insight</div>
        <div className="cq-q" style={{ fontWeight: 400, fontSize: 12 }}>
          {showPut
            ? "A PUT profits when the stock FALLS below the strike. Max loss = premium paid ($5). Unlimited profit potential as stock approaches $0."
            : "A CALL profits when the stock RISES above the strike. Max loss = premium paid ($5). Toggle to PUT to see the mirror strategy."}
        </div>
      </div>
    </div>
  );
}

function BudgetChart() {
  const slices = [
    { label: "Needs", pct: 50, color: "var(--navy)", detail: "Food, transport, bills" },
    { label: "Wants", pct: 30, color: "var(--teal)", detail: "Gaming, dining, hobbies" },
    { label: "Savings", pct: 20, color: "var(--gold)", detail: "Invest & emergency fund" },
  ];
  const cx = 70, cy = 70, r = 58;
  let angle = -90;
  const arcs = slices.map((s) => {
    const start = angle;
    const sweep = (s.pct / 100) * 360;
    angle += sweep;
    const sr = (start * Math.PI) / 180;
    const er = ((start + sweep) * Math.PI) / 180;
    const x1 = cx + r * Math.cos(sr), y1 = cy + r * Math.sin(sr);
    const x2 = cx + r * Math.cos(er), y2 = cy + r * Math.sin(er);
    const large = sweep > 180 ? 1 : 0;
    return { ...s, d: `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2} Z` };
  });

  return (
    <div className="chart-widget">
      <div className="chart-header">
        <span className="chart-ticker">50 / 30 / 20 Budget Rule</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <svg viewBox="0 0 140 140" style={{ width: 130, height: 130, flexShrink: 0 }}>
          {arcs.map((a, i) => (
            <path key={i} d={a.d} fill={a.color} stroke="#fff" strokeWidth="2" />
          ))}
          <text x={cx} y={cy - 5} textAnchor="middle" fontSize="11" fill="#fff" fontWeight="700">50/30</text>
          <text x={cx} y={cy + 10} textAnchor="middle" fontSize="11" fill="#fff" fontWeight="700">/20</text>
        </svg>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {slices.map((s) => (
            <div key={s.label} style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ width: 10, height: 10, borderRadius: 2, background: s.color, flexShrink: 0 }} />
              <div>
                <div style={{ fontSize: 12, fontWeight: 600, color: "var(--text)" }}>{s.pct}% {s.label}</div>
                <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{s.detail}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="chart-quiz">
        <div className="cq-label">Try It</div>
        <div className="cq-q" style={{ fontWeight: 400, fontSize: 12 }}>
          On a $500/month allowance: <strong>$250</strong> needs · <strong>$150</strong> wants · <strong>$100</strong> saved. That's <strong>$1,200/year</strong> invested — ready to compound!
        </div>
      </div>
    </div>
  );
}

function CommodityChart() {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
  const oil =  [75, 78, 72, 80, 85, 82];
  const gold = [1900, 1950, 1920, 2000, 2050, 2030];
  const W = 300, H = 130;
  const tx = (i: number) => 10 + (i / (months.length - 1)) * (W - 20);
  const oMin = Math.min(...oil) - 5, oMax = Math.max(...oil) + 5;
  const toOY = (v: number) => H - 10 - ((v - oMin) / (oMax - oMin)) * (H - 25);
  const gMin = Math.min(...gold) - 50, gMax = Math.max(...gold) + 50;
  const toGY = (v: number) => H - 10 - ((v - gMin) / (gMax - gMin)) * (H - 25);
  const oPath = oil.map((p, i) => `${i === 0 ? "M" : "L"} ${tx(i)} ${toOY(p)}`).join(" ");
  const gPath = gold.map((p, i) => `${i === 0 ? "M" : "L"} ${tx(i)} ${toGY(p)}`).join(" ");

  return (
    <div className="chart-widget">
      <div className="chart-header">
        <span className="chart-ticker">Commodity Prices — 6 Month View</span>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", height: 120 }}>
        <path d={oPath} fill="none" stroke="var(--navy)" strokeWidth="2.5" strokeLinecap="round" />
        <path d={gPath} fill="none" stroke="var(--gold)" strokeWidth="2" strokeDasharray="6,3" strokeLinecap="round" />
        {oil.map((p, i) => <circle key={i} cx={tx(i)} cy={toOY(p)} r={2} fill="var(--navy)" />)}
        {gold.map((p, i) => <circle key={i} cx={tx(i)} cy={toGY(p)} r={2} fill="var(--gold)" />)}
      </svg>
      <div className="chart-labels">
        {months.map((m) => <span key={m}>{m}</span>)}
      </div>
      <div className="chart-legend">
        <span style={{ color: "var(--navy)" }}>— Oil ($/bbl)</span>
        <span style={{ color: "var(--gold)" }}>-- Gold ($/oz)</span>
      </div>
      <div className="chart-quiz">
        <div className="cq-label">Key Insight</div>
        <div className="cq-q" style={{ fontWeight: 400, fontSize: 12 }}>
          Oil and gold often move differently — gold is a "safe haven" asset. When stocks fall, investors buy gold, pushing its price up while oil may drop.
        </div>
      </div>
    </div>
  );
}

function RiskChart() {
  const sectors = [
    { label: "Tech", pct: 40, color: "#378ADD" },
    { label: "Healthcare", pct: 20, color: "var(--teal)" },
    { label: "Finance", pct: 20, color: "var(--navy)" },
    { label: "Energy", pct: 12, color: "var(--gold)" },
    { label: "Other", pct: 8, color: "#aab" },
  ];

  return (
    <div className="chart-widget">
      <div className="chart-header">
        <span className="chart-ticker">Diversified Portfolio Allocation</span>
      </div>
      <div style={{ display: "flex", borderRadius: 8, overflow: "hidden", height: 32, margin: "4px 0 12px" }}>
        {sectors.map((s) => (
          <div key={s.label} style={{ width: `${s.pct}%`, background: s.color, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ fontSize: 9, color: "#fff", fontWeight: 700 }}>{s.pct}%</span>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        {sectors.map((s) => (
          <div key={s.label} style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 10, height: 10, borderRadius: 2, background: s.color, flexShrink: 0 }} />
            <span style={{ fontSize: 12, color: "var(--text)", flex: 1 }}>{s.label}</span>
            <span style={{ fontSize: 12, fontWeight: 600, color: "var(--text)" }}>{s.pct}%</span>
          </div>
        ))}
      </div>
      <div className="chart-quiz" style={{ marginTop: 12 }}>
        <div className="cq-label">Key Insight</div>
        <div className="cq-q" style={{ fontWeight: 400, fontSize: 12 }}>
          If tech crashes 50%, this portfolio only loses 20% overall. Diversification is your shield — no single sector should dominate.
        </div>
      </div>
    </div>
  );
}

function renderInteractivePanel(chartType: string) {
  switch (chartType) {
    case "stock": return <StockChart />;
    case "interest": return <InterestChart />;
    case "options": return <OptionsChart />;
    case "budget": return <BudgetChart />;
    case "commodity": return <CommodityChart />;
    case "risk": return <RiskChart />;
    default: return null;
  }
}

/* ─── Main component ─── */

export default function LessonsPage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);

  const filtered = LESSONS.filter((l) => l.filters.includes(activeFilter));

  if (selectedLesson) {
    const progressPct = selectedLesson.progress;

    return (
      <>
        {/* Breadcrumb bar */}
        <div className="lv-breadcrumb">
          <button className="lv-back" onClick={() => setSelectedLesson(null)}>← Back to Lessons</button>
          <span className={`lc-tag ${selectedLesson.tagClass}`}>{selectedLesson.tag}</span>
          <span className="lv-lesson-title">{selectedLesson.name}</span>
          <span className="lv-duration" style={{ display: "inline-flex", alignItems: "center", gap: 4 }}><Clock size={13} /> {selectedLesson.duration}</span>
        </div>

        {/* Split layout */}
        <div className="lesson-viewer">
          {/* Left: learning content */}
          <div className="lv-left">
            <div className="card">
              <div className="lv-section-label">Overview</div>
              <p className="lv-text">{selectedLesson.content.overview}</p>
            </div>

            <div className="card">
              <div className="lv-section-label">Key Concepts</div>
              <ul className="lv-list">
                {selectedLesson.content.keyPoints.map((pt, i) => (
                  <li key={i} className="lv-list-item">
                    <span className="lv-dot" />
                    {pt}
                  </li>
                ))}
              </ul>
            </div>

            <div className="card">
              <div className="lv-section-label">Real-World Example</div>
              <div className="lv-example">{selectedLesson.content.example}</div>
            </div>

            <div className="card">
              <div className="lv-section-label">Your Progress</div>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ flex: 1, height: 8, borderRadius: 4, background: "var(--bg)", overflow: "hidden" }}>
                  <div style={{ width: `${progressPct}%`, height: "100%", background: "var(--teal)", borderRadius: 4, transition: "width 0.5s ease" }} />
                </div>
                <span style={{ fontSize: 12, color: "var(--text-muted)", whiteSpace: "nowrap" }}>{selectedLesson.status}</span>
              </div>
            </div>
          </div>

          {/* Right: interactive panel */}
          <div className="lv-right">
            <div className="lv-section-label" style={{ marginBottom: 10 }}>Interactive</div>
            {renderInteractivePanel(selectedLesson.chartType)}
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="page-title">Lessons</div>
      <div className="page-sub">Personalized for you · Age 14 · Sports &amp; Technology themes</div>

      <div className="filter-row">
        {FILTERS.map((f) => (
          <button key={f} className={`filter-pill ${activeFilter === f ? "active" : ""}`} onClick={() => setActiveFilter(f)}>
            {f}
          </button>
        ))}
      </div>

      <div className="lessons-grid">
        {filtered.map((lesson) => (
          <div
            key={lesson.id}
            className="lesson-card"
            style={lesson.locked ? { opacity: 0.6, cursor: "default" } : { cursor: "pointer" }}
            onClick={() => !lesson.locked && setSelectedLesson(lesson)}
          >
            <div className={`lc-thumb ${lesson.thumbClass}`}>{LESSON_ICONS[lesson.id]}</div>
            <div className="lc-body">
              <div className={`lc-tag ${lesson.tagClass}`}>{lesson.tag}</div>
              <div className="lc-name">{lesson.name}</div>
              <div className="lc-desc">{lesson.desc}</div>
              <div className="lc-footer">
                <span className="lc-dur">{lesson.duration}</span>
                {lesson.locked ? (
                  <span className="lc-badge-locked" style={{ display: "inline-flex", alignItems: "center", gap: 4 }}><Lock size={11} /> {lesson.status}</span>
                ) : lesson.statusColor ? (
                  <span className="lc-badge" style={{ color: lesson.statusColor }}>{lesson.status}</span>
                ) : (
                  <span className="lc-badge">{lesson.status}</span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
