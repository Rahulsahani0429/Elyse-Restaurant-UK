import { motion } from "framer-motion";
import { MapPin, Phone, Clock3, Star, Navigation, ExternalLink } from "lucide-react";
import { restaurantInfo } from "../data.js";
import Reveal from "./Reveal.jsx";

function MapSection() {
  return (
    <section className="map-section page-section" id="location">
      <Reveal>
        <div className="section-title centered">
          <p className="eyebrow">Find Us In Lyndhurst</p>
          <h2>
            Our <em>Location</em>
          </h2>
          <p>
            Located in the heart of Lyndhurst, Hampshire — Elyse Restaurant is easy to find and impossible to forget.
          </p>
        </div>
      </Reveal>

      <div className="map-layout">
        {/* Google Maps Embed — 16 High St, Lyndhurst SO43 7BD */}
        <Reveal delay={0.1} className="map-embed-wrapper">
          <motion.div
            className="map-iframe-container"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <iframe
              title="Elyse Restaurant – 16 High Street Lyndhurst SO43 7BD"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2512.7834792!2d-1.5787!3d50.8744!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4873a1e1c!2s16+High+St%2C+Lyndhurst+SO43+7BD!5e0!3m2!1sen!2suk!4v1716278400000!5m2!1sen!2suk"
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
                <Star key={s} size={14} fill="var(--gold)" color="var(--gold)" />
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
              <span>Mon–Fri: 12–3PM · 6–11PM &nbsp;|&nbsp; Sat–Sun: 12–11PM</span>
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
              href={restaurantInfo.mapsLink}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline"
            >
              <ExternalLink size={15} /> Open Maps
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default MapSection;
