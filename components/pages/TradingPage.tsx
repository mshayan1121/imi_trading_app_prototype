"use client";

import { useEffect, useRef, useState } from "react";

type OrderSide = "buy" | "sell";

const STOCKS = [
  { ticker: "AAPL", name: "Apple Inc.",  price: "$185.20", chg: "+1.2%",  up: true,  exchange: "NASDAQ" },
  { ticker: "MSFT", name: "Microsoft",   price: "$412.50", chg: "+0.8%",  up: true,  exchange: "NASDAQ" },
  { ticker: "TSLA", name: "Tesla",       price: "$248.10", chg: "-2.1%",  up: false, exchange: "NASDAQ" },
  { ticker: "AMZN", name: "Amazon",      price: "$195.80", chg: "+0.4%",  up: true,  exchange: "NASDAQ" },
  { ticker: "NVDA", name: "Nvidia",      price: "$875.00", chg: "+3.5%",  up: true,  exchange: "NASDAQ" },
];

const PORTFOLIO = [
  { ticker: "AAPL", color: "#378ADD",        shares: "5 shares", val: "$926", ret: "+$51",  up: true  },
  { ticker: "MSFT", color: "var(--teal)",    shares: "2 shares", val: "$825", ret: "+$125", up: true  },
  { ticker: "NVDA", color: "var(--gold)",    shares: "1 share",  val: "$875", ret: "+$75",  up: true  },
  { ticker: "TSLA", color: "#E24B4A",        shares: "3 shares", val: "$744", ret: "-$106", up: false },
];

/* ── TradingView embed ── */
function TradingViewChart({ symbol, exchange }: { symbol: string; exchange: string }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Unique ID per mount so multiple instances don't collide
    const uid = `tv_${Math.random().toString(36).slice(2, 9)}`;
    const inner = document.createElement("div");
    inner.id = uid;
    inner.style.height = "100%";
    container.innerHTML = "";
    container.appendChild(inner);

    const initWidget = () => {
      if (!(window as any).TradingView) return;
      new (window as any).TradingView.widget({
        autosize: true,
        symbol: `${exchange}:${symbol}`,
        interval: "D",
        timezone: "America/New_York",
        theme: "light",
        style: "1",
        locale: "en",
        toolbar_bg: "#ffffff",
        enable_publishing: false,
        allow_symbol_change: true,
        save_image: false,
        container_id: uid,
        hide_side_toolbar: false,
        studies: [],
      });
    };

    if ((window as any).TradingView) {
      initWidget();
    } else {
      // Reuse script if already appended by a prior mount
      let script = document.querySelector(
        'script[src="https://s3.tradingview.com/tv.js"]'
      ) as HTMLScriptElement | null;

      if (!script) {
        script = document.createElement("script");
        script.src = "https://s3.tradingview.com/tv.js";
        script.async = true;
        document.head.appendChild(script);
      }
      script.addEventListener("load", initWidget);
    }

    return () => {
      if (container) container.innerHTML = "";
    };
  // Re-mount when symbol changes (key prop on parent does this cleanly)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <div ref={containerRef} className="tv-chart-wrapper" />;
}

