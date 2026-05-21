import { Link } from "react-router-dom";
import PageTransition from "../components/PageTransition.jsx";
import PageHero from "../components/PageHero.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import LuxuryCard from "../components/LuxuryCard.jsx";
import ImageShowcase from "../components/ImageShowcase.jsx";
import Reveal from "../components/Reveal.jsx";
import { banners, foodCollections } from "../data.js";

const events = [
  ["Wine Night", "Cellar pairings, small plates, and old-world reds.", "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=900&q=90"],
  ["Chef Table", "Nine courses led by Chef Arman Rao at the pass.", "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=900&q=90"],
  ["Live Music", "Candlelight jazz with a late-night supper menu.", "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=90"],
  ["Festival Menu", "Seasonal Indian luxury with palace-inspired courses.", "https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&w=900&q=90"]
];

function Events() {
  return (
    <PageTransition>
      <PageHero eyebrow="Events" title="Evenings Worth" highlight="Dressing For" copy="Upcoming wine nights, chef tables, live music, and festival menus in Elegencia's dark-gold rooms." images={banners.events} />
      <section className="page-section">
        <SectionTitle eyebrow="Upcoming" title="Event" highlight="Calendar" />
        <div className="card-grid four">
          {events.map(([title, text, image], index) => <LuxuryCard key={title} image={image} eyebrow="Upcoming" title={title} text={text} meta="Reserve Seat" delay={index * 0.06} />)}
        </div>
      </section>
      <ImageShowcase
        eyebrow="Event Food"
        title="Indian, Fast Food,"
        highlight="Ice Cream & Coffee"
        copy="Event menus can mix royal Indian plates, refined fast food, dessert counters, and barista service."
        items={[foodCollections.indian[1], foodCollections.fastFood[1], foodCollections.iceCream[2], foodCollections.coffee[0]]}
      />
      <section className="page-section split-section">
        <Reveal className="newsletter-card">
          <p className="eyebrow">Event Newsletter</p>
          <h2>Receive Private <em>Invitations</em></h2>
          <p>Be first to know about cellar dinners, festival tasting menus, and live music evenings.</p>
          <div className="inline-form"><input placeholder="Email address" /><button className="btn btn-gold">Newsletter</button></div>
        </Reveal>
        <Reveal className="cta-card stacked">
          <h2>Host At <em>Elegencia</em></h2>
          <p>Our events team can design a night with bespoke menus, wine, and music.</p>
          <Link className="btn btn-gold" to="/reservation">Booking CTA</Link>
        </Reveal>
      </section>
    </PageTransition>
  );
}

export default Events;
