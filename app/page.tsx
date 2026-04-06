"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import type { Transaction } from "@/lib/types";
import { fetchTransactions } from "@/store/transactionsSlice";
import { Loader2 } from "lucide-react";

import Header from "./components/Header";
import SummaryCards from "./components/SummaryCards";
import BalanceTrendChart from "./components/BalanceTrendChart";
import SpendingPieChart from "./components/SpendingPieChart";
import TransactionsTable from "./components/TransactionsTable";
import InsightsSection from "./components/InsightsSection";
import TransactionModal from "./components/TransactionModal";

export default function Home() {
  const dispatch = useAppDispatch();
  const { loading, error, items } = useAppSelector((s) => s.transactions);
  const { activeTab, addModalOpen, editModalTransaction } = useAppSelector(
    (s) => s.ui
  );

  useEffect(() => {
    dispatch(fetchTransactions());
  }, [dispatch]);

  const editTransaction = items.find((t: Transaction) => t.id === editModalTransaction);

  return (
    <>
      <Header />
      <main
        style={{
          maxWidth: 1400,
          margin: "0 auto",
          padding: "24px",
          display: "flex",
          flexDirection: "column",
          gap: 24,
        }}
      >
        {loading && items.length === 0 ? (
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              minHeight: 400,
            }}
          >
            <Loader2 size={32} className="animate-spin text-muted" />
          </div>
        ) : error ? (
          <div
            className="empty-state"
            style={{ borderColor: "rgba(244, 63, 94, 0.4)" }}
          >
            <h3 style={{ color: "#f43f5e", marginBottom: 8 }}>Error</h3>
            <p className="text-muted">{error}</p>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            {activeTab === "dashboard" && (
              <motion.div
                key="dashboard"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
                style={{ display: "flex", flexDirection: "column", gap: 24 }}
              >
                <SummaryCards />
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))",
                    gap: 24,
                  }}
                >
                  <BalanceTrendChart />
                  <SpendingPieChart />
                </div>
              </motion.div>
            )}

            {activeTab === "transactions" && (
              <motion.div
                key="transactions"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
              >
                <TransactionsTable />
              </motion.div>
            )}

            {activeTab === "insights" && (
              <motion.div
                key="insights"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
              >
                <InsightsSection />
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </main>

      {/* Modals */}
      {addModalOpen && <TransactionModal mode="add" />}
      {editModalTransaction && editTransaction && (
        <TransactionModal mode="edit" existingTransaction={editTransaction} />
      )}
    </>
  );
}
