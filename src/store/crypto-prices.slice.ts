import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

type CryptoPrices = { key: string; price: number }[];

const initialState: { prices: CryptoPrices; error: string } = {
  prices: [],
  error: "",
};

export const fetchPrices = createAsyncThunk("prices/fetchPrices", async () => {
  const response = await fetch("http://localhost:4000/prices").then((res) =>
    res.json()
  );
  return response.prices as CryptoPrices;
});

const cryptoPricesSlice = createSlice({
  name: "cryptoPrices",
  initialState,
  reducers: {
    clearPrices: (state) => {
      state.prices = [];
      state.error = "";
    },
    addPrices: (state, action) => {
      state.prices = [...state.prices, ...action.payload];
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchPrices.fulfilled, (state, action) => {
      state.prices = [...state.prices, ...action.payload];
      state.error = "";
    });

    builder.addCase(fetchPrices.rejected, (state) => {
      state.error = "Error while fetching prices";
    });
  },
});

export const { clearPrices, addPrices } = cryptoPricesSlice.actions;

export const cryptoPricesReducer = cryptoPricesSlice.reducer;
