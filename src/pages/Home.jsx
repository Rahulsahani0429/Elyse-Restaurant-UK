import { CalendarDays, Quote } from "lucide-react";
import PageTransition from "../components/PageTransition.jsx";
import PageHero from "../components/PageHero.jsx";
import MarqueeText from "../components/MarqueeText.jsx";
import DiningSection from "../components/DiningSection.jsx";
import OpeningHours from "../components/OpeningHours.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import LuxuryCard from "../components/LuxuryCard.jsx";
import ImageShowcase from "../components/ImageShowcase.jsx";
import Reveal from "../components/Reveal.jsx";
import MapSection from "../components/MapSection.jsx";
import { banners, foodCollections, images, menuCards } from "../data.js";

function Home() {
  return (
    <PageTransition>
      <PageHero
        eyebrow="Rasraj Restaurant By Farmacy"
        title="Royal Flavours"
        highlight="Of Jaipur"
        copy="Where every bite feels like a royal feast. Experience authentic Indian flavours, premium ambience, curated thali, chaat, dosa, beverages, and family dining in the heart of Jaipur."
        images={banners.home}
      />
      <MarqueeText />
      <ImageShowcase
        eyebrow="Jaipur Specials"
        title="Authentic"
        highlight="Indian Plates"
        copy="From crispy chaats and fluffy dosas to royal thalis and indulgent desserts — every dish a celebration of Indian cuisine."
        items={foodCollections.indian}
      />
      <DiningSection />

      <section className="page-section">
        <SectionTitle
          eyebrow="Chef's Selections"
          title="Signature"
          highlight="Dishes"
          copy="A curated glimpse of the fragrant chaats, golden dosas, and royal thalis that define the Rasraj experience."
        />
        <div className="card-grid three">
          <LuxuryCard image={images.specialtyPlate} eyebrow="Popular" title="Rasraj Special Thali" text="Complete royal meal with dal, sabzi, roti, dessert and more." />
          <LuxuryCard image={images.chef} eyebrow="Chef's Pick" title="Dahi Papdi Chaat" text="Crispy papdis with yogurt, tamarind, and mint chutneys." delay={0.08} />
          <LuxuryCard image={images.menuPlate} eyebrow="Favourite" title="Masala Dosa" text="Golden crispy dosa stuffed with spiced potato masala." delay={0.16} />
        </div>
      </section>

      <OpeningHours />

      <section className="page-section">
        <SectionTitle eyebrow="Fresh From Our Kitchen" title="Daily" highlight="Specials" />
        <div className="card-grid three">
          {menuCards.slice(0, 3).map((item, index) => (
            <LuxuryCard key={item.name} image={item.image} eyebrow={item.category} title={item.name} text={item.desc} meta={item.price} delay={index * 0.08} />
          ))}
        </div>
      </section>

      <ImageShowcase
        eyebrow="Sweet Endings"
        title="Desserts &"
        highlight="Beverages"
        copy="Indulge in authentic Indian desserts, refreshing lassis, rose sharbat, and signature masala chai."
        items={[...foodCollections.iceCream, ...foodCollections.coffee]}
        columns="three"
      />

      <section className="page-section testimonials">
        <SectionTitle eyebrow="Guest Love · 4.9 ⭐" title="Words From" highlight="Our Patrons" />
        <div className="card-grid three">
          {[
            ["The Rasraj Thali is an absolute royal experience. Every morsel tells a story of Rajasthan!", "Priya S."],
            ["Best dosa in Jaipur. The Mysore Masala is a must-try. Ambience is stunning!", "Rahul M."],
            ["Loved every bite — from the chaat to the ghevar. LGBTQ+ friendly and so welcoming!", "Ananya K."]
          ].map(([text, name], index) => (
            <Reveal key={name} delay={index * 0.08} className="quote-card">
              <Quote size={24} />
              <p>{text}</p>
              <strong>{name}</strong>
            </Reveal>
          ))}
        </div>
      </section>

      <MapSection />

      <section className="page-section">
        <Reveal className="cta-card">
          <div>
            <p className="eyebrow">Reserve Your Table · Jaipur</p>
            <h2>Make Your Visit Feel <em>Royal</em></h2>
            <p>Book your table on EazyDiner or call 073401 61616. Walk-ins welcome. Open till 11 PM daily.</p>
          </div>
          <div style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}>
            <a className="btn btn-gold" href="https://www.eazydiner.com" target="_blank" rel="noreferrer">
              <CalendarDays size={16} /> Reserve on EazyDiner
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

export default Home;
