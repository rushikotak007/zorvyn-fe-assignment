"use client";

import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setRole, setActiveTab, toggleDarkMode } from "@/store/uiSlice";
import { motion, AnimatePresence } from "framer-motion";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import {
  LayoutDashboard,
  Receipt,
  Lightbulb,
  Sun,
  Moon,
  Shield,
  Eye,
  ChevronDown,
} from "lucide-react";
import { useState, useEffect } from "react";
import type { UserRole } from "@/lib/types";

const tabs = [
  { key: "dashboard" as const, label: "Dashboard", icon: LayoutDashboard },
  { key: "transactions" as const, label: "Transactions", icon: Receipt },
  { key: "insights" as const, label: "Insights", icon: Lightbulb },
];

export default function Header() {
  const dispatch = useAppDispatch();
  const { role, activeTab, darkMode } = useAppSelector((s) => s.ui);
  const [roleOpen, setRoleOpen] = useState(false);

  useEffect(() => {
    document.body.className = darkMode ? "dark" : "light";
  }, [darkMode]);

  // Note: we can remove the mousedown listener because Radix handles click outside.

  const handleRole = (r: UserRole) => {
    dispatch(setRole(r));
    setRoleOpen(false);
  };

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        padding: "12px 24px",
        display: "flex",
        alignItems: "center",
        gap: 14,
        flexWrap: "wrap",
        borderBottom: darkMode
          ? "1px solid rgba(255,255,255,0.08)"
          : "1px solid rgba(0,0,0,0.05)",
        background: darkMode
          ? "rgba(5, 7, 19, 0.72)"
          : "rgba(255, 255, 255, 0.72)",
        backdropFilter: "blur(18px)",
      }}
    >
      {/* Brand */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, flex: "0 0 auto" }}>
        <div
          style={{
            width: 40,
            height: 40,
            borderRadius: 16,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background:
              "linear-gradient(135deg, rgba(56, 189, 248, 0.22), rgba(16, 185, 129, 0.18), rgba(245, 158, 11, 0.12)), rgba(255,255,255,0.06)",
            border: "1px solid rgba(255,255,255,0.16)",
            boxShadow: "0 18px 60px rgba(0,0,0,0.35)",
            fontWeight: 950,
            fontSize: 16,
            letterSpacing: "-0.02em",
            color: darkMode ? "rgba(255,255,255,0.96)" : "#0c1528",
          }}
        >
          Z
        </div>
        <div>
          <div
            style={{
              fontSize: 11,
              fontWeight: 950,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              lineHeight: 1.1,
            }}
          >
            Zorvyn Finance Dashboard
          </div>
          <div
            className="text-muted"
            style={{ fontSize: 11, marginTop: 2, fontWeight: 600 }}
          >
            by Rushi Kotak
          </div>
        </div>
      </div>

      {/* Tab Nav */}
      <nav className="tab-nav" style={{ marginLeft: "auto" }}>
        {tabs.map((tab) => (
          <button
            key={tab.key}
            className={`tab-btn ${activeTab === tab.key ? "active" : ""}`}
            onClick={() => dispatch(setActiveTab(tab.key))}
            id={`nav-${tab.key}`}
            style={{ display: "inline-flex", alignItems: "center", gap: 7, position: "relative" }}
          >
            {activeTab === tab.key && (
              <motion.span
                layoutId="activeTab"
                style={{
                  position: "absolute",
                  inset: 0,
                  borderRadius: 12,
                  background: darkMode
                    ? "linear-gradient(135deg, rgba(56, 189, 248, 0.2), rgba(16, 185, 129, 0.16))"
                    : "linear-gradient(135deg, rgba(56, 189, 248, 0.12), rgba(16, 185, 129, 0.08))",
                  border: darkMode
                    ? "1px solid rgba(56, 189, 248, 0.24)"
                    : "1px solid rgba(56, 189, 248, 0.18)",
                  boxShadow: darkMode
                    ? "0 8px 24px rgba(0, 0, 0, 0.2)"
                    : "0 8px 24px rgba(0, 0, 0, 0.06)",
                  zIndex: -1,
                }}
                transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
              />
            )}
            <tab.icon size={14} strokeWidth={2.2} style={{ zIndex: 1 }} />
            <span className="hide-mobile-label" style={{ zIndex: 1 }}>{tab.label}</span>
          </button>
        ))}
      </nav>

      {/* Right Controls */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          marginLeft: 8,
        }}
      >
        {/* Role Selector */}
        <DropdownMenu.Root open={roleOpen} onOpenChange={setRoleOpen}>
          <DropdownMenu.Trigger asChild>
            <button
              className="btn-glass"
              id="role-selector"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                borderColor:
                  role === "admin"
                    ? "rgba(103, 232, 249, 0.34)"
                    : "rgba(255,255,255,0.16)",
                background:
                  role === "admin"
                    ? "linear-gradient(135deg, rgba(34, 211, 238, 0.14), rgba(56, 189, 248, 0.08))"
                    : undefined,
              }}
            >
              {role === "admin" ? (
                <Shield size={14} strokeWidth={2.2} />
              ) : (
                <Eye size={14} strokeWidth={2.2} />
              )}
              {role === "admin" ? "Admin" : "Viewer"}
              <ChevronDown
                size={12}
                style={{
                  transition: "transform 200ms ease",
                  transform: roleOpen ? "rotate(180deg)" : "rotate(0deg)",
                }}
              />
            </button>
          </DropdownMenu.Trigger>
          <AnimatePresence>
            {roleOpen && (
              <DropdownMenu.Portal forceMount>
                <DropdownMenu.Content asChild align="end" sideOffset={6}>
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    style={{
                      minWidth: 160,
                      borderRadius: 16,
                      border: darkMode
                        ? "1px solid rgba(255,255,255,0.14)"
                        : "1px solid rgba(0,0,0,0.08)",
                      background: darkMode
                        ? "rgba(6, 11, 24, 0.96)"
                        : "rgba(255,255,255,0.98)",
                      backdropFilter: "blur(16px)",
                      boxShadow: "0 24px 80px rgba(0,0,0,0.45)",
                      padding: 6,
                      zIndex: 100,
                    }}
                  >
                    {(["admin", "viewer"] as const).map((r) => (
                      <DropdownMenu.Item asChild key={r} onSelect={(e: Event) => {
                        e.preventDefault();
                        handleRole(r);
                      }}>
                        <button
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 10,
                            width: "100%",
                            padding: "10px 14px",
                            border: "none",
                            borderRadius: 12,
                            background:
                              role === r
                                ? darkMode
                                  ? "rgba(56, 189, 248, 0.12)"
                                  : "rgba(56, 189, 248, 0.08)"
                                : "transparent",
                            color: darkMode ? "rgba(255,255,255,0.92)" : "#0c1528",
                            fontSize: 13,
                            fontWeight: 800,
                            cursor: "pointer",
                            fontFamily: "inherit",
                            transition: "background 140ms ease",
                            textTransform: "capitalize",
                          }}
                        >
                          {r === "admin" ? (
                            <Shield size={14} />
                          ) : (
                            <Eye size={14} />
                          )}
                          {r}
                          {role === r && (
                            <span
                              style={{
                                marginLeft: "auto",
                                width: 6,
                                height: 6,
                                borderRadius: 999,
                                background: "#38bdf8",
                              }}
                            />
                          )}
                        </button>
                      </DropdownMenu.Item>
                    ))}
                  </motion.div>
                </DropdownMenu.Content>
              </DropdownMenu.Portal>
            )}
          </AnimatePresence>
        </DropdownMenu.Root>

        {/* Dark Mode Toggle */}
        <motion.button
          className="btn-glass"
          onClick={() => dispatch(toggleDarkMode())}
          id="dark-mode-toggle"
          whileTap={{ scale: 0.92 }}
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: 40,
            height: 40,
            padding: 0,
          }}
        >
          {darkMode ? (
            <Sun size={16} strokeWidth={2.4} />
          ) : (
            <Moon size={16} strokeWidth={2.4} />
          )}
        </motion.button>
      </div>
    </header>
  );
}
