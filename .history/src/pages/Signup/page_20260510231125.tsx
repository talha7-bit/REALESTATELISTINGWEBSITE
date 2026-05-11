import Header from "../../components/Header/page";
import Footer from "../../components/Footer/page";

const Signup = () => {
  return (
    <>
      <Header />

      <section className="container">

        <div className="card">

          <h2>Create Account</h2>

          <input type="text" placeholder="Full Name" />

          <input type="email" placeholder="Email" />

          <input type="password" placeholder="Password" />

          <button>Register</button>

        </div>

      </section>

      <Footer />
    </>
  );
};

export default Signup;