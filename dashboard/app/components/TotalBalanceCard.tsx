"use client";
import { ArrowUpRight, ArrowUp, ArrowDown } from "lucide-react";
import { AreaChart, Area, ResponsiveContainer } from "recharts";

const spark = [
  { v: 30 }, { v: 45 }, { v: 28 }, { v: 55 }, { v: 35 },
  { v: 60 }, { v: 42 }, { v: 65 }, { v: 48 }, { v: 72 },
  { v: 52 }, { v: 68 },
];

export default function TotalBalanceCard() {
  return (
    <div
      style={{
        backgroundColor: "white",
        borderRadius: 16,
        padding: 24,
        boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
        display: "flex",
        flexDirection: "column",
        gap: 0,
      }}
    >
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
        <div>
          <p style={{ fontSize: 14, fontWeight: 600, color: "#111827" }}>Payment Goal</p>
          <p style={{ fontSize: 12, color: "#9ca3af", marginTop: 2 }}>Total amount goal</p>
        </div>
        <button style={{ background: "none", border: "none", cursor: "pointer", color: "#9ca3af" }}>
          <ArrowUpRight size={16} strokeWidth={1.8} />
        </button>
      </div>

      <p style={{ fontSize: 12, color: "#9ca3af", marginBottom: 4 }}>Total Balance</p>
      <p style={{ fontSize: 30, fontWeight: 700, color: "#111827", letterSpacing: "-0.5px", marginBottom: 16 }}>
        $32,678<span style={{ fontSize: 20 }}>.90</span>
      </p>

      {/* Sparkline */}
      <div style={{ height: 64, marginBottom: 16 }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={spark} margin={{ top: 4, right: 0, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1a5c45" stopOpacity={0.15} />
                <stop offset="100%" stopColor="#1a5c45" stopOpacity={0} />
              </linearGradient>
            </defs>
            <Area type="monotone" dataKey="v" stroke="#1a5c45" strokeWidth={2} fill="url(#grad)" dot={false} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Buttons */}
      <div style={{ display: "flex", gap: 8 }}>
        <button
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 6,
            backgroundColor: "#1a5c45",
            color: "white",
            border: "none",
            borderRadius: 999,
            padding: "10px 0",
            fontSize: 13,
            fontWeight: 600,
            cursor: "pointer",
            fontFamily: "inherit",
          }}
        >
          Send <ArrowUp size={14} strokeWidth={2} />
        </button>
        <button
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 6,
            backgroundColor: "#f3f4f6",
            color: "#374151",
            border: "none",
            borderRadius: 999,
            padding: "10px 0",
            fontSize: 13,
            fontWeight: 600,
            cursor: "pointer",
            fontFamily: "inherit",
          }}
        >
          Receive <ArrowDown size={14} strokeWidth={2} />
        </button>
      </div>
    </div>
  );
}
