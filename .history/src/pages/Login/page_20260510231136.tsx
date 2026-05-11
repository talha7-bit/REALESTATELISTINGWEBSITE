import Header from "../../components/Header/page";
import Footer from "../../components/Footer/page";

const Login = () => {
  return (
    <>
      <Header />

      <section className="container">

        <div className="card">

          <h2>Login</h2>

          <input type="email" placeholder="Email" />

          <input type="password" placeholder="Password" />

          <button>Login</button>

        </div>

      </section>

      <Footer />
    </>
  );
};

export default Login;