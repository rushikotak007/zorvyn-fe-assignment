import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { UserRole } from "@/lib/types";

interface UIState {
  role: UserRole;
  activeTab: "dashboard" | "transactions" | "insights";
  darkMode: boolean;
  addModalOpen: boolean;
  editModalTransaction: string | null; // transaction id or null
}

const initialState: UIState = {
  role: "admin",
  activeTab: "dashboard",
  darkMode: true, // default to dark
  addModalOpen: false,
  editModalTransaction: null,
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    setRole(state, action: PayloadAction<UserRole>) {
      state.role = action.payload;
    },
    setActiveTab(state, action: PayloadAction<UIState["activeTab"]>) {
      state.activeTab = action.payload;
    },
    toggleDarkMode(state) {
      state.darkMode = !state.darkMode;
    },
    openAddModal(state) {
      state.addModalOpen = true;
    },
    closeAddModal(state) {
      state.addModalOpen = false;
    },
    openEditModal(state, action: PayloadAction<string>) {
      state.editModalTransaction = action.payload;
    },
    closeEditModal(state) {
      state.editModalTransaction = null;
    },
  },
});

export const {
  setRole,
  setActiveTab,
  toggleDarkMode,
  openAddModal,
  closeAddModal,
  openEditModal,
  closeEditModal,
} = uiSlice.actions;

export default uiSlice.reducer;
