"use client";
import {
  LayoutGrid,
  BarChart2,
  Wallet,
  LayoutTemplate,
  CreditCard,
  Mail,
  Clock,
  Settings,
  LogOut,
} from "lucide-react";

type NavItem = { icon: React.ElementType; active?: boolean };

const group1: NavItem[] = [{ icon: LayoutGrid, active: true }];
const group2: NavItem[] = [
  { icon: BarChart2 },
  { icon: Wallet },
  { icon: LayoutTemplate },
];
const group3: NavItem[] = [
  { icon: CreditCard },
  { icon: Mail },
  { icon: Clock },
];
const groupBottom: NavItem[] = [{ icon: Settings }, { icon: LogOut }];

function NavGroup({ items }: { items: NavItem[] }) {
  return (
    <div
      style={{
        backgroundColor: "white",
        borderRadius: 24,
        padding: "8px 0",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 4,
        boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
      }}
    >
      {items.map(({ icon: Icon, active }, i) => (
        <button
          key={i}
          style={{
            width: 48,
            height: 48,
            borderRadius: 14,
            border: "none",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: active ? "#1a5c45" : "transparent",
            color: active ? "white" : "#9ca3af",
            transition: "all 0.15s",
          }}
        >
          <Icon size={20} strokeWidth={1.8} />
        </button>
      ))}
    </div>
  );
}

export default function Sidebar() {
  return (
    <aside
      style={{
        width: 80,
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 12,
        paddingTop: 16,
        paddingBottom: 16,
        flexShrink: 0,
      }}
    >
      <NavGroup items={group1} />
      <NavGroup items={group2} />
      <NavGroup items={group3} />
      <div style={{ flex: 1 }} />
      <NavGroup items={groupBottom} />
    </aside>
  );
}
