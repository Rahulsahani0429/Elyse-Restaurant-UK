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
            <span>Elegance Retreat</span>
            <em>Restaurant</em>
          </h1>
          <p>
            Welcome to our restaurant, where culinary artistry meets exceptional dining
            experiences. At Elegencia, every course is composed with ceremony, flame,
            and a quiet devotion to detail.
          </p>
          <Link className="btn btn-outline" to="/about">
            View More
          </Link>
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
