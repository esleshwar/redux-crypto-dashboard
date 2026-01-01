import { useDispatch, useSelector } from "react-redux";
import { setSellValue, setSellSymbol, setBuySymbol, executeExchange } from "../features/exchangeSlice";

export default function ExchangeForm() {
  const dispatch = useDispatch();
  const { sell, buy, rate } = useSelector(s => s.exchange);

  return (
    <div className="bg-gray-800 rounded-lg p-4">
      <h2 className="text-sm font-medium mb-3">Exchange coins</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="text-xs text-gray-400">Sell</label>
          <div className="mt-1 flex gap-2">
            <select
              value={sell.symbol}
              onChange={e => dispatch(setSellSymbol(e.target.value))}
              className="bg-gray-900 border border-gray-700 rounded px-2 py-2 text-sm w-24"
            >
              <option>BTC</option>
              <option>ETH</option>
              <option>USDT</option>
            </select>
            <input
              type="number"
              step="0.0001"
              value={sell.value}
              onChange={e => dispatch(setSellValue(Number(e.target.value)))}
              className="flex-1 bg-gray-900 border border-gray-700 rounded px-3 py-2 text-sm"
              placeholder="0.0023"
            />
          </div>
        </div>

        <div>
          <label className="text-xs text-gray-400">Buy</label>
          <div className="mt-1 flex gap-2">
            <select
              value={buy.symbol}
              onChange={e => dispatch(setBuySymbol(e.target.value))}
              className="bg-gray-900 border border-gray-700 rounded px-2 py-2 text-sm w-24"
            >
              <option>ETH</option>
              <option>BTC</option>
              <option>USDT</option>
            </select>
            <input
              type="number"
              value={buy.value}
              readOnly
              className="flex-1 bg-gray-900 border border-gray-700 rounded px-3 py-2 text-sm"
              placeholder="23000"
            />
          </div>
        </div>
      </div>

      <div className="mt-3 text-xs text-gray-400">Rate: 1 {sell.symbol} ≈ {rate} {buy.symbol}</div>

      <button
        onClick={() => dispatch(executeExchange())}
        className="mt-4 w-full sm:w-auto bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium px-4 py-2 rounded"
      >
        Exchange
      </button>
    </div>
  );
}