import { useSelector } from "react-redux";

export default function MarketCapList() {
  const list = useSelector(s => s.market.marketCap);

  return (
    <div className="bg-gray-800 rounded-lg p-4">
      <h2 className="text-sm font-medium mb-3">Market cap</h2>
      <div className="space-y-2">
        {list.map((item, idx) => {
          const up = item.changePct >= 0;
          return (
            <div
              key={`${item.symbol}-${idx}`}
              className="flex items-center justify-between text-sm bg-gray-900 border border-gray-700 rounded px-3 py-2"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center text-xs">
                  {item.symbol}
                </div>
                <div>
                  <div className="text-gray-200">{item.name}</div>
                  <div className="text-xs text-gray-500">Cap ${item.cap}</div>
                </div>
              </div>
              <div className={`text-xs ${up ? "text-green-400" : "text-red-400"} flex items-center gap-1`}>
                <span className={`inline-block w-0 h-0 border-l-4 border-r-4 ${up ? "border-b-8 border-b-green-400" : "border-t-8 border-t-red-400"} border-transparent`}></span>
                {item.changePct}%
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}