import Header from "../../components/Header/page";
import Footer from "../../components/Footer/page";

const Services = () => {
  return (
    <>
      <Header />

      <section className="container">

        <div className="card">
          <h2>Buy Property</h2>
          <p>Verified premium properties.</p>
        </div>

        <div className="card">
          <h2>Sell Property</h2>
          <p>Reach thousands of buyers.</p>
        </div>

        <div className="card">
          <h2>Investment</h2>
          <p>Best investment opportunities.</p>
        </div>

      </section>

      <Footer />
    </>
  );
};

export default Services;