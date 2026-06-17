import { useRef, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { CalendarDays, ChevronDown, Star, Quote, Utensils, Flame, Fish } from "lucide-react";
import PageTransition from "../components/PageTransition.jsx";
import MarqueeText from "../components/MarqueeText.jsx";
import OpeningHours from "../components/OpeningHours.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import LuxuryCard from "../components/LuxuryCard.jsx";
import ImageShowcase from "../components/ImageShowcase.jsx";
import Reveal from "../components/Reveal.jsx";
import MapSection from "../components/MapSection.jsx";
import { banners, foodCollections, images, menuCards, restaurantInfo, foodImages } from "../data.js";

// ── Floating food particle component
function Particle({ style }) {
  return <div className="hero-particle" style={style} aria-hidden="true" />;
}

// ── Hero Section
function HeroSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const [active, setActive] = useState(0);
  const heroImages = banners.home;

  useEffect(() => {
    const timer = setInterval(() => setActive(v => (v + 1) % heroImages.length), 5000);
    return () => clearInterval(timer);
  }, [heroImages.length]);

  const particles = Array.from({ length: 12 }, (_, i) => ({
    width: `${6 + Math.random() * 8}px`,
    height: `${6 + Math.random() * 8}px`,
    left: `${5 + i * 8}%`,
    top: `${20 + Math.sin(i * 1.2) * 30}%`,
    animationDelay: `${i * 0.4}s`,
    animationDuration: `${3 + i * 0.3}s`,
    opacity: 0.15 + Math.random() * 0.2,
    borderRadius: i % 3 === 0 ? "50%" : i % 3 === 1 ? "4px" : "2px",
    background: i % 2 === 0 ? "var(--gold)" : "var(--gold-light)"
  }));

  return (
    <section ref={ref} className="elyse-hero" aria-label="Elyse Restaurant hero">
      {/* Parallax background */}
      <motion.div className="elyse-hero__bg" style={{ y }}>
        {heroImages.map((src, i) => (
          <motion.img
            key={src}
            src={src}
            alt=""
            className="elyse-hero__img"
            initial={{ opacity: 0 }}
            animate={{ opacity: i === active ? 1 : 0 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
          />
        ))}
        <div className="elyse-hero__overlay" />
      </motion.div>

      {/* Floating particles */}
      {particles.map((style, i) => (
        <Particle key={i} style={style} />
      ))}

      {/* Content */}
      <motion.div className="elyse-hero__content" style={{ opacity }}>
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          Elyse Restaurant · Lyndhurst, Hampshire
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          Luxury Turkish &<br /><em>Mediterranean</em><br />Dining Experience
        </motion.h1>
        <motion.p
          className="elyse-hero__sub"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
        >
          Discover authentic Turkish flavours, premium charcoal grills, fresh seafood,
          signature dishes and handcrafted desserts in the heart of Lyndhurst.
        </motion.p>
        <motion.div
          className="elyse-hero__btns"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
        >
          <Link to="/reservation" className="btn btn-gold">
            <CalendarDays size={16} /> Reserve Table
          </Link>
          <Link to="/menu" className="btn">
            View Menu
          </Link>
        </motion.div>
        <motion.div
          className="elyse-hero__rating"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.85 }}
        >
          {[1,2,3,4,5].map(s => <Star key={s} size={14} fill="var(--gold)" color="var(--gold)" />)}
          <span>5.0 · 200+ Reviews</span>
        </motion.div>
      </motion.div>

      {/* Slide dots */}
      <div className="hero-dots" aria-label="Banner slides">
        {heroImages.map((_, i) => (
          <button
            key={i}
            className={i === active ? "is-active" : ""}
            onClick={() => setActive(i)}
            aria-label={`Banner ${i + 1}`}
          />
        ))}
      </div>

      {/* Scroll hint */}
      <motion.div
        className="hero-scroll-hint"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <ChevronDown size={20} />
      </motion.div>
    </section>
  );
}

