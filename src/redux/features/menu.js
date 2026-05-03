import { createSlice } from "@reduxjs/toolkit";

const MenuSlice = createSlice({
  name: "menu",
  initialState: {
    value: false
  },
  reducers: {
    openMenu: (state) => {
      state.value = true;
    },
    closeMenu: (state) => {
      state.value = false;
    }
  }
});

export default MenuSlice.reducer;
export const { openMenu, closeMenu } = MenuSlice.actions;
