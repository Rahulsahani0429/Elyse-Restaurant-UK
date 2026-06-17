import { Link } from "react-router-dom";
import { Medal, Star, Trophy, Users } from "lucide-react";
import PageTransition from "../components/PageTransition.jsx";
import PageHero from "../components/PageHero.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import LuxuryCard from "../components/LuxuryCard.jsx";
import ImageShowcase from "../components/ImageShowcase.jsx";
import Reveal from "../components/Reveal.jsx";
import { banners, foodCollections, images } from "../data.js";

const team = [
  [
    "Chef Arman Yilmaz",
    "Head Chef",
    "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=800&q=90"
  ],
  [
    "Elif Kaya",
    "Pastry & Desserts",
    "https://images.unsplash.com/photo-1581299894007-aaa50297cf16?auto=format&fit=crop&w=800&q=90"
  ],
  [
    "Kerem Sahin",
    "Grill Master",
    "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=90"
  ]
];

function Chef() {
  return (
    <PageTransition>
      <PageHero
        eyebrow="Chef"
        title="The Kitchen"
        highlight="Of Elyse"
        copy="A luxury kitchen led by Head Chef Arman Yilmaz, where Turkish culinary heritage meets modern fine-dining precision."
        images={banners.chef}
      />

      <section className="page-section split-section">
        <LuxuryCard
          image="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=900&q=90"
          eyebrow="Head Chef"
          title="Chef Arman Yilmaz"
          text="Classically trained in Ankara and London, Chef Yilmaz brings 20 years of Turkish and Mediterranean mastery to every plate."
        />
        <Reveal className="story-copy">
          <span className="gold-rule" />
          <p className="eyebrow">Journey</p>
          <h2>Twenty Years Of <em>Fire &amp; Form</em></h2>
          <p>
            From royal palace kitchens in Turkey to Michelin-starred European brigades,
            Chef Yilmaz has built a cooking style that feels deeply Turkish, technically
            exact, and quietly dramatic.
          </p>
          <p style={{ color: "var(--muted)", lineHeight: 1.85 }}>
            His kitchen works with live charcoal fire, slow-braised sauces, tableside
            finishing, and fragrance as the final ingredient — every dish at Elyse
            is a reflection of this philosophy.
          </p>
        </Reveal>
      </section>

      <section className="page-section">
        <SectionTitle eyebrow="Awards" title="Experience" highlight="Cards" />
        <div className="feature-grid four">
          {[
            [Trophy, "12 Awards", "UK and European fine-dining and Turkish cuisine honours."],
            [Medal, "20 Years", "Classical training in Turkey, France and the United Kingdom."],
            [Star, "Signature Menu", "Premium tasting menu featuring 7 courses of Turkish classics."],
            [Users, "Private Chef Table", "Personalized chef's table service for intimate celebrations."]
          ].map(([Icon, title, text], index) => (
            <Reveal className="feature-card" key={title} delay={index * 0.06}>
              <Icon size={24} />
              <h3>{title}</h3>
              <p>{text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="page-section">
        <SectionTitle eyebrow="Team" title="The Brigade" highlight="Behind Service" />
        <div className="card-grid three">
          {team.map(([name, role, image], index) => (
            <LuxuryCard
              key={name}
              image={image}
              eyebrow={role}
              title={name}
              text="Focused, graceful, and exacting in every detail of the Elyse kitchen."
              delay={index * 0.08}
            />
          ))}
        </div>
      </section>

      <ImageShowcase
        eyebrow="Chef's Range"
        title="From Charcoal Grill To"
        highlight="Dessert Bar"
        copy="The Elyse kitchen handles signature Turkish dishes, premium grills, fresh seafood and handcrafted desserts with the same exacting discipline."
        items={[
          foodCollections.turkish[0],
          foodCollections.turkish[2],
          foodCollections.seafood[0],
          foodCollections.desserts[0]
        ]}
      />

      <section className="page-section">
        <Reveal className="quote-feature">
          <p>"Luxury is not more. It is the exact right thing, arriving at the exact right moment."</p>
          <strong>Chef Arman Yilmaz · Elyse Restaurant</strong>
          <Link className="btn btn-gold" to="/reservation">Reserve Chef Table</Link>
        </Reveal>
      </section>
    </PageTransition>
  );
}

export default Chef;
