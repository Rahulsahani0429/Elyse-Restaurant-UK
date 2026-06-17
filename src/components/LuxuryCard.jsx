import Reveal from "./Reveal.jsx";

const FALLBACK = "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=600&q=80";

function LuxuryCard({ image, eyebrow, title, text, meta, delay = 0 }) {
  return (
    <Reveal delay={delay} className="lux-card">
      {image && (
        <div className="lux-card__image">
          <img
            src={image}
            alt={title || "Elyse Restaurant"}
            loading="lazy"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = FALLBACK;
            }}
          />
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
