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
      <PageHero
        eyebrow="Our Story"
        title="A Dining House"
        highlight="Of Fresh Flavours"
        copy="Where fresh bakery, Indian flavours, and family dining come together in Siwan. Experience authentic Indian cuisine and premium bakery items."
        images={banners.about}
      />

      <section className="page-section split-section">
        <Reveal className="story-copy">
          <p className="eyebrow">Our Journey</p>
          <h2>Born From A <em>Passion</em></h2>
          <p>Kvell Bakery &amp; Cafe was founded with a simple dream: to bring authentic Indian flavours and freshly baked goods to the heart of Siwan with warm hospitality and honest food.</p>
          <p>From rich curries and tandoori platters to fresh breads and sweet desserts, every dish is crafted with love, sourced with care, and served with a smile.</p>
        </Reveal>
        <LuxuryCard image={images.contact} eyebrow="Our Values" title="Authentic · Fresh · Welcoming" text="A family-friendly restaurant celebrating India's culinary diversity. Located in Nai Basti, Malviya Nagar, Siwan, Bihar." />
      </section>

      <section className="page-section">
        <SectionTitle eyebrow="Values" title="What We" highlight="Stand For" />
        <div className="feature-grid four">
          {[
            [Crown, "Warm Hospitality", "Warm, inclusive, and attentive service for every guest."],
            [Flame, "Authentic Flavours", "Traditional recipes crafted with fresh, quality ingredients."],
            [Gem, "Fresh Bakery", "Freshly baked breads, cakes, and pastries every day."],
            [Sparkles, "Family First", "A welcoming space for families, friends, and celebrations."]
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
        <SectionTitle eyebrow="Milestones" title="Kvell" highlight="Timeline" />
        <div className="timeline">
          {[
            "Kvell opens in Nai Basti, Malviya Nagar, Siwan",
            "Expanded menu with fresh bakery items and tandoor specials",
            "Dine-in, Takeaway & No-contact delivery launched",
            "2026: 75+ five-star reviews and counting"
          ].map((item, index) => (
            <Reveal className="timeline-item" key={item} delay={index * 0.08}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <p>{item}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="page-section">
        <SectionTitle eyebrow="Gallery" title="Our" highlight="Dining Experience" />
        <div className="gallery-strip">
          {[images.dining, images.hero, images.chef, images.contact].map((image) => (
            <img key={image} src={image} alt="Kvell Bakery & Cafe dining experience" />
          ))}
        </div>
      </section>

      <ImageShowcase
        eyebrow="Cuisine Range"
        title="Indian, Tandoori,"
        highlight="Bakery &amp; Sweets"
        copy="Kvell carries rich Indian curries, sizzling tandoori platters, fresh-baked goods, and sweet desserts with the same premium quality."
        items={[foodCollections.indian[0], foodCollections.indian[1], foodCollections.fastFood[0], foodCollections.iceCream[0]]}
      />

      <section className="page-section">
        <Reveal className="cta-card">
          <div>
            <p className="eyebrow">Why Choose Kvell</p>
            <h2>Family Dining, <em>Authentic Food</em></h2>
            <p>Dine-in, takeaway, or no-contact delivery. Fresh bakery, rich curries, and tandoori platters in the heart of Siwan.</p>
          </div>
          <Link className="btn btn-gold" to="/reservation">Reserve Your Table</Link>
        </Reveal>
      </section>
    </PageTransition>
  );
}

export default About;
