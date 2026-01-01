import { Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
import { useSelector } from "react-redux";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function PieChart() {
  const holdings = useSelector(s => s.portfolio.holdings);
  const data = {
    labels: holdings.map(h => h.name),
    datasets: [
      {
        data: holdings.map(h => h.amountUSD),
        backgroundColor: ["#22c55e", "#f59e0b", "#60a5fa"],
        borderColor: "#111827",
        borderWidth: 2,
      },
    ],
  };
  const total = holdings.reduce((sum, h) => sum + h.amountUSD, 0);

  return (
    <div className="bg-gray-800 rounded-lg p-4">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-medium">Portfolio</h2>
        <span className="text-xs text-gray-400">Total ${total}</span>
      </div>
      <div className="h-56">
        <Pie data={data} />
      </div>
      <ul className="mt-4 space-y-2">
        {holdings.map(h => (
          <li key={h.symbol} className="flex justify-between text-sm">
            <span className="text-gray-300">{h.name}</span>
            <span className="text-gray-400">${h.amountUSD}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}