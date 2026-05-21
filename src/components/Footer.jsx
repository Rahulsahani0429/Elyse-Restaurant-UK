import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-logo">Rasraj</div>
      <p style={{ color: "var(--gold)", fontFamily: "var(--serif)", fontStyle: "italic", marginBottom: 0 }}>
        Restaurant By Farmacy · Jaipur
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
          <p>Hathroi Market, 5, Ajmer Rd</p>
          <p>Patel Colony, Jaipur 302001</p>
          <p>📞 073401 61616</p>
          <p>⏰ Open daily · Closes 11 PM</p>
        </div>
        <div>
          <h3>Reserve a Table</h3>
          <p>Book your table online via EazyDiner or call us directly. Walk-ins welcome during Happy Hours.</p>
          <a
            className="btn btn-outline"
            href="https://www.eazydiner.com"
            target="_blank"
            rel="noreferrer"
          >
            Book on EazyDiner
          </a>
        </div>
      </div>
      <div className="copyright">
        Copyright 2026 Rasraj Restaurant By Farmacy, Jaipur. All Rights Reserved. · Rating ⭐ 4.9 (742 reviews)
      </div>
    </footer>
  );
}

export default Footer;
