"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Topbar from "@/components/Topbar";
import Sidebar from "@/components/Sidebar";
import TradingPage from "@/components/pages/TradingPage";
import TeacherPage from "@/components/pages/TeacherPage";
import type { Page } from "@/lib/types";

export default function TeacherShell() {
  const [page, setPage] = useState<Page>("teacher");
  const router = useRouter();

  return (
    <div className="app">
      <Topbar view="teacher" onLogout={() => router.push("/")} />
      <div className="main">
        <Sidebar view="teacher" page={page} onSwitchPage={setPage} />
        <div className="content">
          {page === "teacher" && <TeacherPage />}
          {page === "trading" && <TradingPage />}
        </div>
      </div>
    </div>
  );
}
