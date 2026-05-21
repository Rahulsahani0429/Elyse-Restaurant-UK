import { Link } from "react-router-dom";
import { Medal, Star, Trophy, Users } from "lucide-react";
import PageTransition from "../components/PageTransition.jsx";
import PageHero from "../components/PageHero.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import LuxuryCard from "../components/LuxuryCard.jsx";
import ImageShowcase from "../components/ImageShowcase.jsx";
import Reveal from "../components/Reveal.jsx";
import { banners, foodCollections } from "../data.js";

const team = [
  ["Meera Kapoor", "Pastry Chef", "https://images.unsplash.com/photo-1581299894007-aaa50297cf16?auto=format&fit=crop&w=800&q=90"],
  ["Kabir Sen", "Sommelier", "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=90"],
  ["Ira Dutt", "Sous Chef", "https://images.unsplash.com/photo-1566554273541-37a9ca77b91f?auto=format&fit=crop&w=800&q=90"]
];

function Chef() {
  return (
    <PageTransition>
      <PageHero eyebrow="Chef" title="The Kitchen" highlight="Of Elegencia" copy="A dark cinematic kitchen led by Chef Arman Rao, where Indian memory meets modern fine-dining discipline." images={banners.chef} />

      <section className="page-section split-section">
        <LuxuryCard image="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=900&q=90" eyebrow="Head Chef" title="Chef Arman Rao" text="Known for charcoal-led tasting menus, saffron reductions, and restrained royal plating." />
        <Reveal className="story-copy">
          <p className="eyebrow">Journey</p>
          <h2>Twenty Years Of <em>Fire & Form</em></h2>
          <p>From palace kitchens in Rajasthan to Michelin-trained European brigades, Chef Rao built a style that feels deeply Indian, technically exact, and quietly dramatic.</p>
          <p>His kitchen works with live fire, slow sauces, tableside finishing, and fragrance as a final ingredient.</p>
        </Reveal>
      </section>

      <section className="page-section">
        <SectionTitle eyebrow="Awards" title="Experience" highlight="Cards" />
        <div className="feature-grid four">
          {[[Trophy, "18 Awards", "Regional and international fine-dining honors."], [Medal, "20 Years", "Classical training and Indian hospitality leadership."], [Star, "9 Courses", "Signature tasting menu with wine pairings."], [Users, "Private Chef Table", "Personalized service for intimate celebrations."]].map(([Icon, title, text], index) => (
            <Reveal className="feature-card" key={title} delay={index * 0.06}><Icon size={24} /><h3>{title}</h3><p>{text}</p></Reveal>
          ))}
        </div>
      </section>

      <section className="page-section">
        <SectionTitle eyebrow="Team" title="The Brigade" highlight="Behind Service" />
        <div className="card-grid three">
          {team.map(([name, role, image], index) => <LuxuryCard key={name} image={image} eyebrow={role} title={name} text="Focused, graceful, and exacting in every detail." delay={index * 0.08} />)}
        </div>
      </section>

      <ImageShowcase
        eyebrow="Chef's Range"
        title="From Tandoor To"
        highlight="Dessert Bar"
        copy="The chef team handles veg, non-veg, fast food, ice cream, and coffee with the same exacting kitchen discipline."
        items={[foodCollections.indian[0], foodCollections.indian[3], foodCollections.fastFood[1], foodCollections.coffee[1]]}
      />

      <section className="page-section">
        <Reveal className="quote-feature">
          <p>"Luxury is not more. It is the exact right thing, arriving at the exact right moment."</p>
          <strong>Chef Arman Rao</strong>
          <Link className="btn btn-gold" to="/reservation">Book Chef Table</Link>
        </Reveal>
      </section>
    </PageTransition>
  );
}

export default Chef;
