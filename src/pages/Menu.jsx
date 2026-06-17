import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import PageTransition from "../components/PageTransition.jsx";
import PageHero from "../components/PageHero.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import Reveal from "../components/Reveal.jsx";
import { banners, menuCategories, rasrajMenu, restaurantInfo } from "../data.js";

const FALLBACK_IMG = "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=600&q=80";

// Map each category to a unique CSS modifier class
const CATEGORY_CLASS = {
  "Cold Tapas":             "card--cold-tapas",
  "Hot Tapas":              "card--hot-tapas",
  "Signature Dishes":       "card--signature",
  "Charcoal Classics":      "card--charcoal",
  "Chef's Pan Specialities":"card--pan",
  "From The Sea":           "card--sea",
  "Steaks":                 "card--steak",
  "Pasta Specialities":     "card--pasta",
  "Vegetarian":             "card--vegetarian",
  "Salads":                 "card--salad",
  "Desserts":               "card--dessert"
};

// ── Category animations – each category gets a unique entrance
const CATEGORY_ANIM = {
  "Cold Tapas":             { initial: { opacity: 0, x: -40 }, animate: { opacity: 1, x: 0 } },
  "Hot Tapas":              { initial: { opacity: 0, y: 50, scale: 0.9 }, animate: { opacity: 1, y: 0, scale: 1 } },
  "Signature Dishes":       { initial: { opacity: 0, y: 30, rotateX: 12 }, animate: { opacity: 1, y: 0, rotateX: 0 } },
  "Charcoal Classics":      { initial: { opacity: 0, scale: 0.8 }, animate: { opacity: 1, scale: 1 } },
  "Chef's Pan Specialities":{ initial: { opacity: 0, rotate: -6, scale: 0.88 }, animate: { opacity: 1, rotate: 0, scale: 1 } },
  "From The Sea":           { initial: { opacity: 0, x: 40, y: 20 }, animate: { opacity: 1, x: 0, y: 0 } },
  "Steaks":                 { initial: { opacity: 0, scale: 0.7 }, animate: { opacity: 1, scale: 1 } },
  "Pasta Specialities":     { initial: { opacity: 0, scale: 0.9 }, animate: { opacity: 1, scale: 1 } },
  "Vegetarian":             { initial: { opacity: 0, y: 30 }, animate: { opacity: 1, y: 0 } },
  "Salads":                 { initial: { opacity: 0, x: -20 }, animate: { opacity: 1, x: 0 } },
  "Desserts":               { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 } },
  "All":                    { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 } }
};

function MenuCard({ item, index, activeTab }) {
  const catClass = CATEGORY_CLASS[item.category] || "";
  const anim = CATEGORY_ANIM[activeTab] || CATEGORY_ANIM["All"];
  const transition = { duration: 0.45, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] };

  return (
    <motion.article
      className={`elyse-menu-card ${catClass}`}
      initial={anim.initial}
      animate={anim.animate}
      transition={transition}
      tabIndex={0}
      aria-label={`${item.name} – ${item.price}`}
    >
      <div className="elyse-card-image">
        <img
          src={item.image}
          alt={`${item.name} – Elyse Restaurant`}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = FALLBACK_IMG;
          }}
        />
        <div className="elyse-card-overlay" />
        <div className="elyse-card-badges">
          <span className="badge-category">{item.category}</span>
          {item.popular && <span className="badge-popular">★ Popular</span>}
        </div>
      </div>
      <div className="elyse-card-body">
        <div className="elyse-card-top">
          <h3>{item.name}</h3>
          <strong className="elyse-price">{item.price}</strong>
        </div>
        <p>{item.desc}</p>
      </div>
    </motion.article>
  );
}

function Menu() {
  const [activeTab, setActiveTab] = useState("All");

  const filtered =
    activeTab === "All"
      ? rasrajMenu
      : rasrajMenu.filter((item) => item.category === activeTab);

  return (
    <PageTransition>
      <PageHero
        eyebrow="Elyse Restaurant"
        title="Our"
        highlight="Menu"
        copy="From authentic Turkish mezze and charcoal classics to fresh seafood, premium steaks, and handcrafted desserts — explore the full Elyse menu."
        images={banners.menu}
      />

      {/* ── Full Menu Grid ── */}
      <section className="page-section">
        <SectionTitle
          eyebrow="Full Menu"
          title="Crafted With"
          highlight="Passion"
          copy="Every dish at Elyse is made with premium ingredients, traditional Turkish recipes and contemporary Mediterranean presentation."
        />

        {/* Filter Tabs */}
        <div className="tabs elyse-tabs">
          {menuCategories.map((tab) => (
            <button
              key={tab}
              className={activeTab === tab ? "is-active" : ""}
              onClick={() => setActiveTab(tab)}
              id={`menu-tab-${tab.replace(/[\s']/g, "-").toLowerCase()}`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Menu Cards Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            className="elyse-menu-grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {filtered.map((item, index) => (
              <MenuCard key={item.id} item={item} index={index} activeTab={activeTab} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Count */}
        <p style={{ textAlign: "center", color: "var(--muted)", marginTop: "18px", fontSize: "0.88rem" }}>
          Showing {filtered.length} dish{filtered.length !== 1 ? "es" : ""}
          {activeTab !== "All" ? ` in ${activeTab}` : ""}
        </p>
      </section>

      {/* ── Bottom CTA ── */}
      <section className="page-section split-section">
        <Reveal className="wine-card">
          <p className="eyebrow">Dine With Us</p>
          <h2>Lunch, Dinner &amp; <em>Private Events</em></h2>
          <p>
            Experience the finest Turkish and Mediterranean dining in the heart of Lyndhurst.
            Available for lunch, dinner and exclusive private hire.
            Located at 16 High Street, Lyndhurst SO43 7BD.
          </p>
        </Reveal>
        <Reveal className="cta-card stacked">
          <h2>Reserve Your Table</h2>
          <p>Call us on <strong>+44 23 8251 3220</strong> or book online. Open daily — lunch & dinner.</p>
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <Link
              className="btn btn-gold"
              to="/reservation"
            >
              📅 Reserve Online
            </Link>
            <a className="btn btn-outline" href="tel:+442382513220">
              📞 Call Now
            </a>
          </div>
        </Reveal>
      </section>
    </PageTransition>
  );
}

export default Menu;
