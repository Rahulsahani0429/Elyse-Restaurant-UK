import { Link } from "react-router-dom";
import PageTransition from "../components/PageTransition.jsx";
import PageHero from "../components/PageHero.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import LuxuryCard from "../components/LuxuryCard.jsx";
import ImageShowcase from "../components/ImageShowcase.jsx";
import Reveal from "../components/Reveal.jsx";
import { banners, foodCollections, galleryImages } from "../data.js";

function PrivateDining() {
  const packages = [
    ["Corporate Dinner", "A polished evening with wine pairings, discreet service, and custom seating."],
    ["Birthday Salon", "A celebratory private room with cake ritual, florals, and chef-selected courses."],
    ["Anniversary Table", "Candlelight, champagne, and a slow tasting menu for two or twelve."],
    ["VIP Table", "A guarded private corner with dedicated host, sommelier, and chef visit."]
  ];

  return (
    <PageTransition>
      <PageHero eyebrow="Private Dining" title="Rooms For" highlight="Rare Occasions" copy="Candlelit salons, dedicated hosts, and menus designed for the people around your table." images={banners.privateDining} />
      <section className="page-section">
        <SectionTitle eyebrow="Packages" title="Event" highlight="Experiences" />
        <div className="feature-grid four">
          {packages.map(([title, text], index) => <Reveal className="feature-card" key={title} delay={index * 0.06}><h3>{title}</h3><p>{text}</p></Reveal>)}
        </div>
      </section>
      <section className="page-section">
        <SectionTitle eyebrow="Gallery" title="Private Dining" highlight="Mood" />
        <div className="card-grid three">
          {galleryImages.filter(([type]) => type === "Private Dining" || type === "Interior" || type === "Food").slice(0, 3).map(([type, image], index) => <LuxuryCard key={image} image={image} eyebrow={type} title={`${type} Experience`} text="Dark, intimate, and arranged with quiet precision." delay={index * 0.08} />)}
        </div>
      </section>
      <ImageShowcase
        eyebrow="Private Menus"
        title="Veg, Non-Veg,"
        highlight="Coffee Finish"
        copy="Private rooms can be arranged with Indian mains, premium comfort food, plated desserts, and coffee service."
        items={[foodCollections.indian[0], foodCollections.indian[3], foodCollections.fastFood[2], foodCollections.coffee[2]]}
      />
      <section className="page-section"><Reveal className="cta-card"><h2>Book A Private <em>Room</em></h2><p>Tell us your occasion, guest count, and preferred mood. We will shape the evening around it.</p><Link className="btn btn-gold" to="/reservation">Booking CTA</Link></Reveal></section>
    </PageTransition>
  );
}

export default PrivateDining;
