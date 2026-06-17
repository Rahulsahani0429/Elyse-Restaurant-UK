import { MapPin, Phone, Clock3, Navigation, ExternalLink, Instagram, Facebook } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import PageTransition from "../components/PageTransition.jsx";
import PageHero from "../components/PageHero.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import Reveal from "../components/Reveal.jsx";
import { banners, restaurantInfo, foodCollections } from "../data.js";

function ContactPage() {
  return (
    <PageTransition>
      <PageHero
        eyebrow="Contact"
        title="Find"
        highlight="Elyse"
        copy="Visit us at 16 High Street, Lyndhurst SO43 7BD. Reserve a table, explore the menu, or simply call — we'd love to welcome you."
        images={banners.contact}
      />

      {/* ── Map + Info Grid */}
      <section className="page-section contact-grid contact-grid--page">
        <Reveal className="contact-form-wrap">
          <p className="eyebrow">Contact Us</p>
          <h2>Get In <em>Touch</em></h2>
          <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
            <input placeholder="Your Name" aria-label="Name" />
            <input type="email" placeholder="Email Address" aria-label="Email" />
            <input type="tel" placeholder="Phone Number" aria-label="Phone" />
            <textarea placeholder="Your message..." rows="5" aria-label="Message" />
            <button className="btn btn-gold" type="submit">Send Message</button>
          </form>

          {/* Contact Info below form */}
          <div className="contact-info-list">
            <div className="contact-info-item">
              <div className="contact-info-icon"><MapPin size={18} /></div>
              <div>
                <strong>Address</strong>
                <span>16 High Street, Lyndhurst SO43 7BD, UK</span>
              </div>
            </div>
            <div className="contact-info-item">
              <div className="contact-info-icon"><Phone size={18} /></div>
              <div>
                <strong>Phone</strong>
                <a href={restaurantInfo.phoneLink} style={{ color: "var(--gold-light)" }}>{restaurantInfo.phone}</a>
              </div>
            </div>
            <div className="contact-info-item">
              <div className="contact-info-icon"><Clock3 size={18} /></div>
              <div>
                <strong>Opening Hours</strong>
                <span>Mon–Fri: 12–3 PM · 6–11 PM</span>
                <span>Sat–Sun: 12 PM – 11 PM</span>
              </div>
            </div>
          </div>

          <div style={{ display: "flex", gap: 12, marginTop: 22, flexWrap: "wrap" }}>
            <a href={restaurantInfo.directionsLink} target="_blank" rel="noreferrer" className="btn btn-gold">
              <Navigation size={15} /> Get Directions
            </a>
            <a href={restaurantInfo.phoneLink} className="btn btn-outline">
              <Phone size={15} /> Call Us
            </a>
            <a href={restaurantInfo.mapsLink} target="_blank" rel="noreferrer" className="btn btn-outline">
              <ExternalLink size={15} /> Open Maps
            </a>
          </div>

          <div style={{ display: "flex", gap: 18, marginTop: 22, alignItems: "center" }}>
            <span style={{ color: "var(--muted)", fontSize: "0.8rem", letterSpacing: "0.1em", textTransform: "uppercase" }}>Follow Us</span>
            <a href="https://www.instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram" style={{ color: "var(--gold)" }}><Instagram size={20} /></a>
            <a href="https://www.facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook" style={{ color: "var(--gold)" }}><Facebook size={20} /></a>
          </div>
        </Reveal>

        {/* Map embed */}
        <Reveal className="contact-map-embed">
          <motion.div
            className="contact-map-container"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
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
          <div className="contact-map-info">
            <div className="map-info-icon"><MapPin size={20} /></div>
            <div>
              <h3>Elyse Restaurant</h3>
              <p>16 High Street, Lyndhurst SO43 7BD, UK</p>
            </div>
            <a href={restaurantInfo.directionsLink} target="_blank" rel="noreferrer" className="btn btn-gold" style={{ marginLeft: "auto" }}>
              <Navigation size={14} /> Directions
            </a>
          </div>
        </Reveal>
      </section>

      {/* Location card */}
      <section className="page-section">
        <SectionTitle eyebrow="Visit Us" title="Our" highlight="Location" />
        <div className="card-grid three">
          <Reveal className="location-image-card">
            <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80" alt="Elyse Restaurant Lyndhurst" loading="lazy" />
            <div>
              <MapPin size={18} />
              <h3>Lyndhurst</h3>
              <p>16 High Street, SO43 7BD, Hampshire, UK</p>
              <a href={restaurantInfo.directionsLink} target="_blank" rel="noreferrer" className="btn btn-outline">Get Directions</a>
            </div>
          </Reveal>
          <Reveal delay={0.08} className="location-image-card">
            <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80" alt="Fine dining at Elyse" loading="lazy" />
            <div>
              <Phone size={18} />
              <h3>Reservations</h3>
              <p>+44 23 8251 3220</p>
              <a href="tel:+442382513220" className="btn btn-outline">Call Now</a>
            </div>
          </Reveal>
          <Reveal delay={0.16} className="location-image-card">
            <img src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80" alt="Private dining at Elyse" loading="lazy" />
            <div>
              <Clock3 size={18} />
              <h3>Private Events</h3>
              <p>Exclusive hire available for all occasions</p>
              <Link to="/private-dining" className="btn btn-outline">Learn More</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  );
}

export default ContactPage;
