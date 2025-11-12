import cartReducer from "./Slices/CartSlice";
import { configureStore } from "@reduxjs/toolkit";
import categoryReducer from "./Slices/CategorySlice"
import searchReducer from "./Slices/SearchSlice"
const Store = configureStore({
  reducer: {
    cart: cartReducer,
    category: categoryReducer,
    search:searchReducer,
  },
});

export default Store;
