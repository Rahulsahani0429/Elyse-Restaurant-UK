import { Link } from "react-router-dom";
import { Crown, Flame, Fish, Sparkles, Leaf, Award } from "lucide-react";
import PageTransition from "../components/PageTransition.jsx";
import PageHero from "../components/PageHero.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import LuxuryCard from "../components/LuxuryCard.jsx";
import ImageShowcase from "../components/ImageShowcase.jsx";
import Reveal from "../components/Reveal.jsx";
import { banners, foodCollections, images, foodImages } from "../data.js";

function About() {
  return (
    <PageTransition>
      <PageHero
        eyebrow="Our Story"
        title="Where Tradition Meets"
        highlight="Fine Dining"
        copy="Elyse Restaurant brings together authentic Turkish traditions, Mediterranean flavours and modern fine dining in the heart of Lyndhurst, Hampshire."
        images={banners.about}
      />

      <section className="page-section split-section">
        <Reveal className="story-copy">
          <span className="gold-rule" />
          <p className="eyebrow">Our Journey</p>
          <h2>Born From A <em>Passion</em> For Turkish Cuisine</h2>
          <p>
            Elyse Restaurant was founded with a singular vision: to bring the authentic heart of Turkish
            and Mediterranean cuisine to the New Forest. Our kitchen draws on centuries of culinary tradition,
            combining time-honoured recipes with premium British ingredients.
          </p>
          <p style={{ color: "var(--muted)", lineHeight: 1.85 }}>
            From our charcoal grills and slow-cooked lamb signatures to fresh daily seafood and
            handcrafted mezze — every dish at Elyse is a celebration of flavour, heritage and craft.
            We are proud to serve one of Hampshire's most distinctive dining experiences.
          </p>
        </Reveal>
        <LuxuryCard
          image={images.dining}
          eyebrow="Our Restaurant"
          title="Luxury Turkish & Mediterranean"
          text="Fine dining in a warm, elegant setting in the heart of Lyndhurst, Hampshire — 16 High Street SO43 7BD."
        />
      </section>

      <section className="page-section">
        <SectionTitle eyebrow="Our Values" title="What We" highlight="Stand For" />
        <div className="feature-grid four">
          {[
            [Crown, "Premium Ingredients", "We source only the finest ingredients — from British lamb and aged beef to daily-fresh seafood."],
            [Flame, "Charcoal Mastery", "Centuries-old charcoal grilling techniques, perfected in our specialist grill kitchen."],
            [Fish, "Fresh Daily Seafood", "Our seafood is sourced daily — grilled, poached and presented with Mediterranean precision."],
            [Sparkles, "Luxury Experience", "Every detail — from the table setting to the final dessert — is crafted for excellence."],
          ].map(([Icon, title, text], index) => (
            <Reveal className="feature-card" key={title} delay={index * 0.06}>
              <Icon size={24} />
              <h3>{title}</h3>
              <p>{text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="page-section timeline-section">
        <SectionTitle eyebrow="Milestones" title="The Elyse" highlight="Story" />
        <div className="timeline">
          {[
            "Elyse Restaurant opens at 16 High Street, Lyndhurst SO43 7BD",
            "Premium charcoal grill kitchen and fresh seafood programme launched",
            "Awarded 5.0 ★ Google Rating — recognised as Hampshire's finest Turkish dining",
            "2026: 200+ five-star reviews and consistently full every weekend"
          ].map((item, index) => (
            <Reveal className="timeline-item" key={item} delay={index * 0.08}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <p>{item}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="page-section">
        <SectionTitle eyebrow="Gallery" title="The Elyse" highlight="Experience" />
        <div className="gallery-strip">
          {[images.dining, images.grill, images.chef, images.contact].map((image) => (
            <img key={image} src={image} alt="Elyse Restaurant dining experience" loading="lazy" />
          ))}
        </div>
      </section>

      <ImageShowcase
        eyebrow="Explore Our Menu"
        title="Turkish, Mediterranean &"
        highlight="Beyond"
        copy="From cold mezze and hot tapas to charcoal-grilled classics and the freshest seafood — the Elyse menu is a journey through the finest flavours of Turkey and the Mediterranean."
        items={[foodCollections.turkish[0], foodCollections.turkish[1], foodCollections.tapas[0], foodCollections.desserts[0]]}
      />

      <section className="page-section">
        <Reveal className="cta-card">
          <div>
            <p className="eyebrow">Experience Elyse</p>
            <h2>Luxury Dining, <em>Exceptional Flavours</em></h2>
            <p>
              Reserve your table at Elyse Restaurant. Available for lunch, dinner and private events.
              16 High Street, Lyndhurst SO43 7BD.
            </p>
          </div>
          <Link className="btn btn-gold" to="/reservation">Reserve Your Table</Link>
        </Reveal>
      </section>
    </PageTransition>
  );
}

export default About;
