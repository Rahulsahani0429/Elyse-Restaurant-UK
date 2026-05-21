import Reveal from "./Reveal.jsx";

function SectionTitle({ eyebrow, title, highlight, copy, centered = true }) {
  return (
    <Reveal className={`section-title ${centered ? "centered" : ""}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2>
        {title} {highlight && <em>{highlight}</em>}
      </h2>
      {copy && <p>{copy}</p>}
    </Reveal>
  );
}

export default SectionTitle;
