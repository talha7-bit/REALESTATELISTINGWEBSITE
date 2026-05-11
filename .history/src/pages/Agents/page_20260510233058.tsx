// src/pages/Agents/page.tsx

import Header from "../../components/Header/page";
import Navbar from "../../components/Navbar/page";
import Footer from "../../components/Footer/page";

const Agents = () => {
  return (
    <>
      <Header />

      <Navbar />

      {/* HERO SECTION */}
      <section className="container">
        <div className="card" style={{ width: "100%" }}>
          <h2>Meet Our Professional Real Estate Agents</h2>

          <p>
            Dream Homes Real Estate is powered by a team of highly experienced,
            trusted, and certified real estate professionals dedicated to
            helping clients buy, sell, rent, and invest in premium properties
            across Pakistan.
          </p>

          <p>
            Our agents specialize in luxury homes, commercial investments,
            rental properties, plots, overseas investment opportunities, and
            smart property consultation services.
          </p>

          <p>
            Every agent on our platform is verified, professionally trained, and
            experienced in market analysis, client handling, negotiation, and
            legal property documentation.
          </p>

          <button>Explore Our Agents</button>
        </div>
      </section>

      {/* FEATURED AGENTS */}
      <section className="container">
        {/* AGENT 1 */}
        <div className="card">
          <img src="/images/a1.jfif" alt="Agent" />

          <h3>John Smith</h3>

          <p>
            <b>Position:</b> Senior Property Consultant
          </p>

          <p>
            <b>Experience:</b> 12+ Years
          </p>

          <p>
            <b>Specialization:</b> Luxury Villas & Commercial Investments
          </p>

          <p>
            <b>Location:</b> Lahore DHA
          </p>

          <p>
            <b>Languages:</b> English, Urdu
          </p>

          <p>
            <b>Deals Closed:</b> 500+
          </p>

          <p>
            <b>Client Satisfaction:</b> 98%
          </p>

          <p>
            John Smith is one of the top-performing real estate consultants on
            our platform. He has successfully managed luxury residential and
            commercial investment projects worth millions of dollars.
          </p>

          <p>
            His strong negotiation skills and deep market knowledge help clients
            make profitable and secure property investments.
          </p>

          <button>Contact Agent</button>
        </div>

        {/* AGENT 2 */}
        <div className="card">
          <img src="/images/a2.jfif" alt="Agent" />

          <h3>Sarah Khan</h3>

          <p>
            <b>Position:</b> Residential Property Advisor
          </p>

          <p>
            <b>Experience:</b> 8+ Years
          </p>

          <p>
            <b>Specialization:</b> Family Homes & Apartments
          </p>

          <p>
            <b>Location:</b> Islamabad
          </p>

          <p>
            <b>Languages:</b> Urdu, English
          </p>

          <p>
            <b>Properties Managed:</b> 300+
          </p>

          <p>
            <b>Customer Rating:</b> ⭐⭐⭐⭐⭐
          </p>

          <p>
            Sarah Khan specializes in helping families find comfortable,
            affordable, and secure homes in premium residential areas.
          </p>

          <p>
            She provides complete support including property selection,
            documentation, legal verification, and final deal closing.
          </p>

          <button>Contact Agent</button>
        </div>

        {/* AGENT 3 */}
        <div className="card">
          <img src="/images/a3.jfif" alt="Agent" />

          <h3>Ali Raza</h3>

          <p>
            <b>Position:</b> Investment Property Specialist
          </p>

          <p>
            <b>Experience:</b> 6+ Years
          </p>

          <p>
            <b>Specialization:</b> Plots & Investment Opportunities
          </p>

          <p>
            <b>Location:</b> Karachi
          </p>

          <p>
            <b>Languages:</b> Urdu, English
          </p>

          <p>
            <b>ROI Projects:</b> 150+
          </p>

          <p>
            <b>Client Reviews:</b> Excellent
          </p>

          <p>
            Ali Raza helps investors identify high-return real estate projects
            and profitable investment opportunities in rapidly growing urban
            areas.
          </p>

          <p>
            His expertise in investment planning and market prediction enables
            clients to maximize long-term returns safely.
          </p>

          <button>Contact Agent</button>
        </div>
      </section>

      {/* MORE AGENTS */}
      <section className="container">
        {/* AGENT 4 */}
        <div className="card">
          <img src="/images/a1.jfif" alt="Agent" />

          <h3>Fatima Noor</h3>

          <p>
            <b>Position:</b> Senior Urban Housing Advisor
          </p>

          <p>
            <b>Experience:</b> 10+ Years
          </p>

          <p>
            <b>Specialization:</b> Apartments & Smart Housing
          </p>

          <p>
            <b>Location:</b> Lahore
          </p>

          <p>
            <b>Projects Completed:</b> 400+
          </p>

          <p>
            Fatima Noor is highly experienced in urban residential housing and
            smart apartment projects. She assists clients in selecting modern
            homes according to lifestyle and budget requirements.
          </p>

          <button>Contact Agent</button>
        </div>

        {/* AGENT 5 */}
        <div className="card">
          <img src="/images/a2.jfif" alt="Agent" />

          <h3>Ahmed Hassan</h3>

          <p>
            <b>Position:</b> Commercial Sales Executive
          </p>

          <p>
            <b>Experience:</b> 9+ Years
          </p>

          <p>
            <b>Specialization:</b> Commercial Buildings & Offices
          </p>

          <p>
            <b>Location:</b> Rawalpindi
          </p>

          <p>
            Ahmed Hassan specializes in commercial real estate projects
            including plazas, office spaces, shopping malls, and business
            centers.
          </p>

          <p>
            He assists entrepreneurs and companies in securing profitable
            business locations with high commercial value.
          </p>

          <button>Contact Agent</button>
        </div>

        {/* AGENT 6 */}
        <div className="card">
          <img src="/images/a3.jfif" alt="Agent" />

          <h3>Usman Tariq</h3>

          <p>
            <b>Position:</b> Overseas Investment Consultant
          </p>

          <p>
            <b>Experience:</b> 7+ Years
          </p>

          <p>
            <b>Specialization:</b> Overseas Pakistanis Investment
          </p>

          <p>
            <b>Location:</b> Dubai / Lahore
          </p>

          <p>
            Usman works with overseas Pakistani clients looking to invest in
            secure and profitable real estate opportunities within Pakistan.
          </p>

          <p>
            He provides remote consultation, virtual property tours, and legal
            investment guidance for international buyers.
          </p>

          <button>Contact Agent</button>
        </div>
      </section>

      {/* WHY OUR AGENTS */}
      <section className="container">
        <div className="card">
          <h2>Why Our Agents Are Trusted</h2>

          <p>✔ Professionally trained consultants</p>
          <p>✔ Verified and experienced agents</p>
          <p>✔ Transparent communication</p>
          <p>✔ Legal property verification support</p>
          <p>✔ Strong negotiation expertise</p>
          <p>✔ Secure buying and selling process</p>
          <p>✔ Complete documentation assistance</p>
          <p>✔ 24/7 customer support</p>
          <p>✔ Investment consultation services</p>
          <p>✔ High customer satisfaction ratio</p>
        </div>

        <div className="card">
          <h2>Agent Responsibilities</h2>

          <p>
            Our agents guide clients through every stage of the property buying
            and selling process.
          </p>

          <p>✔ Property Search & Recommendations</p>
          <p>✔ Budget Planning Assistance</p>
          <p>✔ Market Analysis & Insights</p>
          <p>✔ Site Visits & Property Tours</p>
          <p>✔ Legal Verification Support</p>
          <p>✔ Negotiation Between Buyers & Sellers</p>
          <p>✔ Documentation & Agreement Handling</p>
          <p>✔ Final Deal Execution</p>
        </div>
      </section>

      {/* PERFORMANCE STATS */}
      <section className="container">
        <div className="card">
          <h2>500+</h2>
          <p>Professional Agents</p>
        </div>

        <div className="card">
          <h2>10,000+</h2>
          <p>Properties Managed</p>
        </div>

        <div className="card">
          <h2>95%</h2>
          <p>Successful Deal Ratio</p>
        </div>

        <div className="card">
          <h2>24/7</h2>
          <p>Client Support</p>
        </div>
      </section>

      {/* TRAINING SECTION */}
      <section className="container">
        <div className="card" style={{ width: "100%" }}>
          <h2>Professional Training & Development</h2>

          <p>
            Dream Homes continuously trains its agents through workshops,
            seminars, and advanced real estate certification programs.
          </p>

          <p>
            Our professionals stay updated with the latest market trends,
            property regulations, investment strategies, and customer service
            techniques to provide world-class assistance.
          </p>

          <p>
            We believe that highly trained agents create better experiences,
            stronger trust, and more successful real estate transactions.
          </p>
        </div>
      </section>

      {/* CLIENT REVIEWS */}
      <section className="container">
        <div className="card">
          <h3>Client Review</h3>

          <p>
            "The agents at Dream Homes are extremely professional and helpful.
            They helped me purchase my dream home without any stress."
          </p>

          <p>
            <b>- Ahmed Raza</b>
          </p>
        </div>

        <div className="card">
          <h3>Client Review</h3>

          <p>
            "Excellent communication and honest guidance throughout the entire
            buying process. Highly recommended platform."
          </p>

          <p>
            <b>- Sarah Ali</b>
          </p>
        </div>

        <div className="card">
          <h3>Client Review</h3>

          <p>
            "Their investment consultants helped me secure a profitable
            commercial property with excellent future value."
          </p>

          <p>
            <b>- Usman Khan</b>
          </p>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="container">
        <div className="card" style={{ width: "100%" }}>
          <h2>Need Professional Property Guidance?</h2>

          <p>
            Contact our expert agents today and get personalized consultation
            for buying, selling, renting, or investing in premium real estate
            properties.
          </p>

          <p>
            Our professionals are always ready to help you make secure and
            profitable property decisions.
          </p>

          <button>Connect With Agents</button>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Agents;