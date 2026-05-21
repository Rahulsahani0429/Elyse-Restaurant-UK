import { images } from "../data.js";
import Reveal from "./Reveal.jsx";

function Specialties() {
  return (
    <section className="specialties luxury-section" id="chef">
      <span className="scroll-anchor" id="portfolio" aria-hidden="true" />
      <div className="specialties-wrap">
        <Reveal className="specialties-copy">
          <p className="eyebrow">Our Craft</p>
          <h2>
            Our <em>Specialties</em>
          </h2>
          <p>
            A curated expression of fire, season, and texture. Each plate is finished
            tableside with a precise touch of aroma, crunch, acidity, and gold-lit drama.
          </p>
        </Reveal>

        <div className="specialty-images">
          <Reveal className="specialty-card">
            <img src={images.specialtyPlate} alt="Close-up fine dining specialty plate" />
            <div>
              <span>Flame Seared</span>
              <strong>Black Truffle Steak</strong>
            </div>
          </Reveal>

          <div className="ornament" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>

          <Reveal delay={0.2} className="specialty-card specialty-card--tall">
            <img src={images.chef} alt="Chef preparing a luxury tasting menu dish" />
            <div>
              <span>Chef's Table</span>
              <strong>Seasonal Tasting Ritual</strong>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default Specialties;
