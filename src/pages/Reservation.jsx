import { Link } from "react-router-dom";
import { Clock3, Mail, Phone } from "lucide-react";
import PageTransition from "../components/PageTransition.jsx";
import PageHero from "../components/PageHero.jsx";
import ImageShowcase from "../components/ImageShowcase.jsx";
import Reveal from "../components/Reveal.jsx";
import { banners, foodCollections } from "../data.js";

function Reservation() {
  return (
    <PageTransition>
      <PageHero eyebrow="Reservation" title="Reserve Your" highlight="Golden Evening" copy="Choose your date, table style, and occasion. Our host will confirm the details personally." images={banners.reservation} />
      <section className="page-section reservation-layout">
        <Reveal className="reservation-form-card">
          <p className="eyebrow">Book A Table</p>
          <h2>Premium Reservation</h2>
          <form className="contact-form reservation-form">
            <input type="date" aria-label="Date" />
            <input type="time" aria-label="Time" />
            <input placeholder="Guests" aria-label="Guests" />
            <input placeholder="Occasion" aria-label="Occasion" />
            <input placeholder="Name" aria-label="Name" />
            <input type="email" placeholder="Email" aria-label="Email" />
            <input type="tel" placeholder="Phone" aria-label="Phone" />
            <textarea placeholder="Message" aria-label="Message" rows="5" />
            <button className="btn btn-gold" type="button">Send Reservation</button>
          </form>
        </Reveal>
        <Reveal className="hours-stack">
          <article><Clock3 size={23} /><h3>Sunday - Thursday</h3><p>10AM - 11PM</p></article>
          <article><Clock3 size={23} /><h3>Friday & Saturday</h3><p>10AM - 12AM</p></article>
          <article><Phone size={23} /><h3>Host Desk</h3><p>+91 98765 43210</p></article>
          <article><Mail size={23} /><h3>Email</h3><p>reserve@elegencia.in</p></article>
        </Reveal>
      </section>
      <ImageShowcase
        eyebrow="Reserve For"
        title="Veg And Non-Veg"
        highlight="Favorites"
        copy="Preview Indian plates, premium fast food, ice cream, and coffee before choosing your table."
        items={[foodCollections.indian[0], foodCollections.indian[1], foodCollections.fastFood[1], foodCollections.iceCream[0]]}
      />
      <section className="page-section"><Reveal className="cta-card"><h2>Need A Private <em>Salon?</em></h2><p>For birthdays, anniversaries, corporate dinners, and VIP tables, our private dining team can curate the evening.</p><Link className="btn btn-gold" to="/private-dining">Private Dining</Link></Reveal></section>
    </PageTransition>
  );
}

export default Reservation;
