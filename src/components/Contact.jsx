import { MapPin, Phone, Mail, Clock3, Star } from "lucide-react";
import { images, restaurantInfo } from "../data.js";
import Reveal from "./Reveal.jsx";

function Contact() {
  return (
    <section className="contact luxury-section" id="contact">
      <div className="contact-grid">
        <Reveal className="contact-form-wrap">
          <p className="eyebrow">Get In Touch</p>
          <h2>
            Reserve a <em>Table</em>
          </h2>
          <form className="contact-form">
            <input type="text" placeholder="Your Name" aria-label="Name" />
            <input type="email" placeholder="Email Address" aria-label="Email" />
            <input type="tel" placeholder="Phone Number" aria-label="Phone" />
            <textarea placeholder="Special requests or message..." aria-label="Message" rows="5" />
            <button className="btn btn-gold" type="button">
              Send Message
            </button>
          </form>
        </Reveal>

        <Reveal delay={0.15} className="contact-map">
          <img src={images.contact} alt="Rasraj Restaurant By Farmacy interior dining ambience" />
          <div className="map-panel">
            <span className="map-path map-path--one" />
            <span className="map-path map-path--two" />
            <span className="map-path map-path--three" />
            <i className="pin pin--one" />
            <i className="pin pin--two" />
            <i className="pin pin--three" />
          </div>
        </Reveal>
      </div>

      <Reveal className="find-us">
        <p className="eyebrow">Find Us In Jaipur</p>
        <div className="location-cards">
          <article>
            <MapPin size={20} />
            <h3>Rasraj By Farmacy</h3>
            <p>{restaurantInfo.address}</p>
            <span>Main Branch</span>
          </article>
          <article>
            <Star size={20} />
            <h3>Rating & Reviews</h3>
            <p>⭐ {restaurantInfo.rating} · {restaurantInfo.reviews} reviews</p>
            <span>{restaurantInfo.priceRange}</span>
          </article>
          <article>
            <Clock3 size={20} />
            <h3>Timings</h3>
            <p>12 PM – 11 PM · All Days</p>
            <span>Happy Hours 3–7 PM</span>
          </article>
        </div>
      </Reveal>

      <div className="contact-strip">
        <span>
          <Phone size={17} /> {restaurantInfo.phone}
        </span>
        <span>
          <MapPin size={17} /> Hathroi Market, Ajmer Rd, Jaipur
        </span>
        <span>
          <Clock3 size={17} /> Open daily · Closes 11 PM
        </span>
      </div>
    </section>
  );
}

export default Contact;
