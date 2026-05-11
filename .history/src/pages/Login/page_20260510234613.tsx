import Header from "../../components/Header/page";
import Footer from "../../components/Footer/page";

const Login = () => {
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Login submitted!");
  };

  return (
    <>
      <Header />

      <section className="container">
        <div className="card">
          <h2>User Login</h2>

          <form onSubmit={handleLogin}>
            <input type="email" placeholder="Enter Email" />
            <br /><br />

            <input type="password" placeholder="Enter Password" />
            <br /><br />

            <button type="submit">Login</button>
          </form>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Login;