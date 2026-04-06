"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { addTransaction, updateTransaction } from "@/store/transactionsSlice";
import { closeAddModal, closeEditModal } from "@/store/uiSlice";
import type { Transaction } from "@/lib/types";
import * as Dialog from "@radix-ui/react-dialog";

const CATEGORIES = [
  "Salary",
  "Freelance",
  "Investments",
  "Housing",
  "Food & Dining",
  "Utilities",
  "Transportation",
  "Entertainment",
  "Health",
  "Shopping",
];

interface Props {
  mode: "add" | "edit";
  existingTransaction?: Transaction;
}

export default function TransactionModal({ mode, existingTransaction }: Props) {
  const dispatch = useAppDispatch();
  const darkMode = useAppSelector((s) => s.ui.darkMode);
  const [isOpen, setIsOpen] = useState(true);

  const [form, setForm] = useState({
    description: existingTransaction?.description || "",
    amount: existingTransaction?.amount.toString() || "",
    type: existingTransaction?.type || "expense",
    category: existingTransaction?.category || "Food & Dining",
    merchant: existingTransaction?.merchant || "",
    date: existingTransaction?.date || new Date().toISOString().split("T")[0],
  });

  const handleClose = () => {
    setIsOpen(false);
  };

  const handleRealClose = () => {
    if (mode === "add") dispatch(closeAddModal());
    else dispatch(closeEditModal());
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = parseFloat(form.amount);
    if (!form.description || isNaN(amount) || amount <= 0) return;

    if (mode === "add") {
      dispatch(
        addTransaction({
          description: form.description,
          amount,
          type: form.type,
          category: form.category,
          merchant: form.merchant || "Unknown",
          date: form.date,
        })
      );
    } else if (existingTransaction) {
      dispatch(
        updateTransaction({
          ...existingTransaction,
          description: form.description,
          amount,
          type: form.type,
          category: form.category,
          merchant: form.merchant,
          date: form.date,
        })
      );
    }
    handleClose();
  };

  const inputLabelStyle: React.CSSProperties = {
    fontSize: 10,
    fontWeight: 900,
    letterSpacing: "0.12em",
    textTransform: "uppercase",
    color: darkMode ? "rgba(255,255,255,0.52)" : "rgba(0,0,0,0.44)",
    marginBottom: 6,
    display: "block",
  };

  return (
    <Dialog.Root open={isOpen} onOpenChange={(o) => { if (!o) handleClose(); }}>
      <AnimatePresence onExitComplete={handleRealClose}>
        {isOpen && (
        <Dialog.Portal forceMount>
          <motion.div
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ zIndex: 100 }}
          >
            <Dialog.Overlay style={{ position: "fixed", inset: 0 }} onClick={handleClose} />
          </motion.div>
          <Dialog.Content asChild>
            <motion.div
              className="modal-card"
              initial={{ opacity: 0, y: 30, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.96 }}
              transition={{ type: "spring", damping: 24, stiffness: 300 }}
              style={{ position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', zIndex: 100 }}
            >
              {/* Header */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div>
              <span
                className="label-upper"
                style={{
                  color: "rgba(103, 232, 249, 0.76)",
                }}
              >
                {mode === "add" ? "New Transaction" : "Edit Transaction"}
              </span>
              <h2
                style={{
                  fontSize: 22,
                  fontWeight: 950,
                  letterSpacing: "-0.03em",
                  margin: "4px 0 0",
                }}
              >
                {mode === "add"
                  ? "Add Transaction"
                  : "Update Details"}
              </h2>
            </div>
            <button
              className="btn-glass"
              onClick={handleClose}
              style={{
                width: 38,
                height: 38,
                padding: 0,
                borderRadius: 12,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <X size={16} />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} style={{ display: "grid", gap: 16 }}>
            <div>
              <label style={inputLabelStyle}>Description</label>
              <input
                className="glass-input"
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                placeholder="e.g., Grocery Shopping"
                required
                id="txn-description"
              />
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 12,
              }}
            >
              <div>
                <label style={inputLabelStyle}>Amount ($)</label>
                <input
                  className="glass-input"
                  type="number"
                  step="0.01"
                  min="0.01"
                  value={form.amount}
                  onChange={(e) =>
                    setForm({ ...form, amount: e.target.value })
                  }
                  placeholder="0.00"
                  required
                  id="txn-amount"
                />
              </div>
              <div>
                <label style={inputLabelStyle}>Date</label>
                <input
                  className="glass-input"
                  type="date"
                  value={form.date}
                  onChange={(e) =>
                    setForm({ ...form, date: e.target.value })
                  }
                  required
                  id="txn-date"
                />
              </div>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 12,
              }}
            >
              <div>
                <label style={inputLabelStyle}>Type</label>
                <div style={{ display: "flex", gap: 8 }}>
                  {(["income", "expense"] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setForm({ ...form, type: t })}
                      className={`btn-glass ${
                        form.type === t ? "btn-primary" : ""
                      }`}
                      style={{
                        flex: 1,
                        textTransform: "capitalize",
                        fontSize: 12,
                      }}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label style={inputLabelStyle}>Category</label>
                <select
                  className="glass-input"
                  value={form.category}
                  onChange={(e) =>
                    setForm({ ...form, category: e.target.value })
                  }
                  id="txn-category"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label style={inputLabelStyle}>Merchant</label>
              <input
                className="glass-input"
                value={form.merchant}
                onChange={(e) =>
                  setForm({ ...form, merchant: e.target.value })
                }
                placeholder="e.g., Whole Foods"
                id="txn-merchant"
              />
            </div>

            <button
              type="submit"
              className="btn-glass btn-primary"
              style={{
                padding: "14px 20px",
                fontSize: 13,
                fontWeight: 900,
                borderRadius: 16,
                marginTop: 4,
              }}
              id="txn-submit"
            >
              {mode === "add" ? "Add Transaction" : "Save Changes"}
            </button>
          </form>
            </motion.div>
          </Dialog.Content>
        </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}
