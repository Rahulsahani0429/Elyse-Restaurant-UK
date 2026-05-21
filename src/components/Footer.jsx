import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-logo">Kvell</div>
      <p style={{ color: "var(--gold)", fontFamily: "var(--serif)", fontStyle: "italic", marginBottom: 0 }}>
        Bakery &amp; Cafe · Siwan, Bihar
      </p>
      <div className="footer-divider" />
      <div className="footer-grid">
        <div>
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/menu">Food Menu</Link>
          <Link to="/reservation">Reservation</Link>
        </div>
        <div>
          <h3>Visit Us</h3>
          <p>Nai Basti, Malviya Nagar</p>
          <p>Siwan, Bihar 841226</p>
          <p>📞 091131 69939</p>
          <p>⏰ Open Fri–Wed · 10 AM – 10 PM</p>
        </div>
        <div>
          <h3>Reserve a Table</h3>
          <p>WhatsApp us or call directly to reserve your table. Dine-in, Takeaway &amp; No-contact delivery available.</p>
          <a
            className="btn btn-outline"
            href="https://wa.me/919113169939?text=Hi%20Kvell%20Bakery%20%26%20Cafe%2C%20I%20want%20to%20order%20food%20or%20reserve%20a%20table."
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp Us
          </a>
        </div>
      </div>
      <div className="copyright">
        Copyright 2026 Kvell Bakery &amp; Cafe, Siwan, Bihar. All Rights Reserved. · Rating ⭐ 4.6 (75+ reviews)
      </div>
    </footer>
  );
}

export default Footer;