/* ── Main page ── */
export default function TradingPage() {
  const [orderSide, setOrderSide]       = useState<OrderSide>("buy");
  const [selected, setSelected]         = useState(STOCKS[0]);
  const [orderTicker, setOrderTicker]   = useState("AAPL");

  return (
    <>
      <div className="page-title">Paper Trading</div>
      <div className="page-sub">
        Practice with $1,000,000 virtual cash · powered by IBKR Student Trading Lab
      </div>

      {/* ── Portfolio banner ── */}
      <div className="trading-banner">
        <div>
          <div className="tb-label">PORTFOLIO VALUE</div>
          <div className="tb-val">$1,003,420</div>
          <div className="tb-sub">Started at $1,000,000 · All time gain: +$3,420</div>
        </div>
        <div className="tb-stats">
          <div className="tb-stat">
            <div className="tb-stat-val" style={{ color: "var(--teal)" }}>+0.34%</div>
            <div className="tb-stat-lbl">TODAY</div>
          </div>
          <div className="tb-stat">
            <div className="tb-stat-val" style={{ color: "var(--teal)" }}>+$3,420</div>
            <div className="tb-stat-lbl">ALL TIME</div>
          </div>
          <div className="tb-stat">
            <div className="tb-stat-val" style={{ color: "#fff" }}>12</div>
            <div className="tb-stat-lbl">TRADES</div>
          </div>
        </div>
      </div>

      {/* ── 3-column main layout ── */}
      <div className="trading-main-grid">

        {/* Col 1 — Market Watch + Portfolio */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div className="card">
            <div className="card-title">Market Watch</div>
            {STOCKS.map((s) => (
              <div
                key={s.ticker}
                className={`stock-row stock-selectable${selected.ticker === s.ticker ? " stock-active" : ""}`}
                onClick={() => { setSelected(s); setOrderTicker(s.ticker); }}
              >
                <div>
                  <div className="stock-ticker">{s.ticker}</div>
                  <div className="stock-name">{s.name}</div>
                </div>
                <div style={{ marginLeft: "auto", textAlign: "right" }}>
                  <div className="stock-price">{s.price}</div>
                  <div className={`stock-chg ${s.up ? "chg-up" : "chg-dn"}`}>{s.chg}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="card">
            <div className="card-title">My Portfolio</div>
            {PORTFOLIO.map((p) => (
              <div key={p.ticker} className="portfolio-row">
                <div className="port-color" style={{ background: p.color }} />
                <span className="port-ticker">{p.ticker}</span>
                <span className="port-shares">{p.shares}</span>
                <span className="port-val">{p.val}</span>
                <span className={`port-ret ${p.up ? "chg-up" : "chg-dn"}`}>{p.ret}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Col 2 — TradingView chart (re-mounts on ticker change via key) */}
        <div className="card tv-card">
          <div className="tv-ticker-bar">
            <span className="tv-ticker-name">{selected.ticker}</span>
            <span className="tv-ticker-price">{selected.price}</span>
            <span className={`tv-ticker-chg ${selected.up ? "chg-up" : "chg-dn"}`}>{selected.chg}</span>
            <span className="tv-ticker-hint">Click any ticker to switch chart</span>
          </div>
          <TradingViewChart key={selected.ticker} symbol={selected.ticker} exchange={selected.exchange} />
        </div>

        {/* Col 3 — Order form */}
        <div className="card" style={{ alignSelf: "start" }}>
          <div className="card-title">Place an Order</div>
          <div className="order-form">
            <div>
              <div className="of-label">SIDE</div>
              <div className="of-seg">
                <button
                  className={`of-seg-btn ${orderSide === "buy" ? "active-buy" : ""}`}
                  onClick={() => setOrderSide("buy")}
                >BUY</button>
                <button
                  className={`of-seg-btn ${orderSide === "sell" ? "active-sell" : ""}`}
                  onClick={() => setOrderSide("sell")}
                >SELL</button>
              </div>
            </div>

            <div>
              <div className="of-label">TICKER SYMBOL</div>
              <input
                className="of-input"
                value={orderTicker}
                onChange={(e) => setOrderTicker(e.target.value.toUpperCase())}
                placeholder="e.g. AAPL"
              />
            </div>

            <div>
              <div className="of-label">QUANTITY</div>
              <input className="of-input" placeholder="Number of shares" defaultValue="5" />
            </div>

            <div>
              <div className="of-label">ORDER TYPE</div>
              <select className="of-input" style={{ cursor: "pointer" }}>
                <option>Market Order</option>
                <option>Limit Order</option>
                <option>Stop Loss</option>
              </select>
            </div>

            <div style={{ background: "var(--bg)", borderRadius: 8, padding: "10px 12px", fontSize: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                <span style={{ color: "var(--text-muted)" }}>Est. Cost</span>
                <span style={{ fontWeight: 600, color: "var(--text)" }}>$926.00</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "var(--text-muted)" }}>Cash Available</span>
                <span style={{ fontWeight: 600, color: "var(--teal)" }}>$999,830</span>
              </div>
            </div>

            <button className={`submit-btn${orderSide === "sell" ? " submit-sell" : ""}`}>
              {orderSide === "buy" ? "Place Buy Order" : "Place Sell Order"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
