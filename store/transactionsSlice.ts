import { createSlice, createAsyncThunk, type PayloadAction } from "@reduxjs/toolkit";
import type { Transaction, FilterState } from "@/lib/types";
import * as api from "@/lib/actions";

interface TransactionsState {
  items: Transaction[];
  loading: boolean;
  error: string | null;
  filters: FilterState;
}

const initialState: TransactionsState = {
  items: [],
  loading: false,
  error: null,
  filters: {
    search: "",
    type: "all",
    category: "all",
    sortBy: "date",
    sortOrder: "desc",
    dateRange: "all",
  },
};

export const fetchTransactions = createAsyncThunk(
  "transactions/fetch",
  async () => {
    const data = await api.fetchTransactions();
    // Also load from localStorage if available
    const stored = typeof window !== "undefined" 
      ? localStorage.getItem("zorvyn_transactions") 
      : null;
    if (stored) {
      try {
        const parsed = JSON.parse(stored) as Transaction[];
        // merge: stored items override data items by id, add new ones
        const map = new Map<string, Transaction>();
        data.forEach((t) => map.set(t.id, t));
        parsed.forEach((t) => map.set(t.id, t));
        return Array.from(map.values());
      } catch {
        return data;
      }
    }
    return data;
  }
);

export const addTransaction = createAsyncThunk(
  "transactions/add",
  async (txn: Omit<Transaction, "id">) => {
    return await api.addTransaction(txn);
  }
);

export const updateTransaction = createAsyncThunk(
  "transactions/update",
  async (txn: Transaction) => {
    return await api.updateTransaction(txn);
  }
);

export const deleteTransaction = createAsyncThunk(
  "transactions/delete",
  async (id: string) => {
    return await api.deleteTransaction(id);
  }
);

function persistTransactions(items: Transaction[]) {
  if (typeof window !== "undefined") {
    localStorage.setItem("zorvyn_transactions", JSON.stringify(items));
  }
}

const transactionsSlice = createSlice({
  name: "transactions",
  initialState,
  reducers: {
    setFilter(state, action: PayloadAction<Partial<FilterState>>) {
      state.filters = { ...state.filters, ...action.payload };
    },
    resetFilters(state) {
      state.filters = initialState.filters;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTransactions.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTransactions.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchTransactions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to fetch transactions";
      })
      .addCase(addTransaction.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
        persistTransactions(state.items);
      })
      .addCase(updateTransaction.fulfilled, (state, action) => {
        const idx = state.items.findIndex((t) => t.id === action.payload.id);
        if (idx !== -1) state.items[idx] = action.payload;
        persistTransactions(state.items);
      })
      .addCase(deleteTransaction.fulfilled, (state, action) => {
        state.items = state.items.filter((t) => t.id !== action.payload);
        persistTransactions(state.items);
      });
  },
});

export const { setFilter, resetFilters } = transactionsSlice.actions;
export default transactionsSlice.reducer;
