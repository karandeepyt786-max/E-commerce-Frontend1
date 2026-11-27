import { createSlice } from "@reduxjs/toolkit";

const AdminSlice = createSlice({
  name: "Admin",
  initialState: {
    value: null,
    Admin: [],
    SingleProduct: {},
  },
  reducers: {
    AdminStatus: (state, action) => {
      state.value = action.payload?.status ?? null;
    },
    AdminData: (state, action) => {
      if (!action.payload?.Details) {
        state.Admin = [];
      } else {
        state.Admin = [action.payload.Details];
      }
    },
    setSingleProduct: (state, action) => {
      state.SingleProduct = action.payload?.Product || {};
    },
    logoutAdmin: (state) => {
      state.value = null;
      state.Admin = [];
      state.SingleProduct = {};
    },
  },
});

export const { AdminStatus, AdminData, setSingleProduct, logoutAdmin } =
  AdminSlice.actions;
export default AdminSlice.reducer;
