import React from "react";
import Header from "../../components/Header/page";
import Footer from "../../components/Footer/page";
import "../cssFile/dashboard.css";

const Dashboard: React.FC = () => {
  return (
    <div>

      {/* HEADER */}
      <Header />

      {/* PAGE TITLE */}
      <section className="container">

        <div className="card">

          <p>Dashboard</p>

          <h1>Inventory Dashboard</h1>

          <hr />

          <p>
            Manage stock items, monitor statistics,
            track activity logs, and control inventory records.
          </p>

        </div>

      </section>

      {/* QUICK ACTIONS */}
      <section className="container">

        <div className="card">
          <h3>📂 View Stock</h3>

          <p>
            Browse all inventory items with category,
            pricing, quantity, and availability.
          </p>

          <button>View Stock</button>
        </div>

        <div className="card">
          <h3>➕ Add Product</h3>

          <p>
            Insert new products and listings
            into the inventory system.
          </p>

          <button>Add Product</button>
        </div>

        <div className="card">
          <h3>✏️ Update Stock</h3>

          <p>
            Modify inventory information
            including quantity and price.
          </p>

          <button>Update Stock</button>
        </div>

        <div className="card">
          <h3>🗑️ Delete Stock</h3>

          <p>
            Remove unavailable or sold items
            from the inventory database.
          </p>

          <button>Delete Stock</button>
        </div>

      </section>

      {/* STATISTICS */}
      <section className="container">

        <div className="card">

          <h2>📦 Inventory Statistics</h2>

          <p>Total Products: 1200</p>
          <p>Total Value: $80,000</p>
          <p>Low Stock Items: 12</p>
          <p>Categories: 8</p>

        </div>

        <div className="card">

          <h2>👥 User Activity</h2>

          <p>New Users Today: 120</p>
          <p>Logged-in Users: 1450</p>
          <p>Active Agents: 200+</p>

        </div>

      </section>

      {/* SIMPLE GRAPH */}
      <section className="container">

        <div className="card">

          <h2>📊 Stock Graph</h2>

          <p>Electronics</p>

          <div>
            <div className="electronics"></div>
          </div>

          <p>Stationery</p>

          <div>
            <div className="stationery"></div>
          </div>

          <p>Clothing</p>

          <div>
            <div className="clothing"></div>
          </div>

        </div>

      </section>

      {/* TABLE */}
      <section className="container">

        <div className="card">

          <h2>📋 Inventory Table</h2>

          <table>

            <thead>

              <tr>
                <th>ID</th>
                <th>Product</th>
                <th>Category</th>
                <th>Price</th>
                <th>Quantity</th>
              </tr>

            </thead>

            <tbody>

              <tr>
                <td>1</td>
                <td>Laptop</td>
                <td>Electronics</td>
                <td>$900</td>
                <td>12</td>
              </tr>

              <tr>
                <td>2</td>
                <td>Notebook</td>
                <td>Stationery</td>
                <td>$10</td>
                <td>50</td>
              </tr>

            </tbody>

          </table>

        </div>

      </section>

      {/* INSERT FORM */}
      <section className="container">

        <div className="card">

          <h2>➕ Add New Product</h2>

          <form>

            <input
              type="text"
              placeholder="Product Name"
            />

            <input
              type="text"
              placeholder="Category"
            />

            <input
              type="number"
              placeholder="Price"
            />

            <input
              type="number"
              placeholder="Quantity"
            />

            <button type="submit">
              Add Product
            </button>

          </form>

        </div>

      </section>

      {/* ACTIVITY LOG */}
      <section className="container">

        <div className="card">

          <h2>📋 Recent Activity</h2>

          <ul>

            <li>✔ Product added successfully</li>
            <li>✔ Inventory updated</li>
            <li>✔ Stock exported</li>

          </ul>

        </div>

      </section>

      {/* SECURITY */}
      <section className="container">

        <div className="card">

          <h2>🔐 System Status</h2>

          <p>🟢 Server Running</p>
          <p>🟢 Database Connected</p>
          <p>🟡 Storage Usage: 70%</p>
          <p>🟢 Authentication Secure</p>

        </div>

      </section>

      {/* FOOTER */}
      <Footer />

    </div>
  );
};

export default Dashboard;