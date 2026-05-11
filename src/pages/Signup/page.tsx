import Header from "../../components/Header/page";
import Footer from "../../components/Footer/page";

const Signup = () => {
  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Account created!");
  };

  return (
    <>
      <Header />

      <section className="container">
        <div className="card">
          <h2>Register User</h2>

          <form onSubmit={handleRegister}>
            <input type="text" placeholder="Full Name" />
            <br /><br />

            <input type="email" placeholder="Email Address" />
            <br /><br />

            <input type="password" placeholder="Password" />
            <br /><br />

            <button type="submit">Register</button>
          </form>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Signup;