"use client";

import { UserButton } from "@clerk/nextjs";
import { usePathname } from "next/navigation";
import styles from "./layout.module.css";

export default function Navbar() {
  const pathname = usePathname() || "";
  const isDashboard = pathname === "/dashboard" || pathname === "/";

  return (
    <nav className={`${styles.navbar} animate-fade-in`}>
      <h1 className={styles.navTitle}>
        {isDashboard && (
          <>
            <span className="text-gradient">CODEXA</span> Dashboard
          </>
        )}
      </h1>
      <UserButton />
    </nav>
  );
}