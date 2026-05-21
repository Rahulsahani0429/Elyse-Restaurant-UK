import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PageTransition from "../components/PageTransition.jsx";
import PageHero from "../components/PageHero.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import Reveal from "../components/Reveal.jsx";
import { banners, menuCategories, rasrajMenu, restaurantInfo } from "../data.js";

const FALLBACK_IMG = "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=600&q=80";

function Menu() {
  const [activeTab, setActiveTab] = useState("All");

  const filtered =
    activeTab === "All"
      ? rasrajMenu
      : rasrajMenu.filter((item) => item.category === activeTab);

  return (
    <PageTransition>
      <PageHero
        eyebrow="Kvell Bakery &amp; Cafe"
        title="Our"
        highlight="Menu"
        copy="From fresh-baked breads and rich Indian curries to sizzling tandoori platters and sweet desserts — explore the full Kvell menu."
        images={banners.menu}
      />

      {/* ── Full Menu Grid ──────────────────────────────────────────── */}
      <section className="page-section">
        <SectionTitle
          eyebrow="Full Menu"
          title="Crafted With"
          highlight="Authenticity"
          copy="Every dish at Kvell is made with fresh ingredients and authentic Indian spices. Browse by category below."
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
                    alt={`${item.name} – authentic dish at Kvell Bakery & Cafe`}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = FALLBACK_IMG;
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

      {/* ── Bottom CTA ──────────────────────────────────────────────── */}
      <section className="page-section split-section">
        <Reveal className="wine-card">
          <p className="eyebrow">Visit Us</p>
          <h2>Dine-in &amp; <em>Takeaway</em></h2>
          <p>
            Enjoy a premium dine-in experience or order for takeaway. No-contact delivery also available.
            Located at Nai Basti, Malviya Nagar, Siwan, Bihar.
          </p>
        </Reveal>
        <Reveal className="cta-card stacked">
          <h2>Reserve Your Table</h2>
          <p>WhatsApp or call us directly at <strong>091131 69939</strong>. Open Friday–Wednesday, 10 AM – 10 PM.</p>
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <a
              className="btn btn-gold"
              href={`https://wa.me/${restaurantInfo.whatsapp}?text=${encodeURIComponent(restaurantInfo.whatsappMsg)}`}
              target="_blank"
              rel="noreferrer"
            >
              💬 WhatsApp Us
            </a>
            <a className="btn btn-outline" href={restaurantInfo.phoneLink}>
              📞 Call Now
            </a>
          </div>
        </Reveal>
      </section>
    </PageTransition>
  );
}

export default Menu;
