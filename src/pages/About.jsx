import { Link } from "react-router-dom";
import { Crown, Flame, Gem, Sparkles } from "lucide-react";
import PageTransition from "../components/PageTransition.jsx";
import PageHero from "../components/PageHero.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import LuxuryCard from "../components/LuxuryCard.jsx";
import ImageShowcase from "../components/ImageShowcase.jsx";
import Reveal from "../components/Reveal.jsx";
import { banners, foodCollections, images } from "../data.js";

function About() {
  return (
    <PageTransition>
      <PageHero eyebrow="Our Story" title="A Dining House" highlight="Of Royal Flavours" copy="Where every bite feels like a royal feast. Experience authentic Indian flavours, premium ambience, curated thali, chaat, dosa, beverages, and family dining in the heart of Jaipur." images={banners.about} />

      <section className="page-section split-section">
        <Reveal className="story-copy">
          <p className="eyebrow">Since 2018</p>
          <h2>Born From A <em>Passion</em></h2>
          <p>Rasraj Restaurant By Farmacy was founded with a simple dream: to bring authentic Indian flavours to the heart of Jaipur with premium ambience, warm hospitality, and honest food.</p>
          <p>From royal Rajasthani thalis to crispy South Indian dosas, every dish is crafted with love, sourced with care, and served with a smile.</p>
        </Reveal>
        <LuxuryCard image={images.contact} eyebrow="Our Values" title="Authentic · Premium · Welcoming" text="A family-friendly, LGBTQ+ friendly restaurant celebrating India's culinary diversity. Women-owned and community-driven." />
      </section>

      <section className="page-section">
        <SectionTitle eyebrow="Values" title="What We" highlight="Protect" />
        <div className="feature-grid four">
          {[
            [Crown, "Royal Hospitality", "Warm, inclusive, and attentive service for every guest."],
            [Flame, "Authentic Flavours", "Traditional recipes crafted with locally sourced spices."],
            [Gem, "Premium Ambience", "A thoughtfully designed space for family and celebration."],
            [Sparkles, "Community First", "LGBTQ+ friendly, women-owned, and always welcoming."]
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
        <SectionTitle eyebrow="Milestones" title="Elegencia" highlight="Timeline" />
        <div className="timeline">
          {["2018: Rasraj opens in Hathroi Market, Jaipur", "2020: Named one of Jaipur's most loved family restaurants", "2022: All You Can Eat thali introduced", "2026: 742 five-star reviews and counting"].map((item, index) => (
            <Reveal className="timeline-item" key={item} delay={index * 0.08}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <p>{item}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="page-section">
        <SectionTitle eyebrow="Gallery" title="Luxury Dining" highlight="Experience" />
        <div className="gallery-strip">
          {[images.dining, images.hero, images.chef, images.contact].map((image) => (
            <img key={image} src={image} alt="Elegencia dining experience" />
          ))}
        </div>
      </section>

      <ImageShowcase
        eyebrow="Cuisine Range"
        title="Indian, Fast Food,"
        highlight="Dessert"
        copy="Elegencia carries royal Indian plates, refined comfort food, ice creams, and coffee with the same premium service language."
        items={[foodCollections.indian[0], foodCollections.indian[1], foodCollections.fastFood[0], foodCollections.iceCream[0]]}
      />

      <section className="page-section">
        <Reveal className="cta-card">
          <div>
            <p className="eyebrow">Why Choose Us</p>
            <h2>Cinematic Dining, <em>Personal Service</em></h2>
            <p>Private tables, sommelier pairings, chef-led rituals, and a room designed for important evenings.</p>
          </div>
          <Link className="btn btn-gold" to="/reservation">Reserve Your Table</Link>
        </Reveal>
      </section>
    </PageTransition>
  );
}

export default About;
