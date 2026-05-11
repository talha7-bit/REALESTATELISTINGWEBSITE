import Header from "../../components/Header/page";
import Footer from "../../components/Footer/page";

const Home = () => {
  const showMessage = () => {
    alert("Feature coming soon!");
  };

  return (
    <>
      <Header />

      {/* HERO SECTION */}
      <section className="container">
        <div className="card">
          <h2>Find Your Dream Property Instantly</h2>

          <p>
            Browse thousands of verified listings including luxury villas,
            apartments, commercial spaces, and investment opportunities across
            Pakistan.
          </p>

          <input
            type="text"
            placeholder="Search properties (city, type, budget)"
          />

          <button onClick={showMessage}>Search</button>

          <br />
          <br />

          <button onClick={showMessage}>Explore Listings</button>
        </div>
      </section>

      {/* FEATURED CATEGORIES */}
      <section className="container">
        <div className="card">
          <h3>🏠 Houses</h3>
          <p>Find beautiful family homes in prime locations.</p>
        </div>

        <div className="card">
          <h3>🏢 Apartments</h3>
          <p>Modern apartments with all facilities included.</p>
        </div>

        <div className="card">
          <h3>🏬 Commercial</h3>
          <p>Offices, shops, and business spaces for rent/sale.</p>
        </div>

        <div className="card">
          <h3>🌿 Plots</h3>
          <p>Invest in residential and commercial land.</p>
        </div>
      </section>

      {/* FEATURED PROPERTIES */}
      <section className="container">
        <div className="card">
          <img src="/sources/home1.jfif" />
          <h3>Luxury Smart Villa</h3>
          <p>AI-enabled smart villa with modern design and security systems.</p>
          <p><b>Location:</b> Lahore DHA</p>
          <p><b>Price:</b> $450,000</p>
          <button>View Details</button>
        </div>

        <div className="card">
          <img src="/sources/home2.jfif" />
          <h3>Modern Family House</h3>
          <p>Spacious house with garden, parking, and modern interior.</p>
          <p><b>Location:</b> Islamabad</p>
          <p><b>Price:</b> $180,000</p>
          <button>View Details</button>
        </div>

        <div className="card">
          <img src="/sources/p3.jfif" />
          <h3>Luxury Mansion</h3>
          <p>High-end mansion with pool, cinema, and luxury interiors.</p>
          <p><b>Location:</b> Karachi Clifton</p>
          <p><b>Price:</b> $1.2M</p>
          <button>View Details</button>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="container">
        <div className="card">
          <h2>10,000+</h2>
          <p>Verified Properties</p>
        </div>

        <div className="card">
          <h2>5,000+</h2>
          <p>Happy Clients</p>
        </div>

        <div className="card">
          <h2>200+</h2>
          <p>Professional Agents</p>
        </div>

        <div className="card">
          <h2>50+</h2>
          <p>Cities Covered</p>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="container">
        <div className="card">
          <h3>Why Choose Dream Homes?</h3>

          <p>✔ Verified and secure property listings</p>
          <p>✔ Easy buying & selling process</p>
          <p>✔ Trusted real estate agents</p>
          <p>✔ Transparent pricing system</p>
          <p>✔ 24/7 customer support</p>
        </div>

        <div className="card">
          <h3>Our Commitment</h3>
          <p>
            We aim to revolutionize real estate with a secure, transparent,
            and digital platform for buyers and sellers.
          </p>
        </div>
      </section>

      {/* SERVICES */}
      <section className="container">
        <div className="card">
          <h3>Buy Property</h3>
          <p>Find your perfect home with verified listings.</p>
        </div>

        <div className="card">
          <h3>Sell Property</h3>
          <p>List your property and reach thousands of buyers.</p>
        </div>

        <div className="card">
          <h3>Rent Property</h3>
          <p>Affordable rental options in top locations.</p>
        </div>

        <div className="card">
          <h3>Investment</h3>
          <p>Get expert guidance for real estate investment.</p>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="container">
        <div className="card">
          <h3>⭐ Client Feedback</h3>
          <p>"Found my apartment in just 3 days!"</p>
          <p>- Ali Raza</p>
        </div>

        <div className="card">
          <h3>⭐ Client Feedback</h3>
          <p>"Very professional and trusted platform."</p>
          <p>- Sarah Khan</p>
        </div>

        <div className="card">
          <h3>⭐ Client Feedback</h3>
          <p>"Best real estate platform in Pakistan."</p>
          <p>- Ahmed Ali</p>
        </div>
      </section>

      {/* CTA */}
      <section className="container">
        <div className="card">
          <h2>Start Your Property Journey Today</h2>
          <p>Join thousands of users already using Dream Homes.</p>
          <button onClick={showMessage}>Get Started</button>
        </div>
      </section>

      {/* CONTACT INFO */}
      <section className="container">
        <div className="card">
          <h3>Contact Us</h3>
          <p>Email: info@dreamhomes.com</p>
          <p>Phone: +92 300 1234567</p>
          <p>Location: Lahore, Pakistan</p>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Home;