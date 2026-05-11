import Header from "../../components/Header/page";
import Footer from "../../components/Footer/page";

const Login = () => {
  return (
    <>
      <Header />

      {/* LOGIN SECTION */}
      <section className="container">

        <div className="card">

          <h1>User Login</h1>

          <p>
            Login to your Dream Homes account
            to manage properties, connect with agents,
            save listings, and access dashboard features.
          </p>

          <input
            type="email"
            placeholder="Enter your email address"
          />

          <input
            type="password"
            placeholder="Enter your password"
          />

          <button>Login Account</button>

          <p style={{ marginTop: "15px" }}>
            Forgot Password?
          </p>

        </div>

        <div className="card">

          <h2>Why Login?</h2>

          <p>✔ Save favorite properties</p>
          <p>✔ Contact professional agents</p>
          <p>✔ Manage property listings</p>
          <p>✔ Get investment updates</p>
          <p>✔ Receive property recommendations</p>
          <p>✔ Access secure dashboard</p>

        </div>

      </section>

      {/* SECURITY */}
      <section className="container">

        <div className="card">

          <h2>Secure Authentication</h2>

          <p>
            Dream Homes uses modern authentication
            systems and encrypted security methods
            to protect your account and personal data.
          </p>

          <p>
            Your information is safe and securely
            stored using advanced technologies.
          </p>

        </div>

        <div className="card">

          <img src="/images/a1.jfif" />

        </div>

      </section>

      <Footer />
    </>
  );
};

export default Login;