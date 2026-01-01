import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  prices: {
    ethereum: [
      { month: "Jan", value: 1200 },
      { month: "Feb", value: 1400 },
      { month: "Mar", value: 1350 },
      { month: "Apr", value: 1600 },
      { month: "May", value: 1550 },
      { month: "Jun", value: 1700 },
    ],
  },
  marketCap: [
    { symbol: "USDT", name: "Tether", cap: 197484, changePct: 2.21 },
    { symbol: "BTC", name: "Bitcoin", cap: 197484, changePct: -2.21 },
    { symbol: "ETH", name: "Ethereum", cap: 197484, changePct: 1.12 },
    { symbol: "LUNA", name: "Luna", cap: 197484, changePct: 0.87 },
  ],
};

const marketSlice = createSlice({
  name: "market",
  initialState,
  reducers: {
    setMarketCap(state, action) {
      state.marketCap = action.payload;
    },
    setPrices(state, action) {
      state.prices = action.payload;
    },
  },
});

export const { setMarketCap, setPrices } = marketSlice.actions;
export default marketSlice.reducer;