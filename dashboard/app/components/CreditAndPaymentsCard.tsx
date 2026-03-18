import { ArrowUpRight, CreditCard } from "lucide-react";
import Image from "next/image";

// Real person photos from randomuser.me (stable seed URLs)
const avatars = [
  "https://randomuser.me/api/portraits/men/32.jpg",
  "https://randomuser.me/api/portraits/men/44.jpg",
  "https://randomuser.me/api/portraits/men/67.jpg",
  "https://randomuser.me/api/portraits/men/52.jpg",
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
      {/* ── Amount of credit ── */}
      <div>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
          <div
            style={{
              width: 44,
              height: 44,
              backgroundColor: "#f3f4f6",
              borderRadius: 12,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#6b7280",
              flexShrink: 0,
            }}
          >
            <CreditCard size={20} strokeWidth={1.7} />
          </div>
          <div>
            <p style={{ fontSize: 15, fontWeight: 700, color: "#111827" }}>Amount of credit</p>
            <p style={{ fontSize: 12, color: "#9ca3af", marginTop: 2 }}>Total refund amount with fee</p>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <p style={{ fontSize: 30, fontWeight: 800, color: "#111827", letterSpacing: "-1px", lineHeight: 1 }}>
            $8,945<span style={{ fontSize: 22, fontWeight: 700 }}>.89</span>
          </p>
          <span
            style={{
              backgroundColor: "#1a5c45",
              color: "white",
              fontSize: 12,
              fontWeight: 600,
              padding: "5px 12px",
              borderRadius: 999,
              letterSpacing: "0.2px",
            }}
          >
            +12.8%
          </span>
        </div>
      </div>

      {/* Divider */}
      <div style={{ height: 1, backgroundColor: "#f0f0f0" }} />

      {/* ── Mandatory Payments ── */}
      <div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            marginBottom: 16,
          }}
        >
          <div>
            <p style={{ fontSize: 15, fontWeight: 700, color: "#111827" }}>Mandatory Payments</p>
            <p style={{ fontSize: 12, color: "#9ca3af", marginTop: 2 }}>Recent payments</p>
          </div>
          <button
            style={{
              width: 34,
              height: 34,
              borderRadius: "50%",
              backgroundColor: "#f3f4f6",
              border: "none",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#6b7280",
              flexShrink: 0,
            }}
          >
            <ArrowUpRight size={15} strokeWidth={1.8} />
          </button>
        </div>

        {/* Avatar row with real photos */}
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          {avatars.map((src, i) => (
            <div
              key={i}
              style={{
                width: 44,
                height: 44,
                borderRadius: "50%",
                overflow: "hidden",
                border: "2.5px solid white",
                boxShadow: "0 1px 4px rgba(0,0,0,0.12)",
                flexShrink: 0,
                position: "relative",
              }}
            >
              <Image
                src={src}
                alt={`Person ${i + 1}`}
                width={44}
                height={44}
                style={{ objectFit: "cover", width: "100%", height: "100%" }}
                unoptimized
              />
            </div>
          ))}
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: "50%",
              backgroundColor: "#1a5c45",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "white",
              fontSize: 13,
              fontWeight: 700,
              flexShrink: 0,
              boxShadow: "0 1px 4px rgba(0,0,0,0.12)",
            }}
          >
            +2
          </div>
        </div>
      </div>
    </div>
  );
}
