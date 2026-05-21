import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { images } from "../data.js";

function Hero() {
  return (
    <section className="hero section-dark" id="home">
      <div className="hero-bg" />
      <div className="hero-content">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 44 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="slide-count">01 / 03</span>
          <h1>
            <span>Kvell</span>
            <em>Bakery & Cafe</em>
          </h1>
          <p>
            Where fresh bakery, Indian flavours, and family dining come together in Siwan.
          </p>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '2rem' }}>
            <Link className="btn btn-gold" to="/menu">
              View Menu
            </Link>
            <a className="btn btn-outline" href="tel:09113169939">
              Call Now
            </a>
            <a className="btn btn-outline" href="https://maps.google.com/?q=Kvell+Restaurant+and+Bakery+Nai+Basti+Malviya+Nagar+Siwan+Bihar" target="_blank" rel="noreferrer">
              Get Directions
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.92, rotate: -2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
        >
          <motion.img
            src={images.hero}
            alt="Fine dining plate with grilled meat and garnish"
            animate={{ scale: [1, 1.08, 1.03] }}
            transition={{ duration: 13, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }}
          />
          <div className="plate-ring" />
        </motion.div>
      </div>

      <div className="slider-controls" aria-label="Hero slider controls">
        <button aria-label="Previous slide">
          <ArrowLeft size={18} />
        </button>
        <button aria-label="Next slide">
          <ArrowRight size={18} />
        </button>
      </div>
    </section>
  );
}

export default Hero;
