"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./layout.module.css";

export default function Sidebar() {
  const pathname = usePathname() || "";
  const [collapsed, setCollapsed] = useState(false);
  const [mounted, setMounted] = useState(false);

  const isDashboardActive = pathname === "/dashboard" || pathname === "/";
  const isTopicsActive = pathname.startsWith("/topics");
  const isProblemsActive = pathname.startsWith("/problems");

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem("sidebar_collapsed") === "true";
    setCollapsed(saved);
  }, []);

  const toggleSidebar = () => {
    const nextState = !collapsed;
    setCollapsed(nextState);
    localStorage.setItem("sidebar_collapsed", String(nextState));
  };

  return (
    <aside className={`${styles.sidebar} ${mounted && collapsed ? styles.sidebarCollapsed : ""} animate-fade-in`}>
      <div className={styles.sidebarHeader}>
        <span className={`${styles.headerText} text-gradient`}>
          CODEXA Sheet
        </span>
        <button 
          onClick={toggleSidebar} 
          className={styles.toggleBtn}
          title={collapsed ? "Expand Sidebar" : "Collapse Sidebar"}
        >
          {collapsed ? "→" : "←"}
        </button>
      </div>

      <nav className={styles.navLinks}>
        {/* Dashboard Link */}
        <Link 
          href="/dashboard" 
          className={`${styles.navLink} ${isDashboardActive ? styles.navLinkActive : ""}`}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
            <rect x="3" y="3" width="7" height="9"></rect>
            <rect x="14" y="3" width="7" height="5"></rect>
            <rect x="14" y="12" width="7" height="9"></rect>
            <rect x="3" y="16" width="7" height="5"></rect>
          </svg>
          <span className={styles.linkLabel}>Dashboard</span>
        </Link>

        {/* Problems & Topics Link (Full Screen view) */}
        <Link 
          href="/problems" 
          className={`${styles.navLink} ${isProblemsActive || isTopicsActive ? styles.navLinkActive : ""}`}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
            <polyline points="14 2 14 8 20 8"></polyline>
            <line x1="16" y1="13" x2="8" y2="13"></line>
            <line x1="16" y1="17" x2="8" y2="17"></line>
            <polyline points="10 9 9 9 8 9"></polyline>
          </svg>
          <span className={styles.linkLabel}>Problems</span>
        </Link>
      </nav>
    </aside>
  );
}