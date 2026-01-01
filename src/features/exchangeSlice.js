import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  sell: { symbol: "BTC", value: 0.0023 },
  buy: { symbol: "ETH", value: 0 },
  rate: 23000, // mock: 1 BTC -> 23000 ETH (placeholder)
};

const exchangeSlice = createSlice({
  name: "exchange",
  initialState,
  reducers: {
    setSellValue(state, action) {
      state.sell.value = action.payload;
      state.buy.value = Number((action.payload * state.rate).toFixed(4));
    },
    setSellSymbol(state, action) {
      state.sell.symbol = action.payload;
    },
    setBuySymbol(state, action) {
      state.buy.symbol = action.payload;
    },
    setRate(state, action) {
      state.rate = action.payload;
    },
    executeExchange() {
      // integrate with portfolio slice via thunk in real app
    },
  },
});

export const { setSellValue, setSellSymbol, setBuySymbol, setRate, executeExchange } =
  exchangeSlice.actions;
export default exchangeSlice.reducer;