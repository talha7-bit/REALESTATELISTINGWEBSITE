import React from "react";
import "../cssFile/globalStyles.css";

const Dashboard: React.FC = () => {
  return (
    <div>

      {/* HEADER */}
      <header className="container">
        <h1>Inventory Control Panel</h1>
        <p>Manage products, monitor stats, and track system activity in one place.</p>
      </header>

      {/* OVERVIEW */}
      <section className="container">
        <div className="card">
          <h2>Dashboard Overview</h2>
          <p>
            This panel allows you to manage inventory records including adding, updating,
            deleting, and viewing product data efficiently.
          </p>
        </div>
      </section>

      {/* ACTIONS */}
      <section className="container">

        <div className="card">
          <h3>View Inventory</h3>
          <p>Check all stored products with their details and availability.</p>
        </div>

        <div className="card">
          <h3>Add New Item</h3>
          <p>Insert new product data into the system database.</p>
        </div>

        <div className="card">
          <h3>Edit Product</h3>
          <p>Update existing product information such as price or quantity.</p>
        </div>

        <div className="card">
          <h3>Remove Item</h3>
          <p>Delete outdated or unavailable products from inventory.</p>
        </div>

        <div className="card">
          <h3>Analytics View</h3>
          <p>Visual representation of stock distribution and trends.</p>
        </div>

        <div className="card">
          <h3>Activity History</h3>
          <p>Track recent system actions like updates and deletions.</p>
        </div>

      </section>

      {/* STATISTICS */}
      <section className="container">

        <div className="card">
          <h2>Inventory Stats</h2>
          <p>Total Items: 0</p>
          <p>Total Value: $0</p>
          <p>Low Stock Alerts: 0</p>
          <p>Categories: 0</p>
        </div>

        <div className="card">
          <h2>User Activity</h2>
          <p>New Entries Today: 0</p>
          <p>Active Users: 0</p>
          <p>System Updates: 0</p>
        </div>

      </section>

      {/* GRAPH */}
      <section className="container">
        <div className="card">
          <h2>Stock Analytics</h2>
          <p>Graph will be displayed here (Chart.js integration later).</p>
        </div>
      </section>

      {/* TABLE */}
      <section className="container">

        <div className="card">
          <h2>Product List</h2>
          <p>No inventory data available yet.</p>
        </div>

      </section>

      {/* INSERT FORM */}
      <section className="container">

        <div className="card">
          <h2>Add Product</h2>
          <p>Form will be connected to backend for adding inventory items.</p>
        </div>

      </section>

      {/* ACTIVITY LOG */}
      <section className="container">

        <div className="card">
          <h2>Recent Activity</h2>
          <p>No activity recorded yet.</p>
        </div>

      </section>

      {/* FOOTER */}
      <footer className="container">
        <p>© 2026 Inventory System. All rights reserved.</p>
      </footer>

    </div>
  );
};

export default Dashboard;