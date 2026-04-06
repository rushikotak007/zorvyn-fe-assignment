"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { useAppSelector } from "@/store/hooks";
import { selectCategoryBreakdown } from "@/store/selectors";
import { formatCurrency } from "@/lib/utils";


export default function SpendingPieChart() {
  const categoryData = useAppSelector(selectCategoryBreakdown);
  const darkMode = useAppSelector((s) => s.ui.darkMode);
  const [activeIndex, setActiveIndex] = useState<number>(-1);

  const onPieEnter = useCallback((_: unknown, index: number) => {
    setActiveIndex(index);
  }, []);

  const onPieLeave = useCallback(() => {
    setActiveIndex(-1);
  }, []);

  const activeCategory = activeIndex >= 0 ? categoryData[activeIndex] : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="glass-panel"
      style={{ padding: 20 }}
    >
      <div style={{ marginBottom: 16 }}>
        <span className="label-upper">Spending Breakdown</span>
        <h3
          className="display-num"
          style={{
            fontSize: 20,
            fontWeight: 950,
            letterSpacing: "-0.03em",
            margin: "6px 0 0",
            color: darkMode ? "white" : "#0c1528",
          }}
        >
          By Category
        </h3>
      </div>

      <div style={{ width: "100%", height: 280, position: "relative" }}>
        {/* Animated Center Text over Recharts */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            pointerEvents: "none",
            textAlign: "center",
            width: 140,
            zIndex: 10,
          }}
        >
          <AnimatePresence mode="wait">
            {activeCategory ? (
              <motion.div
                key="active"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.15 }}
              >
                <div
                  style={{
                    fontSize: 14,
                    fontWeight: 900,
                    color: darkMode ? "rgba(255,255,255,0.92)" : "rgba(0,0,0,0.85)",
                    marginBottom: 2,
                    fontFamily: "'Space Grotesk', sans-serif",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {activeCategory.category}
                </div>
                <div
                  className="display-num"
                  style={{
                    fontSize: 20,
                    fontWeight: 950,
                    color: darkMode ? "rgba(255,255,255,0.72)" : "rgba(0,0,0,0.7)",
                    letterSpacing: "-0.03em",
                    marginBottom: 2,
                  }}
                >
                  {formatCurrency(activeCategory.amount)}
                </div>
                <div
                  style={{
                    fontSize: 11,
                    fontWeight: 800,
                    letterSpacing: "0.1em",
                    color: darkMode ? "rgba(255,255,255,0.48)" : "rgba(0,0,0,0.5)",
                  }}
                >
                  {(activeCategory.percentage || 0).toFixed(1)}%
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="inactive"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.2 }}
                style={{
                  color: darkMode ? "rgba(255,255,255,0.5)" : "rgba(0,0,0,0.4)",
                  fontSize: 10,
                  fontWeight: 900,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                }}
              >
                HOVER A<br />SEGMENT
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={categoryData}
              cx="50%"
              cy="50%"
              innerRadius={65}
              outerRadius={100}
              cornerRadius={5}
              paddingAngle={3}
              dataKey="amount"
              nameKey="category"
              onMouseEnter={onPieEnter}
              onMouseLeave={onPieLeave}
              stroke="none"
            >
              {categoryData.map((entry, index) => {
                const isActive = activeIndex === index;
                const isMuted = activeIndex !== -1 && !isActive;
                return (
                  <Cell
                    key={`cell-${index}`}
                    fill={entry.color}
                    opacity={isMuted ? 0.35 : 1}
                    style={{
                      transition: "all 400ms cubic-bezier(0.175, 0.885, 0.32, 1.275)",
                      cursor: "pointer",
                      transformBox: "view-box",
                      transformOrigin: "50% 50%",
                      transform: isActive ? "scale(1.06)" : "scale(1)",
                      filter: isActive
                        ? `drop-shadow(0px 0px 16px ${entry.color}88)`
                        : "drop-shadow(0px 0px 0px transparent)",
                    }}
                  />
                );
              })}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Category Legend */}
      <AnimatePresence>
        <motion.div
          layout
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))",
            gap: 8,
            marginTop: 4,
          }}
        >
          {categoryData.map((cat, i) => (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.04 }}
              onMouseEnter={() => setActiveIndex(i)}
              onMouseLeave={() => setActiveIndex(-1)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                padding: "8px 10px",
                borderRadius: 12,
                cursor: "pointer",
                background:
                  activeIndex === i
                    ? darkMode
                      ? "rgba(255,255,255,0.06)"
                      : "rgba(0,0,0,0.04)"
                    : "transparent",
                transition: "background 200ms ease",
                border:
                  activeIndex === i
                    ? `1px solid ${cat.color}33`
                    : "1px solid transparent",
              }}
            >
              <span
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: 4,
                  background: cat.color,
                  boxShadow:
                    activeIndex === i ? `0 0 10px ${cat.color}55` : "none",
                  transition: "box-shadow 200ms ease",
                  flexShrink: 0,
                }}
              />
              <div style={{ minWidth: 0 }}>
                <div
                  style={{
                    fontSize: 11,
                    fontWeight: 800,
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {cat.category}
                </div>
                <div
                  className="text-muted display-num"
                  style={{ fontSize: 10, fontWeight: 700 }}
                >
                  {cat.percentage.toFixed(1)}%
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}
