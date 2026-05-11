import Header from "../../components/Header/page";
import Footer from "../../components/Footer/page";
import "./dashboard.css";

const Dashboard: React.FC = () => {
  return (
    <>
      <Header />

      {/* DASHBOARD OVERVIEW */}
      <section className="container">
        <div className="card">
          <h1>Smart Inventory Dashboard</h1>
          <p>
            Manage inventory records, monitor analytics, track orders,
            control stock, and handle product operations from one centralized
            dashboard system.
          </p>
        </div>
      </section>

      {/* QUICK ACTIONS */}
      <section className="container">
        <div className="card">
          <h2>📦 View Inventory</h2>
          <p>
            Browse all products with category, quantity, pricing, and stock
            status information.
          </p>
          <button>View Products</button>
        </div>

        <div className="card">
          <h2>➕ Add Product</h2>
          <p>
            Insert new products into the inventory management database.
          </p>
          <button>Add Item</button>
        </div>

        <div className="card">
          <h2>✏️ Update Product</h2>
          <p>
            Modify existing product details including quantity and pricing.
          </p>
          <button>Update Data</button>
        </div>

        <div className="card">
          <h2>🗑️ Delete Product</h2>
          <p>
            Remove outdated inventory items from the stock management system.
          </p>
          <button>Delete Item</button>
        </div>

        <div className="card">
          <h2>📤 Export CSV</h2>
          <p>
            Download all inventory records into CSV format for reporting.
          </p>
          <button>Export File</button>
        </div>

        <div className="card">
          <h2>📊 Analytics</h2>
          <p>
            Monitor stock statistics, reports, and graphical inventory trends.
          </p>
          <button>View Reports</button>
        </div>
      </section>

      {/* STATISTICS */}
      <section className="container">
        <div className="card">
          <h2>Total Products</h2>
          <h1>1200+</h1>
          <p>Products currently available in inventory database.</p>
        </div>

        <div className="card">
          <h2>In Stock</h2>
          <h1>950+</h1>
          <p>Products available for customers and active orders.</p>
        </div>

        <div className="card">
          <h2>Low Stock</h2>
          <h1>120</h1>
          <p>Products requiring immediate restocking.</p>
        </div>

        <div className="card">
          <h2>Out Of Stock</h2>
          <h1>35</h1>
          <p>Currently unavailable products in warehouse.</p>
        </div>
      </section>

      {/* GRAPH SECTION */}
      <section className="container">
        <div className="card">
          <h2>📈 Stock Analytics</h2>

          <div>
            <p>Electronics</p>
            <progress value="90" max="100"></progress>

            <p>Clothing</p>
            <progress value="70" max="100"></progress>

            <p>Accessories</p>
            <progress value="55" max="100"></progress>

            <p>Stationery</p>
            <progress value="40" max="100"></progress>
          </div>
        </div>

        <div className="card">
          <h2>🍩 Stock Breakdown</h2>

          <p>✔ Available Products : 80%</p>
          <progress value="80" max="100"></progress>

          <p>⚠ Low Stock : 15%</p>
          <progress value="15" max="100"></progress>

          <p>❌ Out Of Stock : 5%</p>
          <progress value="5" max="100"></progress>
        </div>
      </section>

      {/* INVENTORY TABLE */}
      <section className="container">
        <div className="card">
          <h2>📋 Inventory Records</h2>

          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Product</th>
                <th>Category</th>
                <th>Qty</th>
                <th>Price</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>1</td>
                <td>Laptop</td>
                <td>Electronics</td>
                <td>50</td>
                <td>$800</td>
                <td>In Stock</td>
              </tr>

              <tr>
                <td>2</td>
                <td>T-Shirt</td>
                <td>Clothing</td>
                <td>15</td>
                <td>$25</td>
                <td>Low Stock</td>
              </tr>

              <tr>
                <td>3</td>
                <td>Headphones</td>
                <td>Accessories</td>
                <td>0</td>
                <td>$120</td>
                <td>Out Of Stock</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* ADD PRODUCT FORM */}
      <section className="container">
        <div className="card">
          <h2>➕ Insert New Product</h2>

          <form>
            <input type="text" placeholder="Product Name" />

            <input type="text" placeholder="Category" />

            <input type="number" placeholder="Price" />

            <input type="number" placeholder="Quantity" />

            <button type="submit">Add Product</button>
          </form>
        </div>
      </section>

      {/* RECENT ORDERS */}
      <section className="container">
        <div className="card">
          <h2>📦 Recent Orders</h2>

          <p>Order #1001 — Laptop — $800</p>
          <p>Order #1002 — Shoes — $120</p>
          <p>Order #1003 — Headphones — $90</p>
          <p>Order #1004 — Smart Watch — $250</p>
          <p>Order #1005 — Backpack — $60</p>
        </div>

        <div className="card">
          <h2>⚠️ Low Stock Alerts</h2>

          <p>Mouse — Remaining Qty: 5</p>
          <p>Keyboard — Remaining Qty: 3</p>
          <p>Monitor — Remaining Qty: 2</p>
          <p>USB Cable — Remaining Qty: 7</p>
        </div>
      </section>

      {/* ACTIVITY LOG */}
      <section className="container">
        <div className="card">
          <h2>📝 Recent Activity</h2>

          <p>✔ Product Added Successfully</p>
          <p>✔ Inventory Updated</p>
          <p>✔ CSV File Exported</p>
          <p>✔ Product Deleted</p>
          <p>✔ Stock Report Generated</p>
        </div>
      </section>

      {/* SYSTEM STATUS */}
      <section className="container">
        <div className="card">
          <h2>🛡️ System Status</h2>

          <p>🟢 Database Connected</p>
          <p>🟢 Server Running</p>
          <p>🟢 Authentication Active</p>
          <p>🟡 Storage Usage : 72%</p>
          <p>🟢 Backup Completed</p>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Dashboard;