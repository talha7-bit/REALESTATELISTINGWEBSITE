import Header from "../../components/Header/page";
import Footer from "../../components/Footer/page";

const Properties = () => {
  return (
    <>
      <Header />

      {/* INTRO */}
      <section className="container">
        <div className="card">
          <h2>Explore Premium Properties</h2>

          <p>
            Browse luxury homes, apartments, villas, and commercial properties
            across Pakistan.
          </p>

          <input type="text" placeholder="Search by city or type" />
          <button>Search</button>
        </div>
      </section>

      {/* LISTINGS */}
      <section className="container">
        <div className="card">
          <img src="/images/p1.jfif" />
          <h3>Modern Apartment</h3>
          <p>Location: Islamabad</p>
          <p>Price: $120,000</p>
          <p>Bedrooms: 3</p>
          <button>View</button>
        </div>

        <div className="card">
          <img src="/images/p2.jfif" />
          <h3>Luxury House</h3>
          <p>Location: Lahore</p>
          <p>Price: $250,000</p>
          <button>View</button>
        </div>

        <div className="card">
          <img src="/images/p3.jfif" />
          <h3>Commercial Plaza</h3>
          <p>Location: Karachi</p>
          <p>Price: $500,000</p>
          <button>View</button>
        </div>
      </section>

      {/* DETAILS */}
      <section className="container">
        <div className="card">
          <img src="/images/p4.jfif" />
          <h2>Luxury Mansion</h2>
          <p>Smart home with pool and automation</p>
          <button>Book Visit</button>
        </div>

        <div className="card">
          <h2>Features</h2>
          <p>✔ Smart Home</p>
          <p>✔ Security</p>
          <p>✔ Luxury Interior</p>
        </div>
      </section>

      {/* GALLERY */}
      <section className="container">
        <div className="card">
          <img src="/images/home1.jfif" />
          <h3>Living Room</h3>
        </div>

        <div className="card">
          <img src="/images/home2.jfif" />
          <h3>Kitchen</h3>
        </div>
      </section>

      {/* INVESTMENT */}
      <section className="container">
        <div className="card">
          <h2>Why Invest?</h2>
          <p>Safe and profitable investment opportunities</p>
        </div>

        <div className="card">
          <h2>Nearby Facilities</h2>
          <p>Schools, Hospitals, Malls, Transport</p>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="container">
        <div className="card">
          <h3>Ahmed</h3>
          <p>Great platform</p>
        </div>

        <div className="card">
          <h3>Sarah</h3>
          <p>Very smooth experience</p>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Properties;