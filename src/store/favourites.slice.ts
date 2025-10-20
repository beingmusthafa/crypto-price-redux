import { createSlice } from "@reduxjs/toolkit";

type FavouritesState = {
  favs: string[];
};

import type { PayloadAction } from "@reduxjs/toolkit";
import { clearPrices } from "./crypto-prices.slice";

const initialState: FavouritesState = {
  favs: [],
};

const favouritesSlice = createSlice({
  name: "favourites",
  initialState,
  reducers: {
    addFavourite: (state, action: PayloadAction<string>) => {
      state.favs.push(action.payload);
    },
    removeFavourite: (state, action: PayloadAction<string>) => {
      state.favs = state.favs.filter((el) => el !== action.payload);
    },
  },
  extraReducers: (builder) => {
    builder.addCase(clearPrices, (state) => {
      state.favs = [];
    });
  },
});

export const { addFavourite, removeFavourite } = favouritesSlice.actions;

export const favouritesReducer = favouritesSlice.reducer;
