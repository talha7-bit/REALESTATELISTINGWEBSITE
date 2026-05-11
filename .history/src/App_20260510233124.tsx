import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home/page";
import Dashboard from "./pages/Dashboard/page";
import Login from "./pages/Login/page";
import Signup from "./pages/Signup/page";
import Services from "./pages/Services/page";
import Contact from "./pages/Contact/page";
import About from "./pages/About/page";
import Properties from "./pages/Properties/page";
import Agents from "./pages/Agents/page";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/login" element={<Login />} />

        <Route path="/signup" element={<Signup />} />

        <Route path="/services" element={<Services />} />

        <Route path="/contact" element={<Contact />} />

        <Route path="/about" element={<About />} />

        <Route path="/properties" element={<Properties />} />

        <Route path="/agents" element={<Agents />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;