import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function DashboardChart({
  clientCount,
  projectCount,
  taskCount,
  completedCount,
}) {

  const data = {
    labels: ["Clients", "Projects", "Tasks", "Completed"],
    datasets: [
      {
        label: "Overview",
        data: [
          clientCount,
          projectCount,
          taskCount,
          completedCount,
        ],
        backgroundColor: [
          "#4F46E5",
          "#22C55E",
          "#F59E0B",
          "#06B6D4",
        ],
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
    },
  };

  return (
    <div
      style={{
        background: "#fff",
        padding: "20px",
        borderRadius: "10px",
        boxShadow: "0 2px 8px rgba(0,0,0,.1)",
        marginTop: "30px",
      }}
    >
      <h3>📊 Project Overview</h3>

      <Bar data={data} options={options} />
    </div>
  );
}

export default DashboardChart;