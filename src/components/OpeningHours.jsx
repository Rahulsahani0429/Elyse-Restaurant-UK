import Reveal from "./Reveal.jsx";
import { restaurantInfo } from "../data.js";

function OpeningHours() {
  return (
    <section className="hours-section section-dark" id="pages">
      <Reveal className="hours-card">
        <p className="eyebrow">Always Welcoming You</p>
        <h2>Opening Hours</h2>
        <div className="hours-list">
          <p>
            <span>Monday – Sunday</span>
            <strong>12 PM – 11 PM</strong>
          </p>
          <p>
            <span>Happy Hours</span>
            <strong>3 PM – 7 PM</strong>
          </p>
        </div>
        <p style={{ color: "var(--muted)", marginBottom: "28px", fontSize: "0.9rem" }}>
          📍 Hathroi Market, 5, Ajmer Rd, Patel Colony, Jaipur 302001
        </p>
        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", justifyContent: "center" }}>
          <a className="btn btn-gold" href="https://www.eazydiner.com" target="_blank" rel="noreferrer">
            Reserve a Table
          </a>
          <a className="btn btn-outline" href={restaurantInfo.directionsLink} target="_blank" rel="noreferrer">
            Get Directions
          </a>
        </div>
      </Reveal>
    </section>
  );
}

export default OpeningHours;
