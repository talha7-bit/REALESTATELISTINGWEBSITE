import React, { useEffect } from "react";
import Header from "../../components/Header/page";
import Footer from "../../components/Footer/page";
import Chart from "chart.js/auto";

const Dashboard: React.FC = () => {

  // 📊 Chart.js setup (React way)
  useEffect(() => {
    const ctx = document.getElementById("stockChart") as HTMLCanvasElement;

    if (ctx) {
      new Chart(ctx, {
        type: "bar",
        data: {
          labels: ["Houses", "Apartments", "Commercial", "Plots"],
          datasets: [
            {
              label: "Property Stock Distribution",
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

      {/* HEADER */}
      <Header />

      {/* OVERVIEW */}
      <section className="container">
        <div className="card">
          <h2>Dashboard Overview</h2>
          <p>
            Central control panel for managing property inventory, users, analytics,
            and system operations efficiently.
          </p>
        </div>
      </section>

      {/* QUICK ACTIONS (CRUD) */}
      <section className="container">

        <div className="card">
          <h3>View Stock</h3>
          <p>Access full inventory database with all product details.</p>
        </div>

        <div className="card">
          <h3>Add Stock</h3>
          <p>Insert new property or product into system.</p>
        </div>

        <div className="card">
          <h3>Update Stock</h3>
          <p>Edit existing inventory records.</p>
        </div>

        <div className="card">
          <h3>Delete Stock</h3>
          <p>Remove outdated entries safely.</p>
        </div>

      </section>

      {/* STATISTICS */}
      <section className="container">

        <div className="card">
          <h2>System Statistics</h2>
          <p>Total Properties: 10,000+</p>
          <p>Active Listings: 5,000+</p>
          <p>Sold Properties: 3,200+</p>
          <p>Pending Approvals: 450+</p>
        </div>

        <div className="card">
          <h2>User Activity</h2>
          <p>New Users Today: 120</p>
          <p>Active Users: 1,450</p>
          <p>Agents Online: 200+</p>
        </div>

      </section>

      {/* GRAPH SECTION */}
      <section className="container">

        <div className="card">
          <h2>📊 Stock Analytics</h2>
          <p>Visual representation of inventory distribution.</p>

          <canvas id="stockChart"></canvas>
        </div>

      </section>

      {/* QUICK INSIGHTS */}
      <section className="container">

        <div className="card">
          <h2>Quick Insights</h2>
          <p>✔ Approve or reject listings</p>
          <p>✔ Monitor system traffic</p>
          <p>✔ Manage agents</p>
          <p>✔ Track performance trends</p>
        </div>

      </section>

      {/* SECURITY */}
      <section className="container">

        <div className="card">
          <h2>Security Status</h2>
          <p>🟢 Server Running</p>
          <p>🟢 Database Connected</p>
          <p>🟡 Storage Usage: 70%</p>
          <p>🟢 Authentication Secure</p>
        </div>

      </section>

      {/* ACTIVITY LOG */}
      <section className="container">

        <div className="card">
          <h2>Recent Activity</h2>
          <p>No recent updates yet. Actions will appear here.</p>
        </div>

      </section>

      {/* FOOTER */}
      <Footer />

    </div>
  );
};

export default Dashboard;