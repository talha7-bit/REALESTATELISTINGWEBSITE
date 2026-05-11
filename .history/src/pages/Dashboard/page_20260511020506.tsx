import Header from "../../components/Header/page";
import Footer from "../../components/Footer/page";

const Dashboard = () => {
  return (
    <>
      <Header />

      <div className="page">

        {/* HERO SECTION */}
        <section className="section">
          <span className="section-number">Dashboard</span>
          <h1 className="dashboard-title">Inventory Dashboard</h1>
          <div className="divider"></div>

          <p className="dashboard-intro">
            Manage stock items — view, insert, update, and delete records.
            Monitor graphical statistics and track recent activity.
          </p>
        </section>

        {/* QUICK ACTIONS */}
        <section className="section">
          <div className="section-header">
            <span className="section-number">01 — Quick Access</span>
            <h2>Dashboard Actions</h2>
            <div className="divider"></div>
          </div>

          <div className="card-container">

            <div className="card">
              <h3>📂 View Stock</h3>
              <p>Browse all inventory items with full details.</p>
              <button>View Stock</button>
            </div>

            <div className="card">
              <h3>➕ Add Product</h3>
              <p>Insert new products into inventory system.</p>
              <button>Add Product</button>
            </div>

            <div className="card">
              <h3>✏️ Update Stock</h3>
              <p>Edit existing product information easily.</p>
              <button>Update Stock</button>
            </div>

            <div className="card">
              <h3>🗑️ Delete Stock</h3>
              <p>Remove unwanted or outdated products.</p>
              <button>Delete Stock</button>
            </div>

            <div className="card">
              <h3>📊 Graph View</h3>
              <p>Analyze stock using visual charts.</p>
              <button>View Graph</button>
            </div>

            <div className="card">
              <h3>📋 Activity Log</h3>
              <p>Track all recent inventory actions.</p>
              <button>View Log</button>
            </div>

          </div>
        </section>

        {/* STATS */}
        <section className="section">
          <div className="section-header">
            <span className="section-number">02 — Overview</span>
            <h2>Inventory Statistics</h2>
            <div className="divider"></div>
          </div>

          <div className="card-container">

            <div className="card">
              <h3>📦 Total Products</h3>
              <h1>0</h1>
              <p>Items in inventory</p>
            </div>

            <div className="card">
              <h3>💰 Total Value</h3>
              <h1>$0</h1>
              <p>Estimated stock value</p>
            </div>

            <div className="card">
              <h3>⚠️ Low Stock</h3>
              <h1>0</h1>
              <p>Below threshold items</p>
            </div>

            <div className="card">
              <h3>🏷️ Categories</h3>
              <h1>0</h1>
              <p>Product types</p>
            </div>

          </div>
        </section>

        {/* GRAPH SECTION */}
        <section className="section">
          <div className="section-header">
            <span className="section-number">03 — Analytics</span>
            <h2>Stock Graph</h2>
            <div className="divider"></div>
          </div>

          <div className="card">
            <p>📊 Graph will be rendered here (Chart.js / Recharts in future)</p>

            <div className="badge-group">
              <span className="badge">Electronics</span>
              <span className="badge">Clothing</span>
              <span className="badge">Stationery</span>
            </div>
          </div>
        </section>

        {/* TABLE */}
        <section className="section">
          <div className="section-header">
            <span className="section-number">04 — Stock Table</span>
            <h2>Inventory Items</h2>
            <div className="divider"></div>
          </div>

          <div className="card">

            <div className="extra-links">
              <button>Export CSV</button>
              <button>Clear All</button>
            </div>

            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Product</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Qty</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  <tr>
                    <td colSpan={7}>No data available</td>
                  </tr>
                </tbody>

              </table>
            </div>

          </div>
        </section>

        {/* INSERT FORM */}
        <section className="section">
          <div className="section-header">
            <span className="section-number">05 — Insert</span>
            <h2>Add Product</h2>
            <div className="divider"></div>
          </div>

          <div className="card">

            <form className="dash-form">

              <input type="text" placeholder="Product Name" />
              <input type="text" placeholder="Category" />
              <input type="number" placeholder="Price" />
              <input type="number" placeholder="Quantity" />

              <button type="submit">Add Product</button>

            </form>

          </div>
        </section>

        {/* ACTIVITY LOG */}
        <section className="section">
          <div className="section-header">
            <span className="section-number">06 — Activity</span>
            <h2>Recent Logs</h2>
            <div className="divider"></div>
          </div>

          <div className="card">
            <ul>
              <li>No activity yet</li>
            </ul>
          </div>

        </section>

      </div>

      <Footer />
    </>
  );
};

export default Dashboard;