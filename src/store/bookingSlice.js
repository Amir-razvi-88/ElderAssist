import { createSlice } from "@reduxjs/toolkit";
import { MOCK_BOOKINGS } from "../data/mockData";

const initialState = {
  list: MOCK_BOOKINGS.map((booking) => ({ ...booking })),
  filter: "all",
};

const bookingSlice = createSlice({
  name: "bookings",
  initialState,
  reducers: {
    setFilter(state, action) {
      state.filter = action.payload;
    },
    addBooking(state, action) {
      state.list.unshift(action.payload);
    },
    updateBookingStatus(state, action) {
      const booking = state.list.find((item) => item.id === action.payload.id);

      if (booking) {
        Object.assign(booking, action.payload.updates);
      }
    },
    addReview(state, action) {
      const booking = state.list.find((item) => item.id === action.payload.id);

      if (booking) {
        booking.rating = action.payload.rating;
        booking.review = action.payload.review;
      }
    },
  },
});

export const { setFilter, addBooking, updateBookingStatus, addReview } = bookingSlice.actions;

export default bookingSlice.reducer;
