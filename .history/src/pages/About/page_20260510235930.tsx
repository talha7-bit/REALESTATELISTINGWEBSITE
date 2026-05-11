import Header from "../../components/Header/page";
import Footer from "../../components/Footer/page";

const About = () => {
  return (
    <>
      <Header />

      {/* INTRO */}
      <section className="container">
        <div className="card">
          <h2>Who We Are</h2>

          <p>
            We are a modern real estate listing platform dedicated to connecting
            buyers, sellers, and investors across Pakistan and beyond. Our goal
            is to simplify property searching, selling, and investment through a
            transparent system.
          </p>

          <p>
            Founded with a vision to transform traditional real estate, we offer
            verified listings, trusted agents, and real-time property updates.
          </p>
        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="container">
        <div className="card">
          <h3>Our Mission</h3>
          <p>
            To make real estate accessible, transparent, and efficient with a
            digital marketplace free from fraud and confusion.
          </p>
        </div>

        <div className="card">
          <h3>Our Vision</h3>
          <p>
            To become a leading real estate technology platform in South Asia
            using AI-based tools and smart property solutions.
          </p>
        </div>
      </section>

      {/* STATS */}
      <section className="container">
        <div className="card">
          <h2>10,000+</h2>
          <p>Verified Properties</p>
        </div>

        <div className="card">
          <h2>5,000+</h2>
          <p>Active Users</p>
        </div>

        <div className="card">
          <h2>1,200+</h2>
          <p>Deals Completed</p>
        </div>

        <div className="card">
          <h2>50+</h2>
          <p>Partner Agencies</p>
        </div>
      </section>

      {/* OFFER */}
      <section className="container">
        <div className="card">
          <h3>What We Offer</h3>
          <p>🏠 Residential Properties</p>
          <p>🏢 Commercial Properties</p>
          <p>🌍 Plots & Land</p>
          <p>📊 Market Insights</p>
          <p>🔍 Smart Search System</p>
        </div>

        <div className="card">
          <h3>Key Features</h3>
          <p>✔ Verified Listings</p>
          <p>✔ Secure System</p>
          <p>✔ Fast Search</p>
          <p>✔ Dashboard Control</p>
          <p>✔ 24/7 Support</p>
        </div>
      </section>

      {/* WHY US */}
      <section className="container">
        <div className="card">
          <h3>Why Choose Us?</h3>
          <p>✔ Trusted Platform</p>
          <p>✔ No Fake Listings</p>
          <p>✔ Easy Interface</p>
          <p>✔ Secure Transactions</p>
        </div>

        <div className="card">
          <h3>Our Commitment</h3>
          <p>
            We ensure transparency, accuracy, and trust in every property
            listing.
          </p>
        </div>
      </section>

      {/* TEAM */}
      <section className="container">
        <div className="card">
          <h3>Our Team</h3>
          <p>
            Experienced developers, agents, and consultants working together to
            build a modern real estate platform.
          </p>
        </div>

        <div className="card">
          <h3>Core Values</h3>
          <p>✔ Trust</p>
          <p>✔ Innovation</p>
          <p>✔ Transparency</p>
          <p>✔ Integrity</p>
        </div>
      </section>

      {/* FUTURE */}
      <section className="container">
        <div className="card">
          <h3>Future Plans</h3>
          <p>🚀 AI Recommendations</p>
          <p>🚀 Virtual Tours</p>
          <p>🚀 Mobile App</p>
          <p>🚀 Global Expansion</p>
        </div>

        <div className="card">
          <h3>Technology</h3>
          <p>React, Node.js, MongoDB, Firebase, Cloud</p>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default About;