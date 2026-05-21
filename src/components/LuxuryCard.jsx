import Reveal from "./Reveal.jsx";

function LuxuryCard({ image, eyebrow, title, text, meta, delay = 0 }) {
  return (
    <Reveal delay={delay} className="lux-card">
      {image && (
        <div className="lux-card__image">
          <img src={image} alt={title} />
        </div>
      )}
      <div className="lux-card__body">
        {eyebrow && <span>{eyebrow}</span>}
        <h3>{title}</h3>
        {text && <p>{text}</p>}
        {meta && <strong>{meta}</strong>}
      </div>
    </Reveal>
  );
}

export default LuxuryCard;