// ── About storytelling section
function AboutSection() {
  return (
    <section className="elyse-about page-section">
      <div className="elyse-about__inner">
        <Reveal className="elyse-about__text">
          <span className="gold-rule" />
          <p className="eyebrow">Our Story</p>
          <h2>Where Tradition Meets <em>Fine Dining</em></h2>
          <p>
            Elyse Restaurant brings together authentic Turkish traditions, Mediterranean flavours
            and modern fine dining. Every dish is carefully crafted using premium ingredients,
            traditional recipes and contemporary presentation.
          </p>
          <p style={{ color: "var(--muted)", lineHeight: 1.85, marginBottom: 32 }}>
            From our handmade mezze platters to charcoal-grilled classics and fresh daily seafood,
            every plate tells a story rooted in centuries of culinary heritage — served in the
            warm elegance of Lyndhurst, Hampshire.
          </p>
          <div className="elyse-about__features">
            <div className="elyse-feature-pill">
              <Flame size={18} /> Charcoal Grills
            </div>
            <div className="elyse-feature-pill">
              <Fish size={18} /> Fresh Seafood
            </div>
            <div className="elyse-feature-pill">
              <Utensils size={18} /> Signature Dishes
            </div>
          </div>
        </Reveal>
        <div className="elyse-about__gallery">
          <Reveal delay={0.1} className="elyse-about__img-main">
            <img src={images.dining} alt="Elyse Restaurant dining room" loading="lazy" />
          </Reveal>
          <Reveal delay={0.2} className="elyse-about__img-secondary">
            <img src={images.grill} alt="Premium charcoal grill" loading="lazy" />
          </Reveal>
          <Reveal delay={0.3} className="elyse-about__glass-card">
            <Star size={20} fill="var(--gold)" color="var(--gold)" />
            <strong>5.0</strong>
            <span>Google Rating</span>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

// ── Testimonials slider
const REVIEWS = [
  { text: "Absolutely exceptional. The Lamb Ali Nazik melted in your mouth — finest Turkish dining I've experienced outside Istanbul.", name: "James W.", location: "Southampton" },
  { text: "Elyse is a gem. The charcoal grill platters are outstanding and the service is impeccable. We'll be back every month.", name: "Sarah L.", location: "Bournemouth" },
  { text: "The best fine dining experience in Hampshire. Grilled octopus and the baklava dessert were absolute highlights.", name: "Michael T.", location: "Winchester" },
  { text: "Stunning atmosphere, exceptional food and attentive staff. The Mixed Grill is the finest I've had anywhere in the UK.", name: "Emma R.", location: "London" },
  { text: "Celebrated our anniversary here — the private dining experience was magical. Every dish was a work of art.", name: "David & Claire H.", location: "Lyndhurst" }
];

function TestimonialsSection() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setCurrent(v => (v + 1) % REVIEWS.length), 4500);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="elyse-testimonials page-section">
      <Reveal>
        <div className="section-title centered">
          <p className="eyebrow">Guest Love · ⭐ 5.0 Rating</p>
          <h2>Words From Our <em>Guests</em></h2>
        </div>
      </Reveal>
      <div className="elyse-reviews-track">
        {REVIEWS.map((r, i) => (
          <motion.div
            key={r.name}
            className={`elyse-review-card ${i === current ? "is-active" : ""}`}
            animate={{
              opacity: i === current ? 1 : 0.22,
              scale: i === current ? 1 : 0.88,
              y: i === current ? 0 : 20
            }}
            transition={{ duration: 0.55, ease: "easeOut" }}
          >
            <Quote size={28} style={{ color: "var(--gold)", marginBottom: 18 }} />
            <p style={{ fontFamily: "var(--serif)", fontSize: "clamp(1.05rem, 2.2vw, 1.3rem)", fontStyle: "italic", lineHeight: 1.7, marginBottom: 22 }}>
              "{r.text}"
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div className="elyse-review-avatar">{r.name[0]}</div>
              <div>
                <strong style={{ color: "var(--cream)", display: "block" }}>{r.name}</strong>
                <span style={{ color: "var(--gold)", fontSize: "0.82rem" }}>{r.location}</span>
              </div>
              <div style={{ marginLeft: "auto", display: "flex", gap: 3 }}>
                {[1,2,3,4,5].map(s => <Star key={s} size={13} fill="var(--gold)" color="var(--gold)" />)}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      <div style={{ display: "flex", gap: 10, justifyContent: "center", marginTop: 28 }}>
        {REVIEWS.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={i === current ? "is-active" : ""}
            style={{
              width: i === current ? 34 : 10,
              height: 3,
              border: 0,
              background: i === current ? "var(--gold-light)" : "rgba(247,242,232,0.25)",
              transition: "all 0.4s ease",
              cursor: "pointer",
              padding: 0
            }}
            aria-label={`Review ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}

// ── Home page
function Home() {
  return (
    <PageTransition>
      <HeroSection />
      <MarqueeText />
      <AboutSection />

      <ImageShowcase
        eyebrow="Turkish Classics"
        title="Authentic"
        highlight="Flavours"
        copy="From our celebrated charcoal grills and signature lamb dishes to fresh daily seafood — every plate a celebration of Turkish and Mediterranean cuisine."
        items={foodCollections.turkish}
      />

      <section className="page-section">
        <SectionTitle
          eyebrow="Chef's Selections"
          title="Signature"
          highlight="Dishes"
          copy="A curated glimpse of the premium kebabs, slow-cooked signatures and fresh seafood that define the Elyse experience."
        />
        <div className="card-grid three">
          <LuxuryCard image={images.grill} eyebrow="Charcoal" title="Mixed Grill Platter" text="A premium selection of chicken sish, lamb sish, adana and lamb chop." meta="£28.50" />
          <LuxuryCard image={images.menuPlate} eyebrow="Signature" title="Lamb Ali Nazik" text="Slow-roasted lamb on smoked aubergine purée with tomato sauce." meta="£22.00" delay={0.08} />
          <LuxuryCard image={images.seafood} eyebrow="From The Sea" title="Wild Sea Bass" text="Whole wild sea bass, wood-grilled with Mediterranean herbs." meta="£26.50" delay={0.16} />
        </div>
      </section>

      <OpeningHours />

      <section className="page-section">
        <SectionTitle eyebrow="Fresh From The Kitchen" title="Popular" highlight="Choices" />
        <div className="card-grid three">
          {menuCards.slice(0, 3).map((item, index) => (
            <LuxuryCard key={item.name} image={item.image} eyebrow={item.category} title={item.name} text={item.desc} meta={item.price} delay={index * 0.08} />
          ))}
        </div>
      </section>

      <ImageShowcase
        eyebrow="Sweet Endings"
        title="Handcrafted"
        highlight="Desserts"
        copy="Indulge in Triangle Baklava, Golden Fried Ice Cream, Tartufo Classico and warm Churros — a perfect finale to your Elyse experience."
        items={foodCollections.desserts}
        columns="three"
      />

      <TestimonialsSection />

      <MapSection />

      <section className="page-section">
        <Reveal className="cta-card">
          <div>
            <p className="eyebrow">Reserve Your Table · Lyndhurst</p>
            <h2>Make Your Visit Feel <em>Special</em></h2>
            <p>Book your luxury dining experience at Elyse Restaurant. Available for lunch, dinner and exclusive private events.</p>
          </div>
          <div style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}>
            <Link
              className="btn btn-gold"
              to="/reservation"
            >
              <CalendarDays size={16} /> Reserve Table
            </Link>
            <a className="btn btn-outline" href="tel:+442382513220">
              📞 +44 23 8251 3220
            </a>
          </div>
        </Reveal>
      </section>
    </PageTransition>
  );
}

export default Home;
