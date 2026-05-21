import { Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { MessageCircle, Phone } from "lucide-react";
import TopInfoBar from "./components/TopInfoBar.jsx";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Menu from "./pages/Menu.jsx";
import Chef from "./pages/Chef.jsx";
import Portfolio from "./pages/Portfolio.jsx";
import Blogs from "./pages/Blogs.jsx";
import Reservation from "./pages/Reservation.jsx";
import ContactPage from "./pages/ContactPage.jsx";
import PrivateDining from "./pages/PrivateDining.jsx";
import Events from "./pages/Events.jsx";

function App() {
  const location = useLocation();

  return (
    <div className="site-shell">
      {/* ── Top Info Bar (always visible above navbar) */}
      <TopInfoBar />

      <ScrollToTop />
      <Navbar />
      <main>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/chef" element={<Chef />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/blogs" element={<Blogs />} />
            <Route path="/reservation" element={<Reservation />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/private-dining" element={<PrivateDining />} />
            <Route path="/events" element={<Events />} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />

      {/* ── Sticky Floating Actions ── */}
      <div className="floating-actions">
        {/* ── Sticky WhatsApp Float */}
        <a
          className="whatsapp-float"
          href="https://wa.me/919113169939?text=Hi%20Kvell%20Bakery%20%26%20Cafe%2C%20I%20want%20to%20order%20food%20or%20reserve%20a%20table."
          target="_blank"
          rel="noreferrer"
          aria-label="Chat on WhatsApp – Kvell Bakery & Cafe"
          title="WhatsApp Us"
        >
          <MessageCircle size={22} />
          <span className="float-label">WhatsApp</span>
        </a>

        {/* ── Sticky Call Float */}
        <a
          className="call-float"
          href="tel:09113169939"
          aria-label="Call Kvell Bakery & Cafe – 091131 69939"
          title="Call 091131 69939"
        >
          <Phone size={20} />
          <span className="float-label">Call Us</span>
        </a>
      </div>
    </div>
  );
}

export default App;
