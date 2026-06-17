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
    ["Corporate Dinner", "A polished evening with curated Turkish mezze, wine pairings, and discreet service."],
    ["Birthday Salon", "A private celebration with cake ritual, florals, and chef-selected signature courses."],
    ["Anniversary Table", "Candlelight, champagne, and a slow tasting menu for two or twelve."],
    ["VIP Table", "An exclusive private corner with dedicated host, sommelier visit, and chef table experience."]
  ];

  // Safe gallery fallback — filter gracefully
  const galleryItems = galleryImages
    .filter(([type]) => ["Private Dining", "Interior", "Food"].includes(type))
    .slice(0, 3);

  return (
    <PageTransition>
      <PageHero
        eyebrow="Private Dining"
        title="Rooms For"
        highlight="Rare Occasions"
        copy="Candlelit salons, dedicated Elyse hosts, and bespoke Turkish menus designed for the people around your table."
        images={banners.privateDining}
      />

      <section className="page-section">
        <SectionTitle eyebrow="Packages" title="Event" highlight="Experiences" />
        <div className="feature-grid four">
          {packages.map(([title, text], index) => (
            <Reveal className="feature-card" key={title} delay={index * 0.06}>
              <h3>{title}</h3>
              <p>{text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="page-section">
        <SectionTitle eyebrow="Gallery" title="Private Dining" highlight="Mood" />
        <div className="card-grid three">
          {galleryItems.length > 0 ? (
            galleryItems.map(([type, image], index) => (
              <LuxuryCard
                key={image}
                image={image}
                eyebrow={type}
                title={`${type} Experience`}
                text="Dark, intimate, and arranged with quiet precision at Elyse."
                delay={index * 0.08}
              />
            ))
          ) : (
            // Fallback cards if no matching gallery images
            [0, 1, 2].map((i) => (
              <LuxuryCard
                key={i}
                image={banners.privateDining?.[i] || banners.about?.[0]}
                eyebrow="Private Dining"
                title="Exclusive Experience"
                text="Bespoke menus and dedicated service in our private dining rooms."
                delay={i * 0.08}
              />
            ))
          )}
        </div>
      </section>

      <ImageShowcase
        eyebrow="Private Menus"
        title="Turkish, Mediterranean &"
        highlight="Signature Desserts"
        copy="Private rooms at Elyse can be arranged with signature Turkish mains, premium charcoal grills, fresh seafood platters and handcrafted desserts."
        items={[
          foodCollections.turkish[0],
          foodCollections.turkish[2],
          foodCollections.seafood[0],
          foodCollections.desserts[0]
        ]}
      />

      <section className="page-section">
        <Reveal className="cta-card">
          <h2>Book A Private <em>Room</em></h2>
          <p>
            Tell us your occasion, guest count and preferred mood.
            Our Elyse team will shape the perfect evening around it.
          </p>
          <Link className="btn btn-gold" to="/reservation">Enquire Now</Link>
        </Reveal>
      </section>
    </PageTransition>
  );
}

export default PrivateDining;
