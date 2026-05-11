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

export default Properties;import Header from "../../components/Header/page";
import Footer from "../../components/Footer/page";

const Properties = () => {
  return (
    <>
      <Header />

      {/* HERO SECTION */}
      <section className="container">

        <div className="card">

          <h2>Explore Premium Properties</h2>

          <p>
            Browse luxury homes, apartments,
            villas, commercial buildings,
            and investment opportunities
            across Pakistan.
          </p>

          <input type="text" placeholder="Search by city or property type" />

          <button>Search Property</button>

        </div>

      </section>

      {/* PROPERTY LISTINGS */}
      <section className="container">

        <div className="card">

          <img src="/images/p1.jfif" />

          <h2>Modern Apartment</h2>

          <p><b>Location:</b> Islamabad</p>
          <p><b>Price:</b> $120,000</p>
          <p><b>Bedrooms:</b> 3</p>
          <p><b>Bathrooms:</b> 2</p>
          <p><b>Area:</b> 1800 sq ft</p>

          <p>
            Beautiful modern apartment with
            luxury interior design, balcony view,
            parking space, and security system.
          </p>

          <button>View Details</button>

        </div>

        <div className="card">

          <img src="/images/p2.jfif" />

          <h2>Luxury Family House</h2>

          <p><b>Location:</b> Lahore DHA</p>
          <p><b>Price:</b> $250,000</p>
          <p><b>Bedrooms:</b> 5</p>
          <p><b>Bathrooms:</b> 4</p>
          <p><b>Garage:</b> 2 Cars</p>

          <p>
            Spacious luxury family house with
            modern architecture, private garden,
            smart security system, and imported
            kitchen design.
          </p>

          <button>View Details</button>

        </div>

        <div className="card">

          <img src="/images/p3.jfif" />

          <h2>Commercial Plaza</h2>

          <p><b>Location:</b> Karachi</p>
          <p><b>Price:</b> $500,000</p>
          <p><b>Floors:</b> 5</p>
          <p><b>Parking:</b> Basement Parking</p>

          <p>
            Premium commercial building suitable
            for offices, shopping centers, and
            investment opportunities with high ROI.
          </p>

          <button>View Details</button>

        </div>

      </section>

      {/* PROPERTY DETAILS */}
      <section className="container">

        <div className="card">

          <img src="/images/p4.jfif" />

          <h2>Luxury Smart Mansion</h2>

          <p>
            Premium smart mansion with modern
            architecture and advanced AI-powered
            home automation system.
          </p>

          <p><b>Bedrooms:</b> 6 Master Bedrooms</p>
          <p><b>Bathrooms:</b> 7 Luxury Bathrooms</p>
          <p><b>Swimming Pool:</b> Infinity Pool</p>
          <p><b>Parking:</b> 4 Car Garage</p>
          <p><b>Security:</b> Smart Surveillance</p>
          <p><b>Area:</b> 6000 sq ft</p>

          <button>Book Visit</button>

        </div>

        <div className="card">

          <h2>Property Features</h2>

          <p>✔ Smart Home Automation</p>
          <p>✔ Imported Interior Design</p>
          <p>✔ Landscape Garden</p>
          <p>✔ High-Speed Internet</p>
          <p>✔ 24/7 Security System</p>
          <p>✔ Luxury Furniture</p>
          <p>✔ Solar Power Backup</p>

        </div>

      </section>

      {/* GALLERY */}
      <section className="container">

        <div className="card">

          <img src="/images/p6.jfif" />

          <h2>Luxury Living Room</h2>

          <p>
            Elegant living room with premium
            furniture and imported lighting.
          </p>

        </div>

        <div className="card">

          <img src="/images/home1.jfif" />

          <h2>Modern Kitchen</h2>

          <p>
            Fully equipped kitchen with smart
            appliances and imported cabinets.
          </p>

        </div>

        <div className="card">

          <img src="/images/home2.jfif" />

          <h2>Master Bedroom</h2>

          <p>
            Spacious master bedroom with
            balcony and luxury finishing.
          </p>

        </div>

      </section>

      {/* INVESTMENT */}
      <section className="container">

        <div className="card">

          <h2>Why Invest With Us?</h2>

          <p>
            Dream Homes provides trusted and
            verified property investment
            opportunities with complete
            legal documentation support.
          </p>

          <p>
            Our professional consultants help
            clients maximize investment returns
            and choose the best locations.
          </p>

        </div>

        <div className="card">

          <h2>Nearby Facilities</h2>

          <p>✔ Schools & Universities</p>
          <p>✔ Hospitals</p>
          <p>✔ Shopping Malls</p>
          <p>✔ Fitness Clubs</p>
          <p>✔ Public Transport</p>

        </div>

      </section>

      {/* CLIENT REVIEWS */}
      <section className="container">

        <div className="card">

          <h2>Ahmed Raza</h2>

          <p>
            "Professional platform with amazing
            property options and excellent support."
          </p>

        </div>

        <div className="card">

          <h2>Sarah Khan</h2>

          <p>
            "Smooth buying process and
            trustworthy property listings."
          </p>

        </div>

        <div className="card">

          <h2>Ali Hassan</h2>

          <p>
            "Best real estate investment
            experience in Pakistan."
          </p>

        </div>

      </section>

      <Footer />
    </>
  );
};

export default Properties;