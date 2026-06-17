import { Link } from "react-router-dom";
import PageTransition from "../components/PageTransition.jsx";
import PageHero from "../components/PageHero.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import LuxuryCard from "../components/LuxuryCard.jsx";
import ImageShowcase from "../components/ImageShowcase.jsx";
import Reveal from "../components/Reveal.jsx";
import { banners, foodCollections } from "../data.js";

const events = [
  [
    "Turkish Wine Night",
    "Curated Anatolian wine pairings with mezze and small charcoal plates.",
    "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=900&q=90"
  ],
  [
    "Chef's Table",
    "Seven courses led by Head Chef Arman Yilmaz at the open kitchen pass.",
    "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=900&q=90"
  ],
  [
    "Live Music Evening",
    "Candlelight Mediterranean jazz with a late-night supper menu at Elyse.",
    "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=90"
  ],
  [
    "Seasonal Feast",
    "Hampshire-inspired seasonal Turkish menu with heritage ingredients.",
    "https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&w=900&q=90"
  ]
];

function Events() {
  return (
    <PageTransition>
      <PageHero
        eyebrow="Events"
        title="Evenings Worth"
        highlight="Dressing For"
        copy="Upcoming wine nights, chef tables, live music, and seasonal feast menus in Elyse's warm-gold dining rooms."
        images={banners.events}
      />

      <section className="page-section">
        <SectionTitle eyebrow="Upcoming" title="Event" highlight="Calendar" />
        <div className="card-grid four">
          {events.map(([title, text, image], index) => (
            <LuxuryCard
              key={title}
              image={image}
              eyebrow="Upcoming · Elyse"
              title={title}
              text={text}
              meta="Reserve Seat →"
              delay={index * 0.06}
            />
          ))}
        </div>
      </section>

      <ImageShowcase
        eyebrow="Event Food"
        title="Turkish, Mediterranean,"
        highlight="Grills & Desserts"
        copy="Event menus at Elyse blend signature Turkish dishes, charcoal grills, fresh seafood platters, and handcrafted dessert counters."
        items={[
          foodCollections.turkish[1],
          foodCollections.turkish[2],
          foodCollections.seafood[0],
          foodCollections.desserts[0]
        ]}
      />

      <section className="page-section split-section">
        <Reveal className="newsletter-card">
          <p className="eyebrow">Event Newsletter</p>
          <h2>Receive Private <em>Invitations</em></h2>
          <p>Be first to know about cellar dinners, seasonal tasting menus, and live music evenings at Elyse.</p>
          <div className="inline-form">
            <input placeholder="Email address" aria-label="Email for events newsletter" type="email" />
            <button className="btn btn-gold">Subscribe</button>
          </div>
        </Reveal>
        <Reveal className="cta-card stacked">
          <h2>Host At <em>Elyse</em></h2>
          <p>Our events team can design a night with bespoke Turkish menus, wine, and music for your occasion.</p>
          <Link className="btn btn-gold" to="/reservation">Plan Your Event</Link>
        </Reveal>
      </section>
    </PageTransition>
  );
}

export default Events;
