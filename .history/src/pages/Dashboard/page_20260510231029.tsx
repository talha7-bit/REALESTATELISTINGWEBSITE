import Header from "../../components/Header/page";
import Footer from "../../components/Footer/page";

const Home = () => {
  return (
    <>
      <Header />

      <section className="container">

        <div className="card">
          <h2>Find Your Dream Property</h2>

          <p>
            Browse luxury villas, apartments and
            investment properties across Pakistan.
          </p>

          <input type="text" placeholder="Search Property" />

          <button>Search</button>
        </div>

        <div className="card">
          <img src="/images/home1.jfif" />

          <h3>Luxury Villa</h3>

          <p>Lahore DHA</p>

          <button>View Details</button>
        </div>

        <div className="card">
          <img src="/images/home2.jfif" />

          <h3>Modern Apartment</h3>

          <p>Islamabad</p>

          <button>View Details</button>
        </div>

      </section>

      <Footer />
    </>
  );
};

export default Home;