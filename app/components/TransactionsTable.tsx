"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Filter,
  Plus,
  Pencil,
  Trash2,
  Download,
  ArrowUp,
  ArrowDown,
  X,
} from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  selectFilteredTransactions,
  selectCategories,
} from "@/store/selectors";
import { setFilter, resetFilters, deleteTransaction } from "@/store/transactionsSlice";
import { openAddModal, openEditModal } from "@/store/uiSlice";
import { formatCurrencyDecimal, formatDate } from "@/lib/utils";

export default function TransactionsTable() {
  const dispatch = useAppDispatch();
  const transactions = useAppSelector(selectFilteredTransactions);
  const categories = useAppSelector(selectCategories);
  const filters = useAppSelector((s) => s.transactions.filters);
  const role = useAppSelector((s) => s.ui.role);
  const darkMode = useAppSelector((s) => s.ui.darkMode);

  const handleExport = () => {
    const headers = ["Date", "Description", "Category", "Type", "Amount", "Merchant"];
    const rows = transactions.map((t) => [
      t.date,
      t.description,
      t.category,
      t.type,
      t.amount.toString(),
      t.merchant,
    ]);
    const csv = [headers, ...rows].map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "zorvyn_transactions.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const toggleSort = (field: "date" | "amount") => {
    if (filters.sortBy === field) {
      dispatch(
        setFilter({
          sortOrder: filters.sortOrder === "asc" ? "desc" : "asc",
        })
      );
    } else {
      dispatch(setFilter({ sortBy: field, sortOrder: "desc" }));
    }
  };

  const hasActiveFilters =
    filters.search ||
    filters.type !== "all" ||
    filters.category !== "all" ||
    filters.dateRange !== "all";

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="glass-panel"
      style={{ overflow: "hidden" }}
    >
      {/* Header */}
      <div
        style={{
          padding: "18px 20px 14px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 14,
          flexWrap: "wrap",
        }}
      >
        <div>
          <span className="label-upper">Transactions</span>
          <h3
            style={{
              fontSize: 18,
              fontWeight: 950,
              letterSpacing: "-0.03em",
              margin: "4px 0 0",
            }}
          >
            {transactions.length} Records
          </h3>
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {role === "admin" && (
            <button
              className="btn-glass btn-primary"
              onClick={() => dispatch(openAddModal())}
              id="add-transaction-btn"
              style={{ display: "inline-flex", alignItems: "center", gap: 7 }}
            >
              <Plus size={14} strokeWidth={2.4} />
              Add
            </button>
          )}
          <button
            className="btn-glass"
            onClick={handleExport}
            id="export-btn"
            style={{ display: "inline-flex", alignItems: "center", gap: 7 }}
          >
            <Download size={14} strokeWidth={2.4} />
            CSV
          </button>
        </div>
      </div>

      {/* Filters */}
      <div
        style={{
          padding: "0 20px 14px",
          display: "flex",
          gap: 10,
          flexWrap: "wrap",
          alignItems: "center",
        }}
      >
        {/* Search */}
        <div
          style={{
            position: "relative",
            flex: "1 1 200px",
            maxWidth: 320,
          }}
        >
          <Search
            size={14}
            style={{
              position: "absolute",
              left: 14,
              top: "50%",
              transform: "translateY(-50%)",
              opacity: 0.45,
            }}
          />
          <input
            className="glass-input"
            placeholder="Search transactions..."
            value={filters.search}
            onChange={(e) => dispatch(setFilter({ search: e.target.value }))}
            id="search-input"
            style={{ paddingLeft: 38 }}
          />
        </div>

        {/* Type filter */}
        <select
          className="glass-input"
          value={filters.type}
          onChange={(e) =>
            dispatch(
              setFilter({
                type: e.target.value as "all" | "income" | "expense",
              })
            )
          }
          id="type-filter"
          style={{ flex: "0 0 auto", width: "auto", minWidth: 130 }}
        >
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        {/* Category filter */}
        <select
          className="glass-input"
          value={filters.category}
          onChange={(e) => dispatch(setFilter({ category: e.target.value }))}
          id="category-filter"
          style={{ flex: "0 0 auto", width: "auto", minWidth: 150 }}
        >
          <option value="all">All Categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        {/* Date range filter */}
        <select
          className="glass-input"
          value={filters.dateRange}
          onChange={(e) =>
            dispatch(
              setFilter({
                dateRange: e.target.value as
                  | "all"
                  | "this-month"
                  | "last-month"
                  | "last-3-months",
              })
            )
          }
          id="date-range-filter"
          style={{ flex: "0 0 auto", width: "auto", minWidth: 160 }}
        >
          <option value="all">All Time</option>
          <option value="this-month">This Month</option>
          <option value="last-month">Last Month</option>
          <option value="last-3-months">Last 3 Months</option>
        </select>

        {hasActiveFilters && (
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="btn-glass"
            onClick={() => dispatch(resetFilters())}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              padding: "8px 12px",
            }}
          >
            <X size={13} strokeWidth={2.4} />
            Clear
          </motion.button>
        )}
      </div>

      {/* Table Header */}
      <div
        className="txn-row"
        style={{
          borderTop: darkMode
            ? "1px solid rgba(255,255,255,0.1)"
            : "1px solid rgba(0,0,0,0.06)",
          background: darkMode
            ? "rgba(255,255,255,0.03)"
            : "rgba(0,0,0,0.02)",
          fontWeight: 900,
          fontSize: 10,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          color: darkMode
            ? "rgba(255,255,255,0.52)"
            : "rgba(0,0,0,0.44)",
        }}
      >
        <div>Description</div>
        <div className="hide-mobile">Category</div>
        <button
          onClick={() => toggleSort("date")}
          className="hide-mobile-label"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 5,
            background: "none",
            border: "none",
            color: "inherit",
            font: "inherit",
            fontSize: "inherit",
            fontWeight: "inherit",
            letterSpacing: "inherit",
            textTransform: "inherit",
            cursor: "pointer",
            padding: 0,
          }}
        >
          Date
          {filters.sortBy === "date" &&
            (filters.sortOrder === "asc" ? (
              <ArrowUp size={10} />
            ) : (
              <ArrowDown size={10} />
            ))}
        </button>
        <button
          onClick={() => toggleSort("amount")}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 5,
            background: "none",
            border: "none",
            color: "inherit",
            font: "inherit",
            fontSize: "inherit",
            fontWeight: "inherit",
            letterSpacing: "inherit",
            textTransform: "inherit",
            cursor: "pointer",
            padding: 0,
            justifyContent: "flex-end",
          }}
        >
          Amount
          {filters.sortBy === "amount" &&
            (filters.sortOrder === "asc" ? (
              <ArrowUp size={10} />
            ) : (
              <ArrowDown size={10} />
            ))}
        </button>
        {role === "admin" && <div className="hide-mobile" />}
      </div>

      {/* Rows */}
      <div style={{ maxHeight: 480, overflow: "auto" }}>
        <AnimatePresence>
          {transactions.length === 0 ? (
            <div className="empty-state" style={{ margin: 20 }}>
              <Filter
                size={40}
                strokeWidth={1.5}
                style={{ opacity: 0.25, marginBottom: 16 }}
              />
              <div
                style={{ fontSize: 14, fontWeight: 800, marginBottom: 4 }}
              >
                No transactions found
              </div>
              <div className="text-muted" style={{ fontSize: 13 }}>
                Try adjusting your filters or search query
              </div>
            </div>
          ) : (
            transactions.map((txn, i) => (
              <motion.div
                key={txn.id}
                className="txn-row"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ delay: Math.min(i * 0.02, 0.3) }}
                layout
              >
                {/* Description + merchant */}
                <div style={{ minWidth: 0 }}>
                  <div
                    style={{
                      fontSize: 13,
                      fontWeight: 800,
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      color: darkMode ? "white" : "#0c1528",
                    }}
                  >
                    {txn.description}
                  </div>
                  <div
                    className="text-muted"
                    style={{
                      fontSize: 11,
                      fontWeight: 600,
                      marginTop: 2,
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "4px 8px",
                    }}
                  >
                    <span>{txn.merchant}</span>
                    <span className="hide-desktop" style={{ opacity: 0.8, color: darkMode ? "#38bdf8" : "#0284c7" }}>
                       • {formatDate(txn.date)}
                    </span>
                  </div>
                </div>

                {/* Category */}
                <div className="hide-mobile">
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 6,
                      padding: "4px 10px",
                      borderRadius: 999,
                      fontSize: 11,
                      fontWeight: 800,
                      background: darkMode
                        ? "rgba(255,255,255,0.06)"
                        : "rgba(0,0,0,0.04)",
                      border: darkMode
                        ? "1px solid rgba(255,255,255,0.08)"
                        : "1px solid rgba(0,0,0,0.04)",
                    }}
                  >
                    {txn.category}
                  </span>
                </div>

                {/* Date */}
                <div
                  className="text-secondary display-num hide-mobile"
                  style={{ fontSize: 12, fontWeight: 700 }}
                >
                  {formatDate(txn.date)}
                </div>

                {/* Amount + Actions */}
                <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6 }}>
                  <span
                    className={
                      txn.type === "income"
                        ? "badge-income"
                        : "badge-expense"
                    }
                  >
                    {txn.type === "income" ? "+" : "-"}
                    {formatCurrencyDecimal(txn.amount)}
                  </span>
                  
                  {role === "admin" && (
                    <div
                      className="hide-desktop"
                      style={{
                        display: "flex",
                        gap: 4,
                        marginTop: 4,
                      }}
                    >
                      <button
                        className="btn-glass"
                        onClick={() => dispatch(openEditModal(txn.id))}
                        style={{
                          padding: 6,
                          width: 28,
                          height: 28,
                          borderRadius: 8,
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <Pencil size={12} strokeWidth={2.4} />
                      </button>
                      <button
                        className="btn-glass btn-danger"
                        onClick={() => dispatch(deleteTransaction(txn.id))}
                        style={{
                          padding: 6,
                          width: 28,
                          height: 28,
                          borderRadius: 8,
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <Trash2 size={12} strokeWidth={2.4} />
                      </button>
                    </div>
                  )}
                </div>

                {/* Desktop Actions */}
                {role === "admin" && (
                  <div
                    className="hide-mobile"
                    style={{
                      display: "flex",
                      gap: 6,
                      justifyContent: "flex-end",
                    }}
                  >
                    <button
                      className="btn-glass"
                      onClick={() => dispatch(openEditModal(txn.id))}
                      style={{
                        padding: 8,
                        width: 32,
                        height: 32,
                        borderRadius: 10,
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                      title="Edit"
                    >
                      <Pencil size={14} strokeWidth={2.4} />
                    </button>
                    <button
                      className="btn-glass btn-danger"
                      onClick={() => dispatch(deleteTransaction(txn.id))}
                      style={{
                        padding: 8,
                        width: 32,
                        height: 32,
                        borderRadius: 10,
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                      title="Delete"
                    >
                      <Trash2 size={14} strokeWidth={2.4} />
                    </button>
                  </div>
                )}
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
