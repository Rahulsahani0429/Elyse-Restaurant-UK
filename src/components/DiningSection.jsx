import { Link } from "react-router-dom";
import { images } from "../data.js";
import Reveal from "./Reveal.jsx";

function DiningSection() {
  return (
    <section className="dining luxury-section" id="about">
      <div className="section-grid section-grid--wide">
        <Reveal className="section-copy">
          <span className="gold-rule" />
          <p className="eyebrow">Signature Atmosphere</p>
          <h2>
            Exquisite Dining Experience Fit for <em>Royalty</em>
          </h2>
          <p>
            Enter a room of velvet shadows, polished brass, and slow-burning candlelight.
            Our chefs blend classical discipline with modern restraint, creating menus
            that feel intimate, rare, and gracefully theatrical.
          </p>
          <Link className="btn btn-gold" to="/about">
            Discover Our Story
          </Link>
        </Reveal>

        <Reveal delay={0.15} className="image-frame image-frame--large">
          <img src={images.dining} alt="Premium seared steak plated in a dark fine dining style" />
        </Reveal>
      </div>
    </section>
  );
}

export default DiningSection;
