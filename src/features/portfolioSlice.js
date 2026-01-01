import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  holdings: [
    { symbol: "USDT", name: "Tether", amountUSD: 250 },
    { symbol: "LUNA", name: "Luna", amountUSD: 375 },
    { symbol: "ETH", name: "Ethereum", amountUSD: 375 },
  ],
};

const portfolioSlice = createSlice({
  name: "portfolio",
  initialState,
  reducers: {
    updateHolding(state, action) {
      const { symbol, amountUSD } = action.payload;
      const idx = state.holdings.findIndex(h => h.symbol === symbol);
      if (idx >= 0) state.holdings[idx].amountUSD = amountUSD;
      else state.holdings.push({ symbol, name: symbol, amountUSD });
    },
  },
});

export const { updateHolding } = portfolioSlice.actions;
export default portfolioSlice.reducer;