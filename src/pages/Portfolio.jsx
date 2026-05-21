import { useState } from "react";
import { Link } from "react-router-dom";
import PageTransition from "../components/PageTransition.jsx";
import PageHero from "../components/PageHero.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import LuxuryCard from "../components/LuxuryCard.jsx";
import ImageShowcase from "../components/ImageShowcase.jsx";
import Reveal from "../components/Reveal.jsx";
import { banners, foodCollections, galleryImages } from "../data.js";

const filters = ["All", "Interior", "Food", "Events", "Chef", "Private Dining"];

function Portfolio() {
  const [active, setActive] = useState("All");
  const images = active === "All" ? galleryImages : galleryImages.filter(([type]) => type === active);

  return (
    <PageTransition>
      <PageHero eyebrow="Portfolio" title="Gallery Of" highlight="Golden Evenings" copy="Interior mood, food craft, private salons, and the cinematic details guests remember." images={banners.portfolio} />
      <section className="page-section">
        <div className="tabs">
          {filters.map((filter) => <button key={filter} className={active === filter ? "is-active" : ""} onClick={() => setActive(filter)}>{filter}</button>)}
        </div>
        <div className="masonry-gallery">
          {images.map(([type, image], index) => (
            <Reveal key={`${type}-${image}`} delay={index * 0.04} className="masonry-item">
              <img src={image} alt={`${type} gallery`} />
              <span>{type}</span>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="page-section">
        <SectionTitle eyebrow="Featured Experiences" title="Private Moments" highlight="Made Cinematic" />
        <div className="card-grid three">
          <LuxuryCard image={banners.privateDining[0]} eyebrow="Private Dining" title="Velvet Salon" text="A candlelit room for 12 guests with dedicated service." />
          <LuxuryCard image={banners.events[0]} eyebrow="Events" title="Wine Night" text="Cellar-led evenings with rare pairings and live plating." delay={0.08} />
          <LuxuryCard image={banners.portfolio[1]} eyebrow="Ambience" title="Royal Setup" text="Gold-rimmed tables, floral shadows, and quiet ceremony." delay={0.16} />
        </div>
      </section>
      <ImageShowcase
        eyebrow="Food Portfolio"
        title="Veg, Non-Veg,"
        highlight="Coffee & Cream"
        copy="A richer food gallery for Indian plates, fast-food signatures, dessert bowls, and coffee service."
        items={[...foodCollections.indian, ...foodCollections.fastFood, foodCollections.iceCream[1], foodCollections.coffee[2]]}
      />
      <section className="page-section"><Reveal className="cta-card"><h2>Plan Your <em>Event</em></h2><p>Let Elegencia host a dinner that feels personal, polished, and rare.</p><Link className="btn btn-gold" to="/events">Plan Your Event</Link></Reveal></section>
    </PageTransition>
  );
}

export default Portfolio;
