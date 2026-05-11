import Header from "../../components/Header/page";
import Footer from "../../components/Footer/page";

const Services = () => {
  return (
    <>
      <Header />

      <section className="container">

        <div className="card">
          <h2>Buy Property</h2>
          <p>Explore thousands of verified listings including houses, apartments, and commercial plots in top locations.</p>
          <ul>
            <li>100% verified listings</li>
            <li>Affordable pricing options</li>
            <li>Easy documentation support</li>
            <li>Loan assistance available</li>
          </ul>
          <button>Browse Properties</button>
        </div>

        <div className="card">
          <h2>Sell Property</h2>
          <p>List your property and reach thousands of potential buyers instantly with our trusted platform.</p>
          <ul>
            <li>Free property listing</li>
            <li>High visibility marketing</li>
            <li>Fast buyer matching</li>
            <li>Secure deal handling</li>
          </ul>
          <button>List Property</button>
        </div>

        <div className="card">
          <h2>Investment Advisory</h2>
          <p>Get expert advice on real estate investments and maximize your profit with low-risk opportunities.</p>
          <ul>
            <li>Market analysis reports</li>
            <li>High ROI property suggestions</li>
            <li>Risk evaluation</li>
            <li>Long-term investment planning</li>
          </ul>
          <button>Get Advice</button>
        </div>

        <div className="card">
          <h2>Property Management</h2>
          <p>We manage your properties professionally so you can earn passive income without stress.</p>
          <ul>
            <li>Rent collection services</li>
            <li>Tenant management</li>
            <li>Maintenance handling</li>
            <li>Legal compliance support</li>
          </ul>
          <button>Manage Property</button>
        </div>

        <div className="card">
          <h2>Legal Assistance</h2>
          <p>We provide full legal support for safe and secure property transactions.</p>
          <ul>
            <li>Ownership verification</li>
            <li>Contract drafting</li>
            <li>Fraud protection</li>
            <li>Document authentication</li>
          </ul>
          <button>Get Legal Help</button>
        </div>

      </section>

      <Footer />
    </>
  );
};

export default Services;