import LuxuryCard from "./LuxuryCard.jsx";
import SectionTitle from "./SectionTitle.jsx";

function ImageShowcase({ eyebrow, title, highlight, copy, items, columns = "four" }) {
  return (
    <section className="page-section food-showcase">
      <SectionTitle eyebrow={eyebrow} title={title} highlight={highlight} copy={copy} />
      <div className={`card-grid ${columns}`}>
        {items.map((item, index) => (
          <LuxuryCard
            key={`${item.title}-${index}`}
            image={item.image}
            eyebrow={item.category}
            title={item.title}
            text={item.text}
            delay={index * 0.06}
          />
        ))}
      </div>
    </section>
  );
}

export default ImageShowcase;
