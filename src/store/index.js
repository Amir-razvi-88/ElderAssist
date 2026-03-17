import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import bookingsReducer from "./bookingSlice";
import helpersReducer from "./helperSlice";
import uiReducer from "./uiSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    bookings: bookingsReducer,
    helpers: helpersReducer,
    ui: uiReducer,
  },
});
