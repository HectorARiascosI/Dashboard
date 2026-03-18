"use client";
import { useState } from "react";
import { ArrowUpRight, CalendarDays } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Cell,
  LabelList,
} from "recharts";

const data = [
  { month: "JAN", value: 1200 },
  { month: "FEB", value: 2000 },
  { month: "MAR", value: 2800 },
  { month: "APR", value: 4600, highlight: true },
  { month: "MAY", value: 3000 },
  { month: "JUN", value: 2000 },
];

// Pill-shaped bar (fully rounded top and bottom)
function PillBar(props: any) {
  const { x, y, width, height, fill } = props;
  if (!height || height <= 0) return null;
  const r = Math.min(width / 2, 20);
  return (
    <path
      d={`M${x + r},${y} Q${x},${y} ${x},${y + r} L${x},${y + height - r} Q${x},${y + height} ${x + r},${y + height} L${x + width - r},${y + height} Q${x + width},${y + height} ${x + width},${y + height - r} L${x + width},${y + r} Q${x + width},${y} ${x + width - r},${y} Z`}
      fill={fill}
    />
  );
}

// Label only for APR (index 3)
function AprLabel(props: any) {
  const { x, y, width, index } = props;
  if (index !== 3) return null;
  const cx = x + width / 2;
  return (
    <g>
      <circle cx={cx} cy={y - 12} r={5} fill="white" stroke="#1a5c45" strokeWidth={2} />
      <rect x={cx - 28} y={y - 46} width={56} height={22} rx={11} fill="#1a5c45" />
      <text x={cx} y={y - 31} textAnchor="middle" fill="white" fontSize={10} fontWeight={600} fontFamily="Inter, sans-serif">
        +17.8%
      </text>
    </g>
  );
}

export default function EngagementChart() {
  const [period, setPeriod] = useState<"Monthly" | "Annually">("Annually");

  return (
    <div
      style={{
        backgroundColor: "white",
        borderRadius: 16,
        padding: 24,
        boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
      }}
    >
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div
            style={{
              width: 36,
              height: 36,
              backgroundColor: "#f3f4f6",
              borderRadius: 10,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#6b7280",
            }}
          >
            <CalendarDays size={18} strokeWidth={1.8} />
          </div>
          <span style={{ fontSize: 14, fontWeight: 600, color: "#111827" }}>Engagement Rate</span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          {(["Monthly", "Annually"] as const).map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              style={{
                padding: "7px 16px",
                borderRadius: 999,
                border: "none",
                cursor: "pointer",
                fontSize: 13,
                fontWeight: 500,
                backgroundColor: period === p ? "#1a5c45" : "transparent",
                color: period === p ? "white" : "#6b7280",
                fontFamily: "inherit",
                transition: "all 0.15s",
              }}
            >
              {p}
            </button>
          ))}
          <button style={{ background: "none", border: "none", cursor: "pointer", color: "#9ca3af" }}>
            <ArrowUpRight size={16} strokeWidth={1.8} />
          </button>
        </div>
      </div>

      {/* Chart */}
      <ResponsiveContainer width="100%" height={240}>
        <BarChart
          data={data}
          barSize={38}
          margin={{ top: 56, right: 8, left: -16, bottom: 0 }}
          barCategoryGap="38%"
        >
          <CartesianGrid vertical={false} stroke="#f0f0f0" strokeDasharray="3 3" />
          <XAxis
            dataKey="month"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 11, fill: "#9ca3af", fontWeight: 500 }}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 11, fill: "#9ca3af" }}
            tickFormatter={(v) => `${v / 1000}k`}
            ticks={[0, 1500, 3000, 4500, 6000]}
          />
          <Bar dataKey="value" shape={<PillBar />} isAnimationActive={false}>
            <LabelList content={<AprLabel />} />
            {data.map((entry, index) => (
              <Cell key={index} fill={entry.highlight ? "#1a5c45" : "#c8e6d4"} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
