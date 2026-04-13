"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Topbar from "@/components/Topbar";
import Sidebar from "@/components/Sidebar";
import DashboardPage from "@/components/pages/DashboardPage";
import LessonsPage from "@/components/pages/LessonsPage";
import TradingPage from "@/components/pages/TradingPage";
import ProgressPage from "@/components/pages/ProgressPage";
import type { Page } from "@/lib/types";

export default function StudentShell() {
  const [page, setPage] = useState<Page>("dashboard");
  const router = useRouter();

  return (
    <div className="app">
      <Topbar view="student" onLogout={() => router.push("/")} />
      <div className="main">
        <Sidebar view="student" page={page} onSwitchPage={setPage} />
        <div className="content">
          {page === "dashboard" && <DashboardPage />}
          {page === "lessons" && <LessonsPage />}
          {page === "trading" && <TradingPage />}
          {page === "progress" && <ProgressPage />}
        </div>
      </div>
    </div>
  );
}
