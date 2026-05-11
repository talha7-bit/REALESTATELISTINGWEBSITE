import Header from "../../components/Header/page";
import Footer from "../../components/Footer/page";

const Signup = () => {
  return (
    <>
      <Header />

      {/* REGISTER SECTION */}
      <section className="container">

        <div className="card">

          <h1>Create New Account</h1>

          <p>
            Register your Dream Homes account
            to explore premium real estate
            opportunities and connect with
            verified property agents.
          </p>

          <input
            type="text"
            placeholder="Enter full name"
          />

          <input
            type="email"
            placeholder="Enter email address"
          />

          <input
            type="password"
            placeholder="Create password"
          />

          <input
            type="password"
            placeholder="Confirm password"
          />

          <button>Create Account</button>

        </div>

        <div className="card">

          <h2>Benefits of Registration</h2>

          <p>✔ Access thousands of listings</p>
          <p>✔ Connect with verified agents</p>
          <p>✔ Save favorite properties</p>
          <p>✔ Get real-time notifications</p>
          <p>✔ Secure property transactions</p>
          <p>✔ Manage property dashboard</p>
          <p>✔ Personalized recommendations</p>

        </div>

      </section>

      {/* WHY JOIN */}
      <section className="container">

        <div className="card">

          <img src="/images/a2.jfif" />

          <h2>Trusted Platform</h2>

          <p>
            Thousands of buyers and investors
            trust Dream Homes for secure,
            transparent, and professional
            real estate services.
          </p>

        </div>

        <div className="card">

          <h2>Our Mission</h2>

          <p>
            We aim to simplify property buying,
            selling, renting, and investing
            using smart digital technologies.
          </p>

          <p>
            Our goal is to provide safe,
            verified, and high-quality
            property solutions for everyone.
          </p>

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
          <p>Happy Users</p>
        </div>

        <div className="card">
          <h1>200+</h1>
          <p>Trusted Agents</p>
        </div>

        <div className="card">
          <h1>50+</h1>
          <p>Cities Covered</p>
        </div>

      </section>

      <Footer />
    </>
  );
};

export default Signup;