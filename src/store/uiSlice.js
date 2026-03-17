import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  sidebarOpen: false,
  sosTriggered: false,
  toasts: [],
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    toggleSidebar(state) {
      state.sidebarOpen = !state.sidebarOpen;
    },
    closeSidebar(state) {
      state.sidebarOpen = false;
    },
    addToast: {
      reducer(state, action) {
        state.toasts.push(action.payload);
      },
      prepare(payload) {
        return {
          payload: {
            id: nanoid(),
            duration: 3500,
            ...payload,
          },
        };
      },
    },
    removeToast(state, action) {
      state.toasts = state.toasts.filter((toast) => toast.id !== action.payload);
    },
    triggerSOS(state) {
      state.sosTriggered = true;
    },
    resetSOS(state) {
      state.sosTriggered = false;
    },
  },
});

export const { toggleSidebar, closeSidebar, addToast, removeToast, triggerSOS, resetSOS } =
  uiSlice.actions;

export default uiSlice.reducer;
