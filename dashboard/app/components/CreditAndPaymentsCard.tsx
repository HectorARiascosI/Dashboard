import { ArrowUpRight, CreditCard } from "lucide-react";

const avatars = [
  { color: "#f59e0b", label: "A" },
  { color: "#fb923c", label: "B" },
  { color: "#93c5fd", label: "C" },
  { color: "#fbbf24", label: "D" },
];

export default function CreditAndPaymentsCard() {
  return (
    <div
      style={{
        backgroundColor: "white",
        borderRadius: 16,
        padding: 24,
        boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
        display: "flex",
        flexDirection: "column",
        gap: 20,
      }}
    >
      {/* Amount of credit */}
      <div>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
          <div
            style={{
              width: 40,
              height: 40,
              backgroundColor: "#f3f4f6",
              borderRadius: 12,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#6b7280",
              flexShrink: 0,
            }}
          >
            <CreditCard size={18} strokeWidth={1.8} />
          </div>
          <div>
            <p style={{ fontSize: 14, fontWeight: 600, color: "#111827" }}>Amount of credit</p>
            <p style={{ fontSize: 12, color: "#9ca3af", marginTop: 2 }}>Total refund amount with fee</p>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <p style={{ fontSize: 28, fontWeight: 700, color: "#111827", letterSpacing: "-0.5px" }}>
            $8,945<span style={{ fontSize: 20 }}>.89</span>
          </p>
          <span
            style={{
              backgroundColor: "#1a5c45",
              color: "white",
              fontSize: 11,
              fontWeight: 600,
              padding: "4px 10px",
              borderRadius: 999,
            }}
          >
            +12.8%
          </span>
        </div>
      </div>

      {/* Divider */}
      <div style={{ height: 1, backgroundColor: "#f3f4f6" }} />

      {/* Mandatory Payments */}
      <div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
          <div>
            <p style={{ fontSize: 14, fontWeight: 600, color: "#111827" }}>Mandatory Payments</p>
            <p style={{ fontSize: 12, color: "#9ca3af", marginTop: 2 }}>Recent payments</p>
          </div>
          <button
            style={{
              width: 32,
              height: 32,
              borderRadius: "50%",
              backgroundColor: "#f3f4f6",
              border: "none",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#6b7280",
            }}
          >
            <ArrowUpRight size={14} strokeWidth={1.8} />
          </button>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          {avatars.map((a, i) => (
            <div
              key={i}
              style={{
                width: 36,
                height: 36,
                borderRadius: "50%",
                backgroundColor: a.color,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "white",
                fontSize: 13,
                fontWeight: 700,
              }}
            >
              {a.label}
            </div>
          ))}
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: "50%",
              backgroundColor: "#1a5c45",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "white",
              fontSize: 12,
              fontWeight: 700,
            }}
          >
            +2
          </div>
        </div>
      </div>
    </div>
  );
}
