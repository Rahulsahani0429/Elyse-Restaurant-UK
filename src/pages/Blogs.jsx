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
      <PageHero eyebrow="Journal" title="Stories From" highlight="The Table" copy="Editorial notes on food, events, chef stories, wine, and the fine art of hosting." images={banners.blogs} />
      <section className="page-section">
        <SectionTitle eyebrow="Featured Article" title="Latest From" highlight="Elegencia" />
        <div className="card-grid three">
          {blogCards.map((blog, index) => <LuxuryCard key={blog.title} image={blog.image} eyebrow={blog.category} title={blog.title} text={blog.text} delay={index * 0.08} />)}
        </div>
      </section>
      <ImageShowcase
        eyebrow="Editorial Gallery"
        title="Food Stories In"
        highlight="Images"
        copy="Indian classics, fast food, ice creams, and coffee visuals for richer blog storytelling."
        items={[foodCollections.indian[1], foodCollections.fastFood[2], foodCollections.iceCream[2], foodCollections.coffee[0]]}
      />
      <section className="page-section split-section">
        <Reveal className="category-panel">
          <p className="eyebrow">Categories</p>
          {["Food", "Events", "Chef Stories", "Wine", "Lifestyle"].map((category) => <span key={category}>{category}</span>)}
        </Reveal>
        <Reveal className="newsletter-card">
          <p className="eyebrow">Newsletter</p>
          <h2>Subscribe For <em>Golden Notes</em></h2>
          <p>Receive menu launches, event invitations, and chef stories.</p>
          <div className="inline-form"><input placeholder="Email address" /><button className="btn btn-gold">Subscribe</button></div>
        </Reveal>
      </section>
      <section className="page-section"><Reveal className="cta-card"><h2>Read, Taste, <em>Return</em></h2><p>Book the next story in person at Elegencia.</p><Link className="btn btn-gold" to="/reservation">Subscribe</Link></Reveal></section>
    </PageTransition>
  );
}

export default Blogs;
