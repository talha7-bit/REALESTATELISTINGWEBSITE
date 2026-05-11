import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav>
      <Link to="/">Home</Link>
      <Link to="/dashboard">Dashboard</Link>
      <Link to="/contact">Contact</Link>
      <Link to="/login">Login</Link>
      <Link to="/signup">Signup</Link>
      <Link to="/about">About</Link>
      <Link to="/properties">Properties</Link>
      <Link to="/agents">Agents</Link>
      <Link to="/cart">Cart</Link>
    </nav>
  );
};

export default Navbar;