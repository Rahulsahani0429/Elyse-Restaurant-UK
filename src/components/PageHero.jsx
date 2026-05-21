import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

function PageHero({ eyebrow, title, highlight, copy, images, align = "center" }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((value) => (value + 1) % images.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, [images.length]);

  return (
    <section className={`page-hero page-hero--${align}`}>
      <AnimatePresence mode="wait">
        <motion.img
          key={images[active]}
          src={images[active]}
          alt=""
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1.02 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.1, ease: "easeOut" }}
        />
      </AnimatePresence>
      <div className="page-hero__shade" />
      <motion.div
        className="page-hero__content"
        initial={{ opacity: 0, y: 36 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="eyebrow">{eyebrow}</p>
        <h1>
          {title} {highlight && <em>{highlight}</em>}
        </h1>
        {copy && <p>{copy}</p>}
      </motion.div>
      <div className="hero-dots" aria-label="Banner slides">
        {images.map((_, index) => (
          <button
            key={index}
            className={index === active ? "is-active" : ""}
            onClick={() => setActive(index)}
            aria-label={`Show banner ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}

export default PageHero;
