
import Header from "../../components/Header/page";
import Footer from "../../components/Footer/page";

const Cart: React.FC = () => {
  return (
    <>
      <Header />

      {/* CART OVERVIEW */}
      <section className="container">
        <div className="card">
          <h1>🛒 Shopping Cart</h1>

          <p>
            Review all selected products before checkout. Manage product
            quantities, monitor pricing, check discounts, and proceed
            securely to payment from one organized shopping cart system.
          </p>
        </div>
      </section>

      {/* CART ITEMS */}
      <section className="container">

        <div className="card">
          <h2>📦 Cart Item 01</h2>

          <p><strong>Product:</strong> Gaming Laptop</p>
          <p><strong>Category:</strong> Electronics</p>
          <p><strong>Quantity:</strong> 1</p>
          <p><strong>Price:</strong> $1200</p>
          <p><strong>Status:</strong> Available</p>

          <button>Remove Item</button>
        </div>

        <div className="card">
          <h2>📦 Cart Item 02</h2>

          <p><strong>Product:</strong> Wireless Headphones</p>
          <p><strong>Category:</strong> Accessories</p>
          <p><strong>Quantity:</strong> 2</p>
          <p><strong>Price:</strong> $180</p>
          <p><strong>Status:</strong> In Stock</p>

          <button>Remove Item</button>
        </div>

        <div className="card">
          <h2>📦 Cart Item 03</h2>

          <p><strong>Product:</strong> Smart Watch</p>
          <p><strong>Category:</strong> Wearables</p>
          <p><strong>Quantity:</strong> 1</p>
          <p><strong>Price:</strong> $250</p>
          <p><strong>Status:</strong> Ready For Delivery</p>

          <button>Remove Item</button>
        </div>

      </section>

      {/* CART SUMMARY */}
      <section className="container">

        <div className="card">
          <h2>💰 Cart Summary</h2>

          <p>Total Products : 4</p>
          <p>Subtotal : $1630</p>
          <p>Discount : $80</p>
          <p>Delivery Charges : $20</p>

          <h1>Total : $1570</h1>

          <button>Proceed To Checkout</button>
        </div>

        <div className="card">
          <h2>🎁 Available Offers</h2>

          <p>✔ Free delivery on orders above $1000</p>
          <p>✔ 10% discount on electronic accessories</p>
          <p>✔ Cashback available on online payment</p>
          <p>✔ Premium members receive bonus rewards</p>
          <p>✔ Seasonal sale discounts applied automatically</p>
        </div>

      </section>

      {/* DELIVERY DETAILS */}
      <section className="container">

        <div className="card">
          <h2>🚚 Delivery Information</h2>

          <p><strong>Name:</strong> Talha Shabbir</p>
          <p><strong>City:</strong> Gujrat</p>
          <p><strong>Delivery Type:</strong> Express Shipping</p>
          <p><strong>Estimated Delivery:</strong> 2 - 3 Business Days</p>
          <p><strong>Tracking:</strong> Available After Checkout</p>
        </div>

        <div className="card">
          <h2>💳 Payment Methods</h2>

          <p>✔ Credit / Debit Card</p>
          <p>✔ Bank Transfer</p>
          <p>✔ Cash On Delivery</p>
          <p>✔ Mobile Wallet Payment</p>
          <p>✔ Secure Online Payment Gateway</p>
        </div>

      </section>

      {/* SAVED ITEMS */}
      <section className="container">

        <div className="card">
          <h2>⭐ Saved For Later</h2>

          <p>Bluetooth Speaker — $90</p>
          <p>Gaming Mouse — $45</p>
          <p>Mechanical Keyboard — $110</p>
          <p>USB-C Hub — $60</p>

          <button>Move All To Cart</button>
        </div>

        <div className="card">
          <h2>📊 Shopping Statistics</h2>

          <p>Total Cart Value : $1570</p>
          <p>Total Saved Items : 4</p>
          <p>Most Expensive Item : Gaming Laptop</p>
          <p>Discount Percentage : 10%</p>
          <p>Estimated Reward Points : 320</p>
        </div>

      </section>

      {/* CUSTOMER SUPPORT */}
      <section className="container">

        <div className="card">
          <h2>📞 Customer Support</h2>

          <p>
            Need help with your order, delivery, or payment?
            Contact our support team for assistance regarding
            cart management and checkout issues.
          </p>

          <p>Email : support@inventoryshop.com</p>
          <p>Phone : +92 300 1234567</p>
          <p>Support Availability : 24/7</p>

          <button>Contact Support</button>
        </div>

      </section>

      <Footer />
    </>
  );
};

export default Cart;