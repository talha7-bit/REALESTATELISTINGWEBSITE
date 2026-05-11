import Header from "../../components/Header/page";
import Footer from "../../components/Footer/page";

const Contact = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Message sent successfully!");
  };

  return (
    <>
      <Header />

      {/* INTRO */}
      <section className="container">
        <div className="card">
          <h2>We’re Here to Help You</h2>

          <p>
            Whether you are looking to buy, sell, rent, or invest in property,
            our expert team is ready to assist you. We provide 24/7 support to
            ensure smooth communication between buyers, sellers, and agents.
          </p>

          <p>
            Feel free to reach out through any of the contact methods below or
            fill out the inquiry form for a quick response.
          </p>
        </div>
      </section>

      {/* CONTACT INFORMATION */}
      <section className="container">
        <div className="card">
          <h2>Contact Information</h2>

          <p>📧 Email: info@dreamhomes.com</p>
          <p>📞 Phone: +92 300 1234567</p>
          <p>📞 WhatsApp: +92 300 1234567</p>
          <p>📍 Office: DHA Phase 5, Lahore, Pakistan</p>
          <p>🕒 Working Hours: Mon - Sat (9:00 AM - 6:00 PM)</p>
        </div>

        <div className="card">
          <h2>Customer Support</h2>

          <p>📧 support@dreamhomes.com</p>
          <p>📞 +92 321 9876543</p>

          <p>
            Our support team helps with login issues, property listing problems,
            payment queries, and account management.
          </p>
        </div>
      </section>

      {/* CONTACT FORM */}
      <section className="container">
        <div className="card">
          <h2>Send Us a Message</h2>

          <form onSubmit={handleSubmit}>
            <input type="text" placeholder="Enter your name" />
            <br /><br />

            <input type="email" placeholder="Enter your email" />
            <br /><br />

            <input type="text" placeholder="Enter your phone number" />
            <br /><br />

            <input type="text" placeholder="Enter subject" />
            <br /><br />

            <textarea rows={5} placeholder="Write your message here"></textarea>
            <br /><br />

            <button type="submit">Send Message</button>
          </form>
        </div>
      </section>

      {/* DEPARTMENTS */}
      <section className="container">
        <div className="card">
          <h3>Sales Department</h3>
          <p>Helps you buy and sell properties quickly and safely.</p>
          <p>Email: sales@dreamhomes.com</p>
        </div>

        <div className="card">
          <h3>Rentals Department</h3>
          <p>Find houses, apartments, and commercial properties for rent.</p>
          <p>Email: rentals@dreamhomes.com</p>
        </div>

        <div className="card">
          <h3>Investor Relations</h3>
          <p>Guidance for real estate investment opportunities.</p>
          <p>Email: investors@dreamhomes.com</p>
        </div>
      </section>

      {/* OFFICE LOCATIONS */}
      <section className="container">
        <div className="card">
          <h3>Main Office - Lahore</h3>
          <p>DHA Phase 5, Lahore, Pakistan</p>
          <p>Phone: +92 300 1234567</p>
        </div>

        <div className="card">
          <h3>Branch Office - Islamabad</h3>
          <p>Blue Area, Islamabad</p>
          <p>Phone: +92 311 1122334</p>
        </div>

        <div className="card">
          <h3>Branch Office - Karachi</h3>
          <p>Clifton, Karachi</p>
          <p>Phone: +92 333 4455667</p>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="container">
        <div className="card">
          <h2>Frequently Asked Questions</h2>

          <p><b>Q: How do I list my property?</b></p>
          <p>A: Go to dashboard and click “Add Property”.</p>

          <p><b>Q: Is listing free?</b></p>
          <p>A: Basic listings are free, premium listings are paid.</p>

          <p><b>Q: How do I contact agents?</b></p>
          <p>A: Use the contact form or call our sales department.</p>

          <p><b>Q: Is my data safe?</b></p>
          <p>A: Yes, we use secure authentication and encryption.</p>
        </div>
      </section>

      {/* SOCIAL LINKS */}
      <section className="container">
        <div className="card">
          <h3>Follow Us</h3>

          <p>📘 Facebook: Dream Homes Pakistan</p>
          <p>📸 Instagram: @dreamhomes</p>
          <p>🐦 Twitter: @dreamhomespk</p>
          <p>💼 LinkedIn: Dream Homes Official</p>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Contact;