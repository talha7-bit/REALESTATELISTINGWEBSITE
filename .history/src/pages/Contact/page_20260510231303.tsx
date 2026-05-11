import Header from "../../components/Header/page";
import Footer from "../../components/Footer/page";

const Contact = () => {
  return (
    <>
      <Header />

      <section className="container">

        <div className="card">

          <h2>Contact Us</h2>

          <input type="text" placeholder="Name" />

          <input type="email" placeholder="Email" />

          <textarea rows={5} placeholder="Message"></textarea>

          <button>Send Message</button>

        </div>

      </section>

      <Footer />
    </>
  );
};

export default Contact;