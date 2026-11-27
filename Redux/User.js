import { createSlice } from "@reduxjs/toolkit";

const UserSlice = createSlice({
  name: "user",
  initialState: {
    value: null,
    User: [],
    UserCartData: [],
    Order: [],
  },
  reducers: {
    Userstatus: (state, action) => {
      state.value = action.payload?.status ?? null;
    },
    UserData: (state, action) => {
      if (!action.payload?.Details) {
        state.User = [];
      } else {
        state.User = [action.payload.Details];
      }
    },
    UserCart: (state, action) => {
      state.UserCartData = action.payload?.UserCartdata
        ? [action.payload.UserCartdata]
        : [];
    },
    UserOrder: (state, action) => {
      state.Order = action.payload?.data ? [action.payload.data] : [];
    },
    logoutUser: (state) => {
      state.value = null;
      state.User = [];
      state.UserCartData = [];
      state.Order = [];
    },
  },
});

export const { Userstatus, UserData, UserCart, UserOrder, logoutUser } =
  UserSlice.actions;
export default UserSlice.reducer;
