import { Link } from "react-router-dom";
import { MapPin, Phone, Clock3, Instagram, Facebook } from "lucide-react";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-logo">Elyse</div>
      <p style={{ color: "var(--gold)", fontFamily: "var(--serif)", fontStyle: "italic", marginBottom: 0 }}>
        Restaurant · Lyndhurst, Hampshire
      </p>
      <div className="footer-divider" />
      <div className="footer-grid">
        <div>
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/menu">Our Menu</Link>
          <Link to="/chef">The Chef</Link>
          <Link to="/portfolio">Gallery</Link>
          <Link to="/reservation">Reservation</Link>
        </div>
        <div>
          <h3>Visit Us</h3>
          <p style={{ display: "flex", gap: "8px", alignItems: "flex-start" }}>
            <MapPin size={15} style={{ flexShrink: 0, marginTop: 3, color: "var(--gold)" }} />
            16 High Street, Lyndhurst<br />SO43 7BD, United Kingdom
          </p>
          <p style={{ display: "flex", gap: "8px", alignItems: "center" }}>
            <Phone size={15} style={{ flexShrink: 0, color: "var(--gold)" }} />
            <a href="tel:+442382513220">+44 23 8251 3220</a>
          </p>
          <p style={{ display: "flex", gap: "8px", alignItems: "center" }}>
            <Clock3 size={15} style={{ flexShrink: 0, color: "var(--gold)" }} />
            Mon–Fri: 12–3 PM · 6–11 PM
          </p>
          <p style={{ paddingLeft: "23px" }}>Sat–Sun: 12 PM – 11 PM</p>
        </div>
        <div>
          <h3>Reserve a Table</h3>
          <p>Book your luxury dining experience at Elyse. Available for lunch, dinner and private events.</p>
          <Link
            className="btn btn-gold"
            to="/reservation"
            style={{ display: "inline-flex", marginBottom: "14px" }}
          >
            Book Now
          </Link>
          <div style={{ display: "flex", gap: "14px", marginTop: "8px" }}>
            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              style={{ color: "var(--gold)", transition: "opacity .2s" }}
              onMouseEnter={e => e.currentTarget.style.opacity = "0.7"}
              onMouseLeave={e => e.currentTarget.style.opacity = "1"}
            >
              <Instagram size={22} />
            </a>
            <a
              href="https://www.facebook.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              style={{ color: "var(--gold)", transition: "opacity .2s" }}
              onMouseEnter={e => e.currentTarget.style.opacity = "0.7"}
              onMouseLeave={e => e.currentTarget.style.opacity = "1"}
            >
              <Facebook size={22} />
            </a>
          </div>
        </div>
      </div>
      <div className="copyright">
        Copyright © 2026 Elyse Restaurant, Lyndhurst SO43 7BD, United Kingdom. All Rights Reserved. · ⭐ 5.0 Rated ({200}+ reviews)
      </div>
    </footer>
  );
}

export default Footer;
