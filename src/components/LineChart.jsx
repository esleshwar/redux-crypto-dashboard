import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
} from "chart.js";
import { useSelector } from "react-redux";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Legend);

export default function LineChart() {
  const dataPoints = useSelector(s => s.market.prices.ethereum);
  const data = {
    labels: dataPoints.map(p => p.month),
    datasets: [
      {
        label: "Ethereum (USD)",
        data: dataPoints.map(p => p.value),
        borderColor: "#60a5fa",
        backgroundColor: "rgba(96,165,250,0.15)",
        tension: 0.35,
        fill: true,
        pointRadius: 2,
      },
    ],
  };
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      x: { grid: { display: false }, ticks: { color: "#9CA3AF" } },
      y: { ticks: { color: "#9CA3AF" }, grid: { color: "#1F2937" } },
    },
  };

  return (
    <div className="bg-gray-800 rounded-lg p-4 h-64 sm:h-72 md:h-80">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-medium">Ethereum price</h2>
        <span className="text-xs text-gray-400">Jan–Jun</span>
      </div>
      <Line data={data} options={options} />
    </div>
  );
}