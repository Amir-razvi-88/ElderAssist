import { createSlice } from "@reduxjs/toolkit";
import { MOCK_HELPERS } from "../data/mockData";

const cloneHelper = (helper) => ({
  ...helper,
  services: [...helper.services],
  availabilitySchedule: [...helper.availabilitySchedule],
  reviews: helper.reviews.map((review) => ({ ...review })),
  ratingBreakdown: { ...helper.ratingBreakdown },
});

const helpers = MOCK_HELPERS.map(cloneHelper);

const initialState = {
  list: helpers,
  selected: helpers[0],
  isAvailable: helpers[0]?.available ?? true,
  earnings: helpers[0]?.earnings ?? 0,
};

const helperSlice = createSlice({
  name: "helpers",
  initialState,
  reducers: {
    toggleAvailability(state, action) {
      state.isAvailable = action.payload ?? !state.isAvailable;

      if (state.selected) {
        const helper = state.list.find((item) => item.id === state.selected.id);

        if (helper) {
          helper.available = state.isAvailable;
        }

        state.selected.available = state.isAvailable;
      }
    },
    setSelected(state, action) {
      const helper =
        typeof action.payload === "string"
          ? state.list.find((item) => item.id === action.payload || item.name === action.payload)
          : action.payload;

      if (helper) {
        state.selected = helper;
        state.earnings = helper.earnings ?? state.earnings;
        state.isAvailable = helper.available ?? state.isAvailable;
      }
    },
    setCurrentHelperByName(state, action) {
      const helper = state.list.find((item) => item.name === action.payload);

      if (helper) {
        state.selected = helper;
        state.earnings = helper.earnings ?? 0;
        state.isAvailable = helper.available ?? true;
      }
    },
    updateHelperProfile(state, action) {
      const helper = state.list.find((item) => item.id === action.payload.id);

      if (helper) {
        Object.assign(helper, action.payload.updates);
      }

      if (state.selected?.id === action.payload.id) {
        state.selected = {
          ...state.selected,
          ...action.payload.updates,
        };
      }
    },
    upsertHelper(state, action) {
      const helper = cloneHelper(action.payload);
      const existingIndex = state.list.findIndex((item) => item.email === helper.email);

      if (existingIndex >= 0) {
        state.list[existingIndex] = helper;
      } else {
        state.list.unshift(helper);
      }

      state.selected = helper;
      state.earnings = helper.earnings ?? 0;
      state.isAvailable = helper.available ?? true;
    },
    setEarnings(state, action) {
      state.earnings = action.payload;

      if (state.selected) {
        state.selected.earnings = action.payload;
      }
    },
  },
});

export const {
  toggleAvailability,
  setSelected,
  setCurrentHelperByName,
  updateHelperProfile,
  upsertHelper,
  setEarnings,
} = helperSlice.actions;

export default helperSlice.reducer;
