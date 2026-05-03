import { configureStore } from "@reduxjs/toolkit";
import menu from "./features/menu.js";

export const store = configureStore({
  reducer: {
    menu
  }
});
