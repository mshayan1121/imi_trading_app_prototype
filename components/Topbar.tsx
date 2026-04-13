import { LogOut } from "lucide-react";
import type { View } from "@/lib/types";

interface TopbarProps {
  view: View;
  onLogout: () => void;
}

export default function Topbar({ view, onLogout }: TopbarProps) {
  const isTeacher = view === "teacher";

  return (
    <div className="topbar">
      <div className="topbar-logo">
        Improve<span>ME</span> Institute
      </div>

      <div className="topbar-center">
        <span className="topbar-role-badge">
          {isTeacher ? "Teacher View" : "Student View"}
        </span>
      </div>

      <div className="topbar-right">
        <div className="badge">
          {isTeacher ? "Mrs. Al-Zaabi · Grade 8B" : "Grade 8 · Age 14"}
        </div>
        <div className="avatar">{isTeacher ? "TZ" : "AK"}</div>
        <button className="logout-btn" onClick={onLogout} title="Switch role" style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
          <LogOut size={14} /> Log out
        </button>
      </div>
    </div>
  );
}
