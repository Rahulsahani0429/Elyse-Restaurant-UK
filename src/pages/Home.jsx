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
import { banners, foodCollections, images, menuCards, restaurantInfo } from "../data.js";

function Home() {
  return (
    <PageTransition>
      <PageHero
        eyebrow="Kvell Bakery &amp; Cafe"
        title="Fresh Flavours"
        highlight="Of Siwan"
        copy="Where fresh bakery, Indian flavours, and family dining come together in Siwan. Experience authentic Indian cuisine, premium bakery items, and warm hospitality."
        images={banners.home}
      />
      <MarqueeText />
      <ImageShowcase
        eyebrow="Siwan Specials"
        title="Authentic"
        highlight="Indian Plates"
        copy="From sizzling tandoori platters and rich curries to fresh-baked breads and indulgent desserts — every dish a celebration of Indian cuisine."
        items={foodCollections.indian}
      />
      <DiningSection />

      <section className="page-section">
        <SectionTitle
          eyebrow="Chef's Selections"
          title="Signature"
          highlight="Dishes"
          copy="A curated glimpse of the rich curries, golden tandoori items, and fresh bakery specials that define the Kvell experience."
        />
        <div className="card-grid three">
          <LuxuryCard image={images.specialtyPlate} eyebrow="Bakery" title="Fresh Daily Bakes" text="Premium quality cakes and baked goods made fresh every day." />
          <LuxuryCard image={images.chef} eyebrow="Chef's Pick" title="Chicken Tikka Masala" text="Roasted chicken tikka in a creamy, spiced tomato sauce." delay={0.08} />
          <LuxuryCard image={images.menuPlate} eyebrow="Favourite" title="Paneer Butter Masala" text="Rich and creamy paneer curry in a buttery tomato gravy." delay={0.16} />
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
        title="Desserts &amp;"
        highlight="Bakery"
        copy="Indulge in Gulab Jamun, Ice Cream, and freshly baked specialties from Kvell's bakery."
        items={[...foodCollections.iceCream, ...foodCollections.coffee]}
        columns="three"
      />

      <section className="page-section testimonials">
        <SectionTitle eyebrow="Guest Love · 4.6 ⭐" title="Words From" highlight="Our Patrons" />
        <div className="card-grid three">
          {[
            ["The food at Kvell is absolutely amazing. The Chicken Tikka Masala is to die for!", "Priya S."],
            ["Best bakery in Siwan! Fresh cakes and breads every day. Highly recommended.", "Rahul M."],
            ["Loved the Paneer Handi and Garlic Naan. Family-friendly and great ambience!", "Ananya K."]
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
            <p className="eyebrow">Reserve Your Table · Siwan</p>
            <h2>Make Your Visit Feel <em>Special</em></h2>
            <p>WhatsApp or call us directly at 091131 69939. Open Friday–Wednesday, 10 AM – 10 PM.</p>
          </div>
          <div style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}>
            <a
              className="btn btn-gold"
              href={`https://wa.me/${restaurantInfo.whatsapp}?text=${encodeURIComponent(restaurantInfo.whatsappMsg)}`}
              target="_blank"
              rel="noreferrer"
            >
              <CalendarDays size={16} /> Reserve via WhatsApp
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

export default Home;
