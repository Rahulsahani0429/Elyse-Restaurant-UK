import { motion } from "framer-motion";
import { MapPin, Phone, Clock3, Star, Navigation } from "lucide-react";
import { restaurantInfo } from "../data.js";
import Reveal from "./Reveal.jsx";

function MapSection() {
  return (
    <section className="map-section page-section" id="location">
      <Reveal>
        <div className="section-title centered">
          <p className="eyebrow">Find Us In Jaipur</p>
          <h2>
            Our <em>Location</em>
          </h2>
          <p>
            Located in the heart of Jaipur's Hathroi Market, Rasraj is easy to reach and impossible to forget.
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
              title="Rasraj Restaurant By Farmacy – Google Maps"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3559.197890124498!2d75.80096287534977!3d26.91397867665538!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396db64c77c42f57%3A0x92a3bb5bf54490e3!2sRasraj%20Restaurant%20By%20Farmacy!5e0!3m2!1sen!2sin!4v1716278400000!5m2!1sen!2sin"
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
              <h3>Rasraj Restaurant</h3>
              <p className="map-info-subtitle">By Farmacy · Jaipur</p>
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
              <span>Open daily · 12 PM – 11 PM</span>
            </li>
            <li>
              <Clock3 size={16} />
              <span>🎉 Happy Hours · 3 PM – 7 PM</span>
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
              href="https://www.eazydiner.com"
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline"
            >
              Reserve Table
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default MapSection;
