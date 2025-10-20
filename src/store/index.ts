import { configureStore } from "@reduxjs/toolkit";
import { cryptoPricesReducer } from "./crypto-prices.slice";
import { favouritesReducer } from "./favourites.slice";

export const store = configureStore({
  reducer: {
    cryptoPrices: cryptoPricesReducer,
    favourites: favouritesReducer,
  },
});
