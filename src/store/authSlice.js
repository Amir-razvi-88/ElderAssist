import { createSlice } from "@reduxjs/toolkit";
import { DEFAULT_AUTH_PROFILES, MOCK_USERS } from "../data/mockData";

const cloneContacts = (contacts = []) => contacts.map((contact) => ({ ...contact }));

const cloneUser = (user) => ({
  ...user,
  emergencyContacts: cloneContacts(user.emergencyContacts),
});

const getBaseProfile = (role) => {
  const profile = DEFAULT_AUTH_PROFILES[role];
  return profile ? cloneUser(profile) : {};
};

const upsertUser = (users, user) => {
  const record = {
    id: user.id,
    name: user.name,
    role: user.role,
    email: user.email,
    phone: user.phone,
    status: "active",
    joinedDate: user.joinedDate ?? "2026-03-16",
  };

  const existingIndex = users.findIndex((item) => item.email === user.email);

  if (existingIndex >= 0) {
    users[existingIndex] = { ...users[existingIndex], ...record };
  } else {
    users.unshift(record);
  }
};

const initialState = {
  user: null,
  isAuthenticated: false,
  role: null,
  loading: false,
  error: null,
  users: MOCK_USERS.map((user) => ({ ...user })),
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginStart(state) {
      state.loading = true;
      state.error = null;
    },
    loginSuccess(state, action) {
      const { role, ...rest } = action.payload;
      const nextUser = {
        ...getBaseProfile(role),
        ...rest,
        role,
      };

      state.user = nextUser;
      state.role = role;
      state.isAuthenticated = true;
      state.loading = false;
      state.error = null;
      upsertUser(state.users, nextUser);
    },
    loginFailure(state, action) {
      state.loading = false;
      state.error = action.payload ?? "Unable to log in";
    },
    logout(state) {
      state.user = null;
      state.isAuthenticated = false;
      state.role = null;
      state.loading = false;
      state.error = null;
    },
    registerUser(state, action) {
      upsertUser(state.users, action.payload);
    },
    updateProfile(state, action) {
      if (!state.user) {
        return;
      }

      state.user = {
        ...state.user,
        ...action.payload,
      };
      upsertUser(state.users, state.user);
    },
    addEmergencyContact(state, action) {
      if (!state.user) {
        return;
      }

      const currentContacts = state.user.emergencyContacts ?? [];
      state.user.emergencyContacts = [...currentContacts, action.payload];
    },
    updateEmergencyContact(state, action) {
      if (!state.user?.emergencyContacts) {
        return;
      }

      state.user.emergencyContacts = state.user.emergencyContacts.map((contact) =>
        contact.id === action.payload.id ? { ...contact, ...action.payload.updates } : contact,
      );
    },
    removeEmergencyContact(state, action) {
      if (!state.user?.emergencyContacts) {
        return;
      }

      state.user.emergencyContacts = state.user.emergencyContacts.filter(
        (contact) => contact.id !== action.payload,
      );
    },
    toggleUserStatus(state, action) {
      const user = state.users.find((item) => item.id === action.payload);

      if (user) {
        user.status = user.status === "active" ? "suspended" : "active";
      }
    },
  },
});

export const {
  loginStart,
  loginSuccess,
  loginFailure,
  logout,
  registerUser,
  updateProfile,
  addEmergencyContact,
  updateEmergencyContact,
  removeEmergencyContact,
  toggleUserStatus,
} = authSlice.actions;

export default authSlice.reducer;
