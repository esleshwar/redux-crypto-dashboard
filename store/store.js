import { configureStore } from "@reduxjs/toolkit";
import marketReducer from "../src/features/marketSlice";
import portfolioReducer from "../src/features/portfolioSlice";
import exchangeReducer from "../src/features/exchangeSlice";

export const store = configureStore({
  reducer: {
    market: marketReducer,
    portfolio: portfolioReducer,
    exchange: exchangeReducer,
  },
});