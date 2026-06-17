import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Clock3, Mail, Phone, MapPin, CalendarDays, Users, CheckCircle } from "lucide-react";
import PageTransition from "../components/PageTransition.jsx";
import PageHero from "../components/PageHero.jsx";
import Reveal from "../components/Reveal.jsx";
import { banners, foodCollections, restaurantInfo } from "../data.js";

const TIME_SLOTS = [
  "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM",
  "2:00 PM", "6:00 PM", "6:30 PM", "7:00 PM",
  "7:30 PM", "8:00 PM", "8:30 PM", "9:00 PM"
];

function Reservation() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "", phone: "", email: "", date: "", time: "", guests: "", occasion: "", message: ""
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = "Name is required";
    if (!formData.phone.trim()) errs.phone = "Phone is required";
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) errs.email = "Valid email required";
    if (!formData.date) errs.date = "Please select a date";
    if (!formData.time) errs.time = "Please select a time";
    if (!formData.guests) errs.guests = "Please select number of guests";
    return errs;
  };

  const handleChange = (e) => {
    setFormData(p => ({ ...p, [e.target.name]: e.target.value }));
    if (errors[e.target.name]) setErrors(p => ({ ...p, [e.target.name]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setSubmitted(true);
  };

  return (
    <PageTransition>
      <PageHero
        eyebrow="Reserve Your Table"
        title="Book Your"
        highlight="Luxury Evening"
        copy="Choose your date, time and occasion. Our team will confirm your reservation personally."
        images={banners.reservation}
      />

      <section className="page-section reservation-layout">
        <Reveal className="reservation-form-card">
          <p className="eyebrow">Book A Table</p>
          <h2>Reservation</h2>

          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                className="reservation-success"
                initial={{ opacity: 0, scale: 0.88, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                <motion.div
                  className="reservation-success__icon"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, duration: 0.4, type: "spring", stiffness: 220 }}
                >
                  <CheckCircle size={44} />
                </motion.div>
                <h3>Reservation Requested!</h3>
                <p>
                  Thank you, <strong>{formData.name}</strong>. We've received your request for <strong>{formData.guests} guest{formData.guests > 1 ? "s" : ""}</strong> on <strong>{formData.date}</strong> at <strong>{formData.time}</strong>.
                </p>
                <p style={{ color: "var(--muted)", fontSize: "0.92rem" }}>
                  Our team will call you on <strong>{formData.phone}</strong> to confirm within 2 hours.
                </p>
                <button className="btn btn-gold" onClick={() => { setSubmitted(false); setFormData({ name: "", phone: "", email: "", date: "", time: "", guests: "", occasion: "", message: "" }); }} style={{ marginTop: 20 }}>
                  Make Another Reservation
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                className="contact-form reservation-form"
                onSubmit={handleSubmit}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <div className="res-field-group">
                  <input
                    name="name"
                    placeholder="Full Name *"
                    value={formData.name}
                    onChange={handleChange}
                    className={errors.name ? "field-error" : ""}
                    aria-label="Full Name"
                  />
                  {errors.name && <span className="field-error-msg">{errors.name}</span>}
                </div>
                <div className="res-field-group">
                  <input
                    name="phone"
                    type="tel"
                    placeholder="Phone Number *"
                    value={formData.phone}
                    onChange={handleChange}
                    className={errors.phone ? "field-error" : ""}
                    aria-label="Phone"
                  />
                  {errors.phone && <span className="field-error-msg">{errors.phone}</span>}
                </div>
                <div className="res-field-group" style={{ gridColumn: "1 / -1" }}>
                  <input
                    name="email"
                    type="email"
                    placeholder="Email Address *"
                    value={formData.email}
                    onChange={handleChange}
                    className={errors.email ? "field-error" : ""}
                    aria-label="Email"
                  />
                  {errors.email && <span className="field-error-msg">{errors.email}</span>}
                </div>
                <div className="res-field-group">
                  <input
                    name="date"
                    type="date"
                    value={formData.date}
                    onChange={handleChange}
                    className={errors.date ? "field-error" : ""}
                    min={new Date().toISOString().split("T")[0]}
                    aria-label="Date"
                  />
                  {errors.date && <span className="field-error-msg">{errors.date}</span>}
                </div>
                <div className="res-field-group">
                  <select
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    className={errors.time ? "field-error" : ""}
                    aria-label="Time"
                    style={{ width: "100%", minHeight: 50, padding: "0 16px", color: formData.time ? "var(--cream)" : "rgba(247,242,232,0.46)", border: "1px solid rgba(214,165,92,0.22)", background: "rgba(2,13,18,0.54)", outline: 0, appearance: "none" }}
                  >
                    <option value="">Select Time *</option>
                    {TIME_SLOTS.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                  {errors.time && <span className="field-error-msg">{errors.time}</span>}
                </div>
                <div className="res-field-group">
                  <select
                    name="guests"
                    value={formData.guests}
                    onChange={handleChange}
                    className={errors.guests ? "field-error" : ""}
                    aria-label="Number of Guests"
                    style={{ width: "100%", minHeight: 50, padding: "0 16px", color: formData.guests ? "var(--cream)" : "rgba(247,242,232,0.46)", border: "1px solid rgba(214,165,92,0.22)", background: "rgba(2,13,18,0.54)", outline: 0, appearance: "none" }}
                  >
                    <option value="">Number of Guests *</option>
                    {[1,2,3,4,5,6,7,8,9,10].map(n => <option key={n} value={n}>{n} Guest{n > 1 ? "s" : ""}</option>)}
                    <option value="11+">11+ (Large Group – please note in message)</option>
                  </select>
                  {errors.guests && <span className="field-error-msg">{errors.guests}</span>}
                </div>
                <input
                  name="occasion"
                  placeholder="Occasion (Anniversary, Birthday, Business...)"
                  value={formData.occasion}
                  onChange={handleChange}
                  aria-label="Occasion"
                  style={{ gridColumn: "1 / -1" }}
                />
                <textarea
                  name="message"
                  placeholder="Special requests, dietary requirements or notes..."
                  value={formData.message}
                  onChange={handleChange}
                  rows="4"
                  aria-label="Message"
                  style={{ gridColumn: "1 / -1" }}
                />
                <button className="btn btn-gold" type="submit" style={{ gridColumn: "1 / -1" }}>
                  <CalendarDays size={16} /> Request Reservation
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </Reveal>

        <Reveal className="hours-stack">
          <article>
            <Clock3 size={23} />
            <h3>Monday – Friday</h3>
            <p>12 PM – 3 PM  ·  6 PM – 11 PM</p>
          </article>
          <article>
            <Clock3 size={23} />
            <h3>Saturday – Sunday</h3>
            <p>12 PM – 11 PM</p>
          </article>
          <article>
            <Phone size={23} />
            <h3>Reservations</h3>
            <p><a href="tel:+442382513220" style={{ color: "var(--gold-light)" }}>+44 23 8251 3220</a></p>
          </article>
          <article>
            <MapPin size={23} />
            <h3>Address</h3>
            <p>16 High Street, Lyndhurst SO43 7BD</p>
          </article>
        </Reveal>
      </section>

      <section className="page-section">
        <Reveal className="cta-card">
          <h2>Planning A Private <em>Event?</em></h2>
          <p>
            For birthdays, anniversaries, corporate dinners and exclusive buyouts,
            our private dining team can curate an unforgettable evening at Elyse.
          </p>
          <Link className="btn btn-gold" to="/private-dining">Private Dining</Link>
        </Reveal>
      </section>
    </PageTransition>
  );
}

export default Reservation;
