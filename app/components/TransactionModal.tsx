"use client";

import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { motion } from "framer-motion";
import { X, Plus, Save } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { addTransaction, updateTransaction } from "@/store/transactionsSlice";
import { closeAddModal, closeEditModal } from "@/store/uiSlice";
import type { Transaction, TransactionType } from "@/lib/types";

interface TransactionModalProps {
  mode: "add" | "edit";
  existingTransaction?: Transaction;
}

const CATEGORIES = [
  "Food",
  "Transport",
  "Entertainment",
  "Shopping",
  "Bills",
  "Income",
  "Health",
  "Education",
  "Other",
];

export default function TransactionModal({ mode, existingTransaction }: TransactionModalProps) {
  const dispatch = useAppDispatch();
  const darkMode = useAppSelector((s) => s.ui.darkMode);

  // Initialize state directly from props if possible
  const [form, setForm] = useState<Omit<Transaction, "id">>(() => {
    if (mode === "edit" && existingTransaction) {
      return {
        description: existingTransaction.description,
        amount: existingTransaction.amount,
        category: existingTransaction.category,
        type: existingTransaction.type,
        date: existingTransaction.date,
        merchant: existingTransaction.merchant,
      };
    }
    return {
      description: "",
      amount: 0,
      category: CATEGORIES[0],
      type: "expense",
      date: new Date().toISOString().split("T")[0],
      merchant: "",
    };
  });

  const handleClose = () => {
    if (mode === "add") dispatch(closeAddModal());
    else dispatch(closeEditModal());
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === "add") {
      const newTransaction: Transaction = {
        ...form,
        id: Math.random().toString(36).substr(2, 9),
      };
      dispatch(addTransaction(newTransaction));
    } else if (existingTransaction) {
      dispatch(updateTransaction({ ...form, id: existingTransaction.id }));
    }
    handleClose();
  };

  const inputLabelStyle = {
    fontSize: 11,
    fontWeight: 900,
    textTransform: "uppercase" as const,
    letterSpacing: "0.06em",
    marginBottom: 8,
    display: "block",
    color: darkMode ? "rgba(255,255,255,0.45)" : "rgba(0,0,0,0.45)",
  };

  return (
    <Dialog.Root open onOpenChange={(o) => !o && handleClose()}>
      <Dialog.Portal>
        <Dialog.Overlay asChild>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="modal-overlay"
          />
        </Dialog.Overlay>
        <div className="modal-container">
          <Dialog.Content asChild>
            <motion.div
              className="modal-card"
              initial={{ opacity: 0, y: 30, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
                <div>
                  <Dialog.Title style={{ fontSize: 18, fontWeight: 950, letterSpacing: "-0.03em", margin: 0 }}>
                    {mode === "add" ? "New Transaction" : "Edit Transaction"}
                  </Dialog.Title>
                  <Dialog.Description style={{ display: "none" }}>
                    Fill in the details for this transaction.
                  </Dialog.Description>
                </div>
                <button
                  className="btn-glass"
                  onClick={handleClose}
                  aria-label="Close"
                  style={{ width: 36, height: 36, borderRadius: 10, padding: 0, display: "flex", alignItems: "center", justifyContent: "center" }}
                >
                  <X size={14} strokeWidth={2.4} />
                </button>
              </div>

              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                <div>
                  <label style={inputLabelStyle}>Description</label>
                  <input
                    className="glass-input"
                    required
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    placeholder="e.g., Grocery Shopping"
                    id="txn-desc"
                  />
                </div>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                    gap: 16,
                  }}
                >
                <div>
                  <label style={inputLabelStyle}>Amount ($)</label>
                  <input
                    className="glass-input"
                    type="number"
                    step="0.01"
                    required
                    value={form.amount}
                    onChange={(e) => setForm({ ...form, amount: parseFloat(e.target.value) })}
                    placeholder="0.00"
                    id="txn-amount"
                  />
                </div>
                <div>
                  <label style={inputLabelStyle}>Type</label>
                  <select
                    className="glass-input"
                    value={form.type}
                    onChange={(e) => setForm({ ...form, type: e.target.value as TransactionType })}
                    id="txn-type"
                  >
                    <option value="expense">Expense</option>
                    <option value="income">Income</option>
                  </select>
                </div>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                  gap: 16,
                }}
              >
                <div>
                  <label style={inputLabelStyle}>Date</label>
                  <input
                    className="glass-input"
                    type="date"
                    required
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    id="txn-date"
                  />
                </div>
                <div>
                  <label style={inputLabelStyle}>Category</label>
                  <select
                    className="glass-input"
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    id="txn-cat"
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
                  onChange={(e) => setForm({ ...form, merchant: e.target.value })}
                  placeholder="e.g., Whole Foods"
                  id="txn-merchant"
                />
              </div>

              <button
                type="submit"
                className="btn-glass btn-primary"
                style={{
                  padding: "16px 20px",
                  fontSize: 13,
                  fontWeight: 900,
                  borderRadius: 16,
                  marginTop: 10,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                }}
                id="txn-submit"
              >
                {mode === "add" ? (
                  <>
                    <Plus size={16} strokeWidth={2.4} /> Add Transaction
                  </>
                ) : (
                  <>
                    <Save size={16} strokeWidth={2.4} /> Save Changes
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </Dialog.Content>
        </div>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
