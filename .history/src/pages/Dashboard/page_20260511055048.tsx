import React from "react";
import Header from "../../components/Header/page";
import Footer from "../../components/Footer/page";
import "../cssFile/dashboard.css";

const Dashboard: React.FC = () => {
  return (
    <div>

      {/* HEADER */}
      <Header />

      {/* OVERVIEW */}
      <section className="container">

        <div className="card">
          <h2>Dashboard Overview</h2>

          <p>
            Manage inventory records, monitor system analytics,
            and control property listings from one dashboard.
          </p>
        </div>

      </section>

      {/* CRUD OPERATIONS */}
      <section className="container">

        <div className="card">
          <h3>📦 View Stock</h3>
          <p>View all available inventory and property records.</p>
          <button>View Stock</button>
        </div>

        <div className="card">
          <h3>➕ Add Stock</h3>
          <p>Add new property listings and inventory products.</p>
          <button>Add Product</button>
        </div>

        <div className="card">
          <h3>✏️ Update Stock</h3>
          <p>Edit property details, quantity, and pricing.</p>
          <button>Update Stock</button>
        </div>

        <div className="card">
          <h3>🗑️ Delete Stock</h3>
          <p>Remove sold or outdated inventory from database.</p>
          <button>Delete Stock</button>
        </div>

      </section>

      {/* STATISTICS */}
      <section className="container">

        <div className="card">
          <h2>System Statistics</h2>

          <p>Total Properties: 10,000+</p>
          <p>Active Listings: 5,000+</p>
          <p>Sold Properties: 3,200+</p>
          <p>Pending Approval: 450+</p>
        </div>

        <div className="card">
          <h2>User Activity</h2>

          <p>New Users Today: 120</p>
          <p>Logged-in Users: 1,450</p>
          <p>Agents Active: 200+</p>
        </div>

      </section>

      {/* SIMPLE GRAPH */}
      <section className="container">

        <div className="card">

          <h2>📊 Property Stock Graph</h2>

          <div className="graph-item">
            <p>Houses</p>
            <div className="graph-bar">
              <div className="graph-fill houses"></div>
            </div>
          </div>

          <div className="graph-item">
            <p>Apartments</p>
            <div className="graph-bar">
              <div className="graph-fill apartments"></div>
            </div>
          </div>

          <div className="graph-item">
            <p>Commercial</p>
            <div className="graph-bar">
              <div className="graph-fill commercial"></div>
            </div>
          </div>

          <div className="graph-item">
            <p>Plots</p>
            <div className="graph-bar">
              <div className="graph-fill plots"></div>
            </div>
          </div>

        </div>

      </section>

      {/* QUICK ACTIONS */}
      <section className="container">

        <div className="card">

          <h2>Quick Actions</h2>

          <p>✔ Approve new property listings</p>
          <p>✔ Manage agents</p>
          <p>✔ Reject fake listings</p>
          <p>✔ Monitor system traffic</p>

        </div>

      </section>

      {/* SECURITY */}
      <section className="container">

        <div className="card">

          <h2>Security & System Status</h2>

          <p>🟢 Server Running</p>
          <p>🟢 Database Connected</p>
          <p>🟡 Storage Usage: 70%</p>
          <p>🟢 Authentication Secure</p>

        </div>

      </section>

      {/* ACTIVITY */}
      <section className="container">

        <div className="card">

          <h2>Recent Activity</h2>

          <p>No recent activity available.</p>

        </div>

      </section>

      {/* FOOTER */}
      <Footer />

    </div>
  );
};

export default Dashboard;