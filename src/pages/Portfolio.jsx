import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import PageTransition from "../components/PageTransition.jsx";
import PageHero from "../components/PageHero.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import LuxuryCard from "../components/LuxuryCard.jsx";
import ImageShowcase from "../components/ImageShowcase.jsx";
import Reveal from "../components/Reveal.jsx";
import { banners, foodCollections, galleryImages } from "../data.js";

const filters = ["All", "Interior", "Food", "Events", "Chef", "Private Dining"];

const FALLBACK_IMG = "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80";

function Portfolio() {
  const [active, setActive] = useState("All");
  const images = active === "All" ? galleryImages : galleryImages.filter(([type]) => type === active);

  return (
    <PageTransition>
      <PageHero
        eyebrow="Gallery"
        title="Gallery Of"
        highlight="Golden Evenings"
        copy="Interior mood, Turkish food craft, private salons, and the cinematic details our guests remember at Elyse."
        images={banners.portfolio}
      />

      <section className="page-section">
        <div className="tabs">
          {filters.map((filter) => (
            <button
              key={filter}
              className={active === filter ? "is-active" : ""}
              onClick={() => setActive(filter)}
              id={`gallery-tab-${filter.toLowerCase().replace(/\s+/g, "-")}`}
            >
              {filter}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            className="masonry-gallery"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {images.length > 0 ? (
              images.map(([type, image], index) => (
                <Reveal key={`${type}-${image}-${index}`} delay={index * 0.04} className="masonry-item">
                  <img
                    src={image}
                    alt={`${type} – Elyse Restaurant Lyndhurst`}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = FALLBACK_IMG;
                    }}
                  />
                  <span>{type}</span>
                </Reveal>
              ))
            ) : (
              <p style={{ textAlign: "center", color: "var(--muted)", gridColumn: "1/-1" }}>
                No images in this category yet.
              </p>
            )}
          </motion.div>
        </AnimatePresence>
      </section>

      <section className="page-section">
        <SectionTitle eyebrow="Featured Experiences" title="Private Moments" highlight="Made Cinematic" />
        <div className="card-grid three">
          <LuxuryCard
            image={banners.privateDining?.[0]}
            eyebrow="Private Dining"
            title="Exclusive Salon"
            text="A candlelit room for up to 12 guests with dedicated Elyse service."
          />
          <LuxuryCard
            image={banners.events?.[0]}
            eyebrow="Special Events"
            title="Celebration Evenings"
            text="Bespoke event menus with rare dishes and live tableside finishing."
            delay={0.08}
          />
          <LuxuryCard
            image={banners.portfolio?.[1]}
            eyebrow="Ambience"
            title="Elyse Atmosphere"
            text="Warm-toned lighting, fine tableware, and quiet luxury at every seat."
            delay={0.16}
          />
        </div>
      </section>

      <ImageShowcase
        eyebrow="Food Gallery"
        title="Turkish, Mediterranean &"
        highlight="Handcrafted Desserts"
        copy="A richer food gallery for Elyse's charcoal grills, signature Turkish dishes, fresh seafood, and handcrafted desserts."
        items={[
          ...foodCollections.turkish.slice(0, 2),
          foodCollections.seafood[0],
          foodCollections.desserts[0]
        ]}
      />

      <section className="page-section">
        <Reveal className="cta-card">
          <h2>Plan Your <em>Event</em></h2>
          <p>Let Elyse host a dinner that feels personal, polished, and unforgettable.</p>
          <Link className="btn btn-gold" to="/events">Plan Your Event</Link>
        </Reveal>
      </section>
    </PageTransition>
  );
}

export default Portfolio;
