import React, { useEffect } from "react";
import Header from "../../components/Header/page";
import Footer from "../../components/Footer/page";

import {
  Chart,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
} from "chart.js";

// Register required components
Chart.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const Dashboard: React.FC = () => {

  useEffect(() => {
    const ctx = document.getElementById("stockChart") as HTMLCanvasElement;

    if (ctx) {
      new Chart(ctx, {
        type: "bar",
        data: {
          labels: ["Houses", "Apartments", "Commercial", "Plots"],
          datasets: [
            {
              label: "Stock Distribution",
              data: [4000, 3000, 2000, 1000],
              borderWidth: 1,
            },
          ],
        },
        options: {
          responsive: true,
          scales: {
            y: {
              beginAtZero: true,
            },
          },
        },
      });
    }
  }, []);

  return (
    <div>

      <Header />

      <section className="container">
        <div className="card">
          <h2>Dashboard Overview</h2>
          <p>Manage inventory, analytics, and system operations from one panel.</p>
        </div>
      </section>

      <section className="container">
        <div className="card">
          <h2>📊 Stock Analytics</h2>
          <canvas id="stockChart"></canvas>
        </div>
      </section>

      <Footer />

    </div>
  );
};

export default Dashboard;