"use client";
import { CalendarDays, Plus } from "lucide-react";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import PaymentGoalCard from "./components/PaymentGoalCard";
import EngagementChart from "./components/EngagementChart";
import TotalBalanceCard from "./components/TotalBalanceCard";
import CreditAndPaymentsCard from "./components/CreditAndPaymentsCard";
import PaymentHistoryTable from "./components/PaymentHistoryTable";

export default function Home() {
  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#e8ebe8",
        padding: 16,
        fontFamily: "var(--font-inter), Inter, sans-serif",
      }}
    >
      {/* Outer flex: sidebar + content */}
      <div
        style={{
          display: "flex",
          gap: 16,
          maxWidth: 1400,
          margin: "0 auto",
          alignItems: "flex-start",
        }}
      >
        {/* Left Sidebar */}
        <Sidebar />

        {/* Main area */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 16, minWidth: 0 }}>
          {/* Navbar */}
          <Navbar />

          {/* Page title row */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "8px 4px",
            }}
          >
            <h1
              style={{
                fontSize: 32,
                fontWeight: 800,
                color: "#111827",
                letterSpacing: "-0.5px",
                lineHeight: 1.2,
              }}
            >
              Welcome Back,{" "}
              <span style={{ fontWeight: 300, color: "#9ca3af" }}>Sujon</span>
            </h1>

            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <button
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  backgroundColor: "white",
                  border: "1px solid #e5e7eb",
                  borderRadius: 999,
                  padding: "8px 16px",
                  fontSize: 13,
                  color: "#374151",
                  cursor: "pointer",
                  fontFamily: "inherit",
                  boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
                }}
              >
                <CalendarDays size={14} color="#9ca3af" strokeWidth={1.8} />
                29 Jun, 2025 - 29 August, 2025
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                  <path d="M6 9l6 6 6-6" stroke="#9ca3af" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <button
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  backgroundColor: "white",
                  border: "1px solid #e5e7eb",
                  borderRadius: 999,
                  padding: "8px 16px",
                  fontSize: 13,
                  fontWeight: 600,
                  color: "#111827",
                  cursor: "pointer",
                  fontFamily: "inherit",
                  boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
                }}
              >
                <Plus size={14} strokeWidth={2} />
                Add New Wallet
              </button>
            </div>
          </div>

          {/* 3-column grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 2fr 1fr",
              gap: 16,
              alignItems: "start",
            }}
          >
            {/* Column 1 */}
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <PaymentGoalCard />
            </div>

            {/* Column 2 */}
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <EngagementChart />
              <PaymentHistoryTable />
            </div>

            {/* Column 3 */}
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <TotalBalanceCard />
              <CreditAndPaymentsCard />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
