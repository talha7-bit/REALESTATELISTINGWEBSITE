import Header from "../../components/Header/page";
import Footer from "../../components/Footer/page";

const About = () => {
  return (
    <>
      <Header />

      {/* HERO SECTION */}
      <section className="container">

        <div className="card">

          <h2>About Dream Homes Real Estate</h2>

          <p>
            Dream Homes Real Estate is one of the leading
            digital property marketplaces designed to connect
            buyers, sellers, investors, and real estate agents
            through a secure and modern platform.
          </p>

          <p>
            Our mission is to simplify the property buying and
            selling experience using modern technology,
            verified property listings, and transparent
            communication.
          </p>

        </div>

      </section>

      {/* COMPANY STORY */}
      <section className="container">

        <div className="card">

          <h2>Our Story</h2>

          <p>
            Dream Homes started with the vision of transforming
            traditional real estate systems into a modern
            digital platform where users can confidently search,
            compare, and invest in properties.
          </p>

          <p>
            We noticed that many buyers faced issues such as
            fake listings, hidden charges, and lack of trusted
            agents. Our platform was created to solve these
            problems by providing verified listings and secure
            communication.
          </p>

        </div>

        <div className="card">

          <img src="/images/p4.jfif" />

        </div>

      </section>

      {/* MISSION & VISION */}
      <section className="container">

        <div className="card">

          <h2>Our Mission</h2>

          <p>
            To create a transparent, reliable, and secure
            property marketplace where users can easily
            buy, sell, rent, and invest in real estate.
          </p>

          <p>
            We focus on customer trust, innovation,
            and quality services for all users.
          </p>

        </div>

        <div className="card">

          <h2>Our Vision</h2>

          <p>
            Our vision is to become the largest smart real
            estate platform in Pakistan and expand globally
            using AI-powered recommendations, analytics,
            and virtual property tours.
          </p>

        </div>

      </section>

      {/* SERVICES */}
      <section className="container">

        <div className="card">

          <h2>What We Offer</h2>

          <p>✔ Residential Properties</p>
          <p>✔ Commercial Buildings</p>
          <p>✔ Apartments & Villas</p>
          <p>✔ Property Investment Guidance</p>
          <p>✔ Verified Real Estate Agents</p>
          <p>✔ Property Documentation Support</p>

        </div>

        <div className="card">

          <h2>Platform Features</h2>

          <p>✔ Smart Search Filters</p>
          <p>✔ Real-Time Property Updates</p>
          <p>✔ Secure User Authentication</p>
          <p>✔ Responsive Design</p>
          <p>✔ Easy Dashboard Management</p>
          <p>✔ Fast Customer Support</p>

        </div>

      </section>

      {/* STATS */}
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

      {/* TEAM */}
      <section className="container">

        <div className="card">

          <img src="/images/a1.jfif" />

          <h2>Professional Team</h2>

          <p>
            Our team consists of experienced developers,
            designers, consultants, and property experts
            working together to provide users with the best
            real estate experience.
          </p>

        </div>

        <div className="card">

          <img src="/images/a2.jfif" />

          <h2>Trusted Agents</h2>

          <p>
            We collaborate with verified and experienced
            agents to ensure transparent communication
            and secure property deals for every client.
          </p>

        </div>

      </section>

      {/* FUTURE GOALS */}
      <section className="container">

        <div className="card">

          <h2>Future Goals</h2>

          <p>🚀 AI-Based Property Recommendations</p>
          <p>🚀 Virtual 3D Property Tours</p>
          <p>🚀 Mobile App Development</p>
          <p>🚀 International Property Listings</p>
          <p>🚀 Real-Time Buyer & Seller Chat</p>

        </div>

        <div className="card">

          <h2>Technology Stack</h2>

          <p>💻 React + TypeScript</p>
          <p>🔥 Firebase Authentication</p>
          <p>🌐 Node.js & Express</p>
          <p>🗄 MongoDB Database</p>
          <p>☁ Cloud Deployment</p>

        </div>

      </section>

      <Footer />
    </>
  );
};

export default About;