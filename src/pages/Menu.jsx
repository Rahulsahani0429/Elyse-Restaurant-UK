import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PageTransition from "../components/PageTransition.jsx";
import PageHero from "../components/PageHero.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import LuxuryCard from "../components/LuxuryCard.jsx";
import ImageShowcase from "../components/ImageShowcase.jsx";
import Reveal from "../components/Reveal.jsx";
import { banners, foodCollections, menuCategories, rasrajMenu, menuItems } from "../data.js";

function Menu() {
  const [activeTab, setActiveTab] = useState("All");

  const filtered =
    activeTab === "All"
      ? rasrajMenu
      : rasrajMenu.filter((item) => item.category === activeTab);

  return (
    <PageTransition>
      <PageHero
        eyebrow="Rasraj Restaurant By Farmacy"
        title="Menu"
        highlight="Highlights"
        copy="From crispy chaats and golden dosas to royal Rajasthani thalis and indulgent desserts — explore our authentic Indian menu."
        images={banners.menu}
      />

      {/* ── Premium Menu Highlights ─────────────────────────────────── */}
      <section className="page-section">
        <SectionTitle
          eyebrow="Our Full Menu"
          title="Crafted With"
          highlight="Authenticity"
          copy="Every dish at Rasraj is inspired by India's rich culinary heritage. Browse by category and find your next favourite."
        />

        {/* Filter Tabs */}
        <div className="tabs rasraj-tabs">
          {menuCategories.map((tab) => (
            <button
              key={tab}
              className={activeTab === tab ? "is-active" : ""}
              onClick={() => setActiveTab(tab)}
              id={`menu-tab-${tab.replace(/\s+/g, "-").replace(/\//g, "-").toLowerCase()}`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Menu Cards Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            className="menu-cards-grid"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            {filtered.map((item, index) => (
              <motion.article
                key={item.id}
                className="rasraj-menu-card"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.04, ease: "easeOut" }}
                tabIndex={0}
                aria-label={`${item.name} – ${item.price}`}
              >
                <div className="rasraj-card-image">
                  <img
                    src={item.image}
                    alt={`${item.name} – authentic Indian dish at Rasraj Restaurant`}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=600&q=80";
                    }}
                  />
                  <div className="rasraj-card-overlay" />
                  {/* Badges */}
                  <div className="rasraj-card-badges">
                    <span className="badge-category">{item.category}</span>
                    {item.popular && <span className="badge-popular">⭐ Popular</span>}
                  </div>
                </div>
                <div className="rasraj-card-body">
                  <div className="rasraj-card-top">
                    <h3>{item.name}</h3>
                    <strong className="rasraj-price">{item.price}</strong>
                  </div>
                  <p>{item.desc}</p>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Count */}
        <p style={{ textAlign: "center", color: "var(--muted)", marginTop: "18px", fontSize: "0.88rem" }}>
          Showing {filtered.length} item{filtered.length !== 1 ? "s" : ""}
          {activeTab !== "All" ? ` in ${activeTab}` : ""}
        </p>
      </section>

      {/* ── Classic menu board ──────────────────────────────────────── */}
      <section className="page-section">
        <SectionTitle eyebrow="Chef's Picks" title="Must-Try" highlight="Items" />
        <div className="menu-board menu-board--page">
          <div className="menu-columns">
            {menuItems.map((item, index) => (
              <Reveal className="menu-item" key={item.name} delay={index * 0.04}>
                <div className="menu-row">
                  <h3>{item.name}</h3><span /><strong>{item.price}</strong>
                </div>
                <p>{item.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ImageShowcase
        eyebrow="More Dishes"
        title="Indian Food,"
        highlight="Snacks & Sweets"
        copy="A rich visual selection covering desi snacks, Rajasthani specials, South Indian delights, and refreshing beverages."
        items={[
          ...foodCollections.indian,
          ...foodCollections.fastFood,
          ...foodCollections.iceCream,
          ...foodCollections.coffee
        ]}
      />

      <section className="page-section split-section">
        <Reveal className="wine-card">
          <p className="eyebrow">All You Can Eat</p>
          <h2>Unlimited <em>Thali Experience</em></h2>
          <p>Our Premium Unlimited Thali at ₹1,200 gives you an all-you-can-eat royal feast of 12+ dishes — dal, sabzi, roti, rice, dessert and more. The ultimate Rasraj experience for the whole family.</p>
        </Reveal>
        <Reveal className="cta-card stacked">
          <h2>Reserve Your Table</h2>
          <p>Book via EazyDiner or call us directly at 073401 61616. Open till 11 PM daily.</p>
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <a className="btn btn-gold" href="https://www.eazydiner.com" target="_blank" rel="noreferrer">
              Book on EazyDiner
            </a>
            <a className="btn btn-outline" href="tel:07340161616">
              📞 Call Now
            </a>
          </div>
        </Reveal>
      </section>
    </PageTransition>
  );
}

export default Menu;
