import { ArrowUpRight, Wifi } from "lucide-react";

export default function PaymentGoalCard() {
  return (
    <div
      style={{
        backgroundColor: "white",
        borderRadius: 16,
        padding: 24,
        boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
        display: "flex",
        flexDirection: "column",
        gap: 16,
      }}
    >
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          <p style={{ fontSize: 14, fontWeight: 600, color: "#111827" }}>Payment Goal</p>
          <p style={{ fontSize: 12, color: "#9ca3af", marginTop: 2 }}>Total amount goal</p>
        </div>
        <button style={{ background: "none", border: "none", cursor: "pointer", color: "#9ca3af" }}>
          <ArrowUpRight size={16} strokeWidth={1.8} />
        </button>
      </div>

      {/* Visa Card */}
      <div
        style={{
          backgroundColor: "#1a5c45",
          borderRadius: 16,
          padding: "20px 20px 16px",
          color: "white",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <span style={{ fontWeight: 800, fontSize: 18, letterSpacing: 1 }}>VISA</span>
          <Wifi size={18} style={{ transform: "rotate(90deg)", opacity: 0.7 }} strokeWidth={1.8} />
        </div>
        <p style={{ fontSize: 11, color: "rgba(255,255,255,0.6)", marginBottom: 6 }}>Credit Card</p>
        <p style={{ fontSize: 24, fontWeight: 700, letterSpacing: "-0.5px" }}>$ 78,989.09</p>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 16, fontSize: 11, color: "rgba(255,255,255,0.6)" }}>
          <span>•••• 909090</span>
          <span>EXP 09/26</span>
        </div>
      </div>

      {/* Weekly Revenue */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <p style={{ fontSize: 12, color: "#9ca3af", marginBottom: 4 }}>Weekly Revenue</p>
          <p style={{ fontSize: 22, fontWeight: 700, color: "#111827" }}>+3,945 USD</p>
        </div>
        <span
          style={{
            backgroundColor: "#dcfce7",
            color: "#1a5c45",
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
  );
}
