"use client";

import { useRouter } from "next/navigation";
import { GraduationCap, ClipboardList } from "lucide-react";

export default function RoleSelectPage() {
  const router = useRouter();

  return (
    <div className="role-select-bg">
      <div className="role-select-card">
        <div className="role-select-logo">
          Improve<span>ME</span> Institute
        </div>
        <h1 className="role-select-title">Student Trading Lab</h1>
        <p className="role-select-sub">Select your role to continue</p>

        <div className="role-select-options">
          <button
            className="role-option student"
            onClick={() => router.push("/student")}
          >
            <span className="role-icon"><GraduationCap size={28} /></span>
            <span className="role-label">Student</span>
            <span className="role-desc">Grade 8 · Paper Trading & Lessons</span>
          </button>

          <button
            className="role-option teacher"
            onClick={() => router.push("/teacher")}
          >
            <span className="role-icon"><ClipboardList size={28} /></span>
            <span className="role-label">Teacher</span>
            <span className="role-desc">Class Dashboard & Student Progress</span>
          </button>
        </div>
      </div>
    </div>
  );
}
