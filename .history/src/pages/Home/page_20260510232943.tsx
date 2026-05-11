import Header from "../../components/Header/page";
import Footer from "../../components/Footer/page";

const Home = () => {
  return (
    <>
      <Header />

      {/* HERO SECTION */}
      <section className="container">

        <div className="card">

          <h1>Find Your Dream Property Today</h1>

          <p>
            Dream Homes Real Estate provides premium
            residential, commercial, and investment
            properties across Pakistan with secure,
            transparent, and modern real estate solutions.
          </p>

          <p>
            Browse thousands of verified listings including
            luxury villas, apartments, commercial plazas,
            smart homes, and investment properties in top cities.
          </p>

          <input
            type="text"
            placeholder="Search by city, area, or property type"
          />

          <button>Search Property</button>

        </div>

      </section>

      {/* FEATURED CATEGORIES */}
      <section className="container">

        <div className="card">

          <h2>🏠 Luxury Houses</h2>

          <p>
            Explore modern houses with premium interior design,
            gardens, parking areas, smart security systems,
            and luxury living facilities.
          </p>

        </div>

        <div className="card">

          <h2>🏢 Apartments</h2>

          <p>
            Discover affordable and luxury apartments in
            major cities with modern architecture and
            secure environments.
          </p>

        </div>

        <div className="card">

          <h2>🏬 Commercial Properties</h2>

          <p>
            Invest in offices, shopping plazas,
            warehouses, and commercial buildings
            for long-term business growth.
          </p>

        </div>

        <div className="card">

          <h2>🌿 Residential Plots</h2>

          <p>
            Buy residential and commercial plots
            in top investment locations with
            complete legal documentation.
          </p>

        </div>

      </section>

      {/* FEATURED PROPERTIES */}
      <section className="container">

        <div className="card">

          <img src="/images/home1.jfif" />

          <h2>Luxury Smart Villa</h2>

          <p><b>Location:</b> Lahore DHA</p>
          <p><b>Price:</b> $450,000</p>
          <p><b>Bedrooms:</b> 5</p>
          <p><b>Bathrooms:</b> 6</p>

          <p>
            AI-powered smart villa with imported
            interior design, swimming pool,
            landscape garden, and luxury finishing.
          </p>

          <button>View Details</button>

        </div>

        <div className="card">

          <img src="/images/home2.jfif" />

          <h2>Modern Family House</h2>

          <p><b>Location:</b> Islamabad</p>
          <p><b>Price:</b> $220,000</p>
          <p><b>Bedrooms:</b> 4</p>
          <p><b>Bathrooms:</b> 3</p>

          <p>
            Beautiful family house with modern
            kitchen, balcony views, parking space,
            and advanced security systems.
          </p>

          <button>View Details</button>

        </div>

        <div className="card">

          <img src="/images/p3.jfif" />

          <h2>Commercial Investment Plaza</h2>

          <p><b>Location:</b> Karachi</p>
          <p><b>Price:</b> $700,000</p>

          <p>
            Premium commercial plaza suitable
            for offices, shopping malls,
            and investment opportunities.
          </p>

          <button>View Details</button>

        </div>

      </section>

      {/* STATS SECTION */}
      <section className="container">

        <div className="card">
          <h1>10,000+</h1>
          <p>Verified Properties</p>
        </div>

        <div className="card">
          <h1>5,000+</h1>
          <p>Happy Clients</p>
        </div>

        <div className="card">
          <h1>200+</h1>
          <p>Professional Agents</p>
        </div>

        <div className="card">
          <h1>50+</h1>
          <p>Cities Covered</p>
        </div>

      </section>

      {/* WHY CHOOSE US */}
      <section className="container">

        <div className="card">

          <h2>Why Choose Dream Homes?</h2>

          <p>✔ Verified property listings</p>
          <p>✔ Trusted professional agents</p>
          <p>✔ Transparent property pricing</p>
          <p>✔ Secure buying and selling process</p>
          <p>✔ Fast customer support</p>
          <p>✔ Legal documentation assistance</p>
          <p>✔ Smart search and filtering</p>

        </div>

        <div className="card">

          <h2>Our Commitment</h2>

          <p>
            We are committed to providing a secure,
            transparent, and professional real estate
            platform for buyers, sellers, and investors.
          </p>

          <p>
            Every listing is verified carefully to
            ensure authenticity and protect users
            from fraud or misleading information.
          </p>

        </div>

      </section>

      {/* SERVICES */}
      <section className="container">

        <div className="card">

          <h2>Buy Property</h2>

          <p>
            Find verified premium properties
            with complete legal documentation.
          </p>

        </div>

        <div className="card">

          <h2>Sell Property</h2>

          <p>
            List your property and connect
            with thousands of potential buyers.
          </p>

        </div>

        <div className="card">

          <h2>Rent Property</h2>

          <p>
            Discover affordable and luxury
            rental properties in prime locations.
          </p>

        </div>

        <div className="card">

          <h2>Investment Guidance</h2>

          <p>
            Get professional investment advice
            from experienced property consultants.
          </p>

        </div>

      </section>

      {/* CLIENT REVIEWS */}
      <section className="container">

        <div className="card">

          <h2>⭐ Ali Raza</h2>

          <p>
            "Dream Homes helped me find my
            perfect apartment in just 3 days.
            Amazing service and professional agents."
          </p>

        </div>

        <div className="card">

          <h2>⭐ Sarah Khan</h2>

          <p>
            "Very smooth buying process and
            trustworthy property listings.
            Highly recommended platform."
          </p>

        </div>

        <div className="card">

          <h2>⭐ Ahmed Hassan</h2>

          <p>
            "Best real estate investment
            platform in Pakistan with excellent support."
          </p>

        </div>

      </section>

      {/* FUTURE FEATURES */}
      <section className="container">

        <div className="card">

          <h2>Upcoming Features</h2>

          <p>🚀 AI-Based Property Recommendations</p>
          <p>🚀 Virtual Property Tours</p>
          <p>🚀 Smart Price Prediction</p>
          <p>🚀 Real-Time Buyer & Seller Chat</p>
          <p>🚀 Mobile App Launch</p>

        </div>

        <div className="card">

          <h2>Technology Stack</h2>

          <p>⚛ React + TypeScript</p>
          <p>🔥 Firebase Authentication</p>
          <p>🌐 Node.js & Express</p>
          <p>🗄 MongoDB Database</p>
          <p>☁ Cloud Hosting</p>

        </div>

      </section>

      {/* CALL TO ACTION */}
      <section className="container">

        <div className="card">

          <h1>Start Your Property Journey Today</h1>

          <p>
            Join thousands of users already
            using Dream Homes to buy,
            sell, and invest in properties.
          </p>

          <button>Get Started</button>

        </div>

      </section>

      <Footer />
    </>
  );
};

export default Home;