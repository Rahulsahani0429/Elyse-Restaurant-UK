import { Link } from "react-router-dom";
import Reveal from "./Reveal.jsx";
import { restaurantInfo } from "../data.js";

function OpeningHours() {
  return (
    <section className="hours-section section-dark" id="pages">
      <Reveal className="hours-card">
        <p className="eyebrow">Always Welcoming You</p>
        <h2>Opening Hours</h2>
        <div className="hours-list">
          {restaurantInfo.hours.map((h) => (
            <p key={h.days}>
              <span>{h.days}</span>
              <strong>{h.time}</strong>
            </p>
          ))}
        </div>
        <p style={{ color: "var(--muted)", marginBottom: "28px", fontSize: "0.9rem" }}>
          📍 {restaurantInfo.address}
        </p>
        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", justifyContent: "center" }}>
          <Link
            className="btn btn-gold"
            to="/reservation"
          >
            Reserve Table
          </Link>
          <a className="btn btn-outline" href={restaurantInfo.phoneLink}>
            📞 {restaurantInfo.phone}
          </a>
        </div>
      </Reveal>
    </section>
  );
}

export default OpeningHours;
