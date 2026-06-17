import { Link } from "react-router-dom";
import PageTransition from "../components/PageTransition.jsx";
import PageHero from "../components/PageHero.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import LuxuryCard from "../components/LuxuryCard.jsx";
import ImageShowcase from "../components/ImageShowcase.jsx";
import Reveal from "../components/Reveal.jsx";
import { banners, blogCards, foodCollections } from "../data.js";

function Blogs() {
  return (
    <PageTransition>
      <PageHero
        eyebrow="Journal"
        title="Stories From"
        highlight="The Table"
        copy="Editorial notes on Turkish cuisine, Elyse events, chef stories, wine pairings, and the fine art of Mediterranean dining."
        images={banners.blogs}
      />

      <section className="page-section">
        <SectionTitle eyebrow="Featured Articles" title="Latest From" highlight="Elyse" />
        <div className="card-grid three">
          {blogCards.map((blog, index) => (
            <LuxuryCard
              key={blog.title}
              image={blog.image}
              eyebrow={blog.category}
              title={blog.title}
              text={blog.text}
              delay={index * 0.08}
            />
          ))}
        </div>
      </section>

      <ImageShowcase
        eyebrow="Editorial Gallery"
        title="Turkish Cuisine"
        highlight="In Images"
        copy="Authentic mezze, charcoal classics, fresh seafood and dessert visuals for richer storytelling of the Elyse experience."
        items={[
          foodCollections.turkish[1],
          foodCollections.tapas[0],
          foodCollections.seafood[1],
          foodCollections.desserts[1]
        ]}
      />

      <section className="page-section split-section">
        <Reveal className="category-panel">
          <p className="eyebrow">Categories</p>
          {["Turkish Cuisine", "Mediterranean", "Chef Stories", "Wine & Spirits", "Dining Experiences"].map(
            (category) => <span key={category}>{category}</span>
          )}
        </Reveal>
        <Reveal className="newsletter-card">
          <p className="eyebrow">Newsletter</p>
          <h2>Subscribe For <em>Golden Notes</em></h2>
          <p>Receive Elyse menu launches, event invitations, and chef stories delivered to your inbox.</p>
          <div className="inline-form">
            <input placeholder="Email address" aria-label="Email for newsletter" type="email" />
            <button className="btn btn-gold">Subscribe</button>
          </div>
        </Reveal>
      </section>

      <section className="page-section">
        <Reveal className="cta-card">
          <h2>Read, Taste, <em>Return</em></h2>
          <p>Book the next chapter of your story in person at Elyse Restaurant, Lyndhurst.</p>
          <Link className="btn btn-gold" to="/reservation">Reserve Your Table</Link>
        </Reveal>
      </section>
    </PageTransition>
  );
}

export default Blogs;
