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
        borderRadius: 28,
        paddingTop: 10,
        paddingBottom: 10,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 2,
        boxShadow: "0 2px 8px rgba(0,0,0,0.07)",
        width: 64,
      }}
    >
      {items.map(({ icon: Icon, active }, i) => (
        <button
          key={i}
          style={{
            width: 44,
            height: 44,
            borderRadius: 14,
            border: "none",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: active ? "#1a5c45" : "transparent",
            color: active ? "white" : "#b0b8c1",
            transition: "all 0.15s",
          }}
        >
          <Icon size={19} strokeWidth={1.7} />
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
        gap: 10,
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
