import { LayoutDashboard, BookOpen, BarChart2, TrendingUp, Users } from "lucide-react";
import type { View, Page } from "@/lib/types";

interface SidebarProps {
  view: View;
  page: Page;
  onSwitchPage: (p: Page) => void;
}

export default function Sidebar({ view, page, onSwitchPage }: SidebarProps) {
  if (view === "teacher") {
    return (
      <div className="sidebar">
        <div className="sidebar-section">TEACHER</div>

        <button
          className={`snav-btn ${page === "teacher" ? "active" : ""}`}
          onClick={() => onSwitchPage("teacher")}
        >
          <span className="sicon"><Users size={15} /></span>
          Class Dashboard
          {page === "teacher" && <span className="snav-dot" />}
        </button>

        <div className="sidebar-section">TRADE</div>

        <button
          className={`snav-btn ${page === "trading" ? "active" : ""}`}
          onClick={() => onSwitchPage("trading")}
        >
          <span className="sicon"><TrendingUp size={15} /></span>
          Paper Trading
          {page === "trading" && <span className="snav-dot" />}
        </button>
      </div>
    );
  }

  return (
    <div className="sidebar">
      <div className="sidebar-section">LEARN</div>

      <button
        className={`snav-btn ${page === "dashboard" ? "active" : ""}`}
        onClick={() => onSwitchPage("dashboard")}
      >
        <span className="sicon"><LayoutDashboard size={15} /></span>
        Dashboard
        {page === "dashboard" && <span className="snav-dot" />}
      </button>

      <button
        className={`snav-btn ${page === "lessons" ? "active" : ""}`}
        onClick={() => onSwitchPage("lessons")}
      >
        <span className="sicon"><BookOpen size={15} /></span>
        Lessons
        {page === "lessons" && <span className="snav-dot" />}
      </button>

      <button
        className={`snav-btn ${page === "progress" ? "active" : ""}`}
        onClick={() => onSwitchPage("progress")}
      >
        <span className="sicon"><BarChart2 size={15} /></span>
        My Progress
        {page === "progress" && <span className="snav-dot" />}
      </button>

      <div className="sidebar-section">TRADE</div>

      <button
        className={`snav-btn ${page === "trading" ? "active" : ""}`}
        onClick={() => onSwitchPage("trading")}
      >
        <span className="sicon"><TrendingUp size={15} /></span>
        Paper Trading
        {page === "trading" && <span className="snav-dot" />}
      </button>
    </div>
  );
}
