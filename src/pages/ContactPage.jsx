import { MapPin } from "lucide-react";
import PageTransition from "../components/PageTransition.jsx";
import PageHero from "../components/PageHero.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import ImageShowcase from "../components/ImageShowcase.jsx";
import Reveal from "../components/Reveal.jsx";
import { banners, foodCollections, indianLocations } from "../data.js";

function ContactPage() {
  return (
    <PageTransition>
      <PageHero eyebrow="Contact" title="Find" highlight="Kvell" copy="Visit us at Nai Basti, Malviya Nagar, Siwan, Bihar. Reserve a table, explore the menu, or simply drop by — we'd love to host you." images={banners.contact} />
      <section className="page-section contact-grid contact-grid--page">
        <Reveal className="contact-form-wrap">
          <p className="eyebrow">Contact Us</p>
          <h2>Send A <em>Message</em></h2>
          <form className="contact-form">
            <input placeholder="Name" />
            <input type="email" placeholder="Email" />
            <input type="tel" placeholder="Phone" />
            <textarea placeholder="Message" rows="6" />
            <button className="btn btn-gold" type="button">Send Message</button>
          </form>
        </Reveal>
        <Reveal className="india-map">
          <span className="map-line one" /><span className="map-line two" /><span className="map-line three" />
          <i className="map-pin mumbai" /><i className="map-pin delhi" /><i className="map-pin jaipur" /><i className="map-pin bangalore" />
          <h3>Indian Luxury Circuit</h3>
        </Reveal>
      </section>
      <section className="page-section">
        <SectionTitle eyebrow="Locations" title="Nearby" highlight="Find Us" />
        <div className="card-grid four">
          {indianLocations.map((place, index) => (
            <Reveal key={place.city} delay={index * 0.06} className="location-image-card">
              <img src={place.image} alt={`${place.city} luxury location`} />
              <div><MapPin size={18} /><h3>{place.city}</h3><p>{place.address}</p><button className="btn btn-outline">Get Directions</button></div>
            </Reveal>
          ))}
        </div>
      </section>
      <ImageShowcase
        eyebrow="Before You Visit"
        title="Coffee, Ice Cream"
        highlight="And Plates"
        copy="Add a dessert, cappuccino, or Indian tasting plate to your city visit."
        items={[foodCollections.coffee[1], foodCollections.iceCream[1], foodCollections.indian[2], foodCollections.fastFood[0]]}
      />
    </PageTransition>
  );
}

export default ContactPage;
