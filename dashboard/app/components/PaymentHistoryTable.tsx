import { ArrowUpRight } from "lucide-react";

const payments = [
  {
    name: "Dribbble Design",
    change: "+18.67%",
    date: "16 Jun 2025",
    time: "10: 30 PM",
    amount: "89, 345. 23 USD",
    iconBg: "#ec4899",
    iconText: "D",
  },
  {
    name: "Google Pay",
    change: "+9.34%",
    date: "15 Jun 2025",
    time: "11: 45 PM",
    amount: "12, 345. 89 USD",
    iconBg: "#3b82f6",
    iconText: "G",
  },
  {
    name: "Amazon Shopping",
    change: "+12.23%",
    date: "14 Jun 2025",
    time: "10: 15 PM",
    amount: "32, 123. 67 USD",
    iconBg: "#f97316",
    iconText: "A",
  },
];

const colStyle: React.CSSProperties = {
  fontSize: 13,
  color: "#6b7280",
  padding: "12px 0",
  verticalAlign: "middle",
};

export default function PaymentHistoryTable() {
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
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
        <div>
          <p style={{ fontSize: 14, fontWeight: 600, color: "#111827" }}>Payment History</p>
          <p style={{ fontSize: 12, color: "#9ca3af", marginTop: 2 }}>Recent payments history</p>
        </div>
        <button style={{ background: "none", border: "none", cursor: "pointer", color: "#9ca3af" }}>
          <ArrowUpRight size={16} strokeWidth={1.8} />
        </button>
      </div>

      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ borderBottom: "1px solid #f3f4f6" }}>
            {["Name", "Date", "Time", "Status", "Amount"].map((h, i) => (
              <th
                key={h}
                style={{
                  fontSize: 12,
                  color: "#9ca3af",
                  fontWeight: 500,
                  textAlign: i === 4 ? "right" : "left",
                  paddingBottom: 10,
                }}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {payments.map((p, i) => (
            <tr key={i} style={{ borderBottom: i < payments.length - 1 ? "1px solid #f9fafb" : "none" }}>
              <td style={{ ...colStyle, paddingRight: 16 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: "50%",
                      backgroundColor: p.iconBg,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "white",
                      fontSize: 12,
                      fontWeight: 700,
                      flexShrink: 0,
                    }}
                  >
                    {p.iconText}
                  </div>
                  <div>
                    <p style={{ fontSize: 13, fontWeight: 600, color: "#111827" }}>{p.name}</p>
                    <p style={{ fontSize: 11, color: "#1a5c45", marginTop: 1 }}>{p.change}</p>
                  </div>
                </div>
              </td>
              <td style={colStyle}>{p.date}</td>
              <td style={colStyle}>{p.time}</td>
              <td style={colStyle}>
                <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <span
                    style={{
                      width: 7,
                      height: 7,
                      borderRadius: "50%",
                      backgroundColor: "#22c55e",
                      display: "inline-block",
                      flexShrink: 0,
                    }}
                  />
                  Successful
                </span>
              </td>
              <td style={{ ...colStyle, textAlign: "right", fontWeight: 600, color: "#111827" }}>
                {p.amount}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
