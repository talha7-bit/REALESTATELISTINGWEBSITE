import Header from "../../components/Header/page";
import Footer from "../../components/Footer/page";

const Agents = () => {
  return (
    <>
      <Header />

      {/* INTRO */}
      <section className="container">
        <div className="card">
          <h2>Meet Our Agents</h2>

          <p>
            Our professional agents help you buy, sell, and invest in properties
            with trust and confidence.
          </p>
        </div>
      </section>

      {/* AGENTS */}
      <section className="container">
        <div className="card">
          <img src="/images/a1.jfif" />
          <h3>John Smith</h3>
          <p>Senior Consultant</p>
          <button>Contact</button>
        </div>

        <div className="card">
          <img src="/images/a2.jfif" />
          <h3>Sarah Khan</h3>
          <p>Property Advisor</p>
          <button>Contact</button>
        </div>

        <div className="card">
          <img src="/images/a3.jfif" />
          <h3>Ali Raza</h3>
          <p>Investment Specialist</p>
          <button>Contact</button>
        </div>
      </section>

      {/* WHY AGENTS */}
      <section className="container">
        <div className="card">
          <h2>Why Trust Our Agents?</h2>
          <p>✔ Verified professionals</p>
          <p>✔ Secure deals</p>
          <p>✔ Expert guidance</p>
        </div>

        <div className="card">
          <h2>Support</h2>
          <p>We help you from search to final deal.</p>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Agents;