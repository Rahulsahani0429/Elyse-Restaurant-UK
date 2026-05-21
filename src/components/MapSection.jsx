import { motion } from "framer-motion";
import { MapPin, Phone, Clock3, Star, Navigation } from "lucide-react";
import { restaurantInfo } from "../data.js";
import Reveal from "./Reveal.jsx";

function MapSection() {
  return (
    <section className="map-section page-section" id="location">
      <Reveal>
        <div className="section-title centered">
          <p className="eyebrow">Find Us In Siwan</p>
          <h2>
            Our <em>Location</em>
          </h2>
          <p>
            Located in Nai Basti, Malviya Nagar, Siwan, Kvell Bakery & Cafe is easy to reach and impossible to forget.
          </p>
        </div>
      </Reveal>

      <div className="map-layout">
        {/* Google Maps Embed */}
        <Reveal delay={0.1} className="map-embed-wrapper">
          <motion.div
            className="map-iframe-container"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <iframe
              title="Kvell Bakery & Cafe – Google Maps"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d114515.15814526685!2d84.28186196232746!3d26.22353381669466!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3992f8a8bb2a2817%3A0xeab50d8ab5b4a07a!2sSiwan%2C%20Bihar!5e0!3m2!1sen!2sin!4v1716278400000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, display: "block" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </Reveal>

        {/* Info Card */}
        <Reveal delay={0.2} className="map-info-card">
          <div className="map-info-header">
            <div className="map-info-icon">
              <MapPin size={22} />
            </div>
            <div>
              <h3>{restaurantInfo.name}</h3>
              <p className="map-info-subtitle">{restaurantInfo.category}</p>
            </div>
          </div>

          <div className="map-info-rating">
            <div className="map-stars">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} size={14} fill={s <= 5 ? "var(--gold)" : "none"} color="var(--gold)" />
              ))}
              <span className="map-rating-val">{restaurantInfo.rating}</span>
            </div>
            <span className="map-reviews">({restaurantInfo.reviews} reviews)</span>
          </div>

          <ul className="map-details-list">
            <li>
              <MapPin size={16} />
              <span>{restaurantInfo.address}</span>
            </li>
            <li>
              <Phone size={16} />
              <a href={restaurantInfo.phoneLink}>{restaurantInfo.phone}</a>
            </li>
            <li>
              <Clock3 size={16} />
              <span>{restaurantInfo.openTime}</span>
            </li>
          </ul>

          <div className="map-tags">
            {restaurantInfo.tags.map((tag) => (
              <span key={tag} className="map-tag">
                {tag}
              </span>
            ))}
          </div>

          <div className="map-cta-group">
            <a
              href={restaurantInfo.directionsLink}
              target="_blank"
              rel="noreferrer"
              className="btn btn-gold map-directions-btn"
            >
              <Navigation size={16} /> Get Directions
            </a>
            <a
              href={restaurantInfo.reservation}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline"
            >
              Order / Reserve
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default MapSection;
