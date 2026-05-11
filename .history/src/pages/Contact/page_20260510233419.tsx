import Header from "../../components/Header/page";
import Footer from "../../components/Footer/page";

const Contact = () => {
  return (
    <>
      <Header />

      <section className="container">

        <div className="card">
          <h2>Contact Us</h2>
          <p>We are here to help you with any real estate queries, property deals, or support. Fill the form below and our team will respond within 24 hours.</p>

          <input type="text" placeholder="Full Name" />
          <input type="email" placeholder="Email Address" />
          <input type="text" placeholder="Phone Number" />
          <input type="text" placeholder="Subject" />

          <textarea rows={6} placeholder="Write your message in detail..."></textarea>

          <button>Send Message</button>
        </div>

        <div className="card">
          <h2>Our Office</h2>
          <p><b>Address:</b> University Town, Gujrat, Punjab, Pakistan</p>
          <p><b>Email:</b> support@dreamhomes.com</p>
          <p><b>Phone:</b> +92 300 1234567</p>
          <p><b>Working Hours:</b> Mon - Sat (9:00 AM - 6:00 PM)</p>
        </div>

        <div className="card">
          <h2>Why Contact Us?</h2>
          <ul>
            <li>Instant property consultation</li>
            <li>Verified property listings</li>
            <li>Legal assistance guidance</li>
            <li>Investment planning support</li>
            <li>24/7 customer support</li>
          </ul>
        </div>

      </section>

      <Footer />
    </>
  );
};

export default Contact;