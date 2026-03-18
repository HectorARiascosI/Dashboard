import { Search, Bell, ChevronDown } from "lucide-react";

const navLinks = ["Dashboard", "Reports", "Documents", "History", "Contacts"];

function QuixoticLogo() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <div
        style={{
          width: 34,
          height: 34,
          borderRadius: "50%",
          backgroundColor: "#1a5c45",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <circle cx="10" cy="10" r="7" stroke="white" strokeWidth="2.2"/>
          <path d="M15 15l5 5" stroke="white" strokeWidth="2.2" strokeLinecap="round"/>
          <path d="M10 7v6M7 10h6" stroke="white" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      </div>
      <span style={{ fontWeight: 700, fontSize: 16, color: "#111827", letterSpacing: "-0.3px" }}>
        Quixotic
      </span>
    </div>
  );
}

export default function Navbar() {
  return (
    <header
      style={{
        backgroundColor: "white",
        borderRadius: 16,
        padding: "12px 24px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
      }}
    >
      {/* Logo */}
      <div style={{ minWidth: 140 }}>
        <QuixoticLogo />
      </div>

      {/* Nav */}
      <nav style={{ display: "flex", alignItems: "center", gap: 4 }}>
        {navLinks.map((link) => (
          <button
            key={link}
            style={{
              padding: "8px 16px",
              borderRadius: 999,
              border: "none",
              cursor: "pointer",
              fontSize: 14,
              fontWeight: link === "Dashboard" ? 600 : 500,
              backgroundColor: link === "Dashboard" ? "#f3f4f6" : "transparent",
              color: link === "Dashboard" ? "#111827" : "#6b7280",
              fontFamily: "inherit",
              transition: "all 0.15s",
            }}
          >
            {link}
          </button>
        ))}
      </nav>

      {/* Right */}
      <div style={{ display: "flex", alignItems: "center", gap: 16, minWidth: 140, justifyContent: "flex-end" }}>
        <button style={{ background: "none", border: "none", cursor: "pointer", color: "#9ca3af", display: "flex" }}>
          <Search size={18} strokeWidth={1.8} />
        </button>
        <button style={{ background: "none", border: "none", cursor: "pointer", color: "#9ca3af", display: "flex" }}>
          <Bell size={18} strokeWidth={1.8} />
        </button>
        <button style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 4 }}>
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: "50%",
              backgroundColor: "#f59e0b",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "white",
              fontWeight: 700,
              fontSize: 13,
            }}
          >
            S
          </div>
          <ChevronDown size={13} color="#9ca3af" />
        </button>
      </div>
    </header>
  );
}
