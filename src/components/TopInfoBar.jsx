const INFO_ITEMS = [
  "⭐ 5.0 Rated · Elyse Restaurant",
  "Luxury Turkish & Mediterranean Fine Dining",
  "📍 16 High Street, Lyndhurst SO43 7BD",
  "📞 +44 23 8251 3220",
  "Premium Charcoal Grills",
  "Fresh Seafood Daily",
  "Signature Turkish Dishes",
  "Handcrafted Desserts",
  "Private Dining Available",
  "Open Lunch & Dinner · 7 Days",
];

// Duplicate for seamless infinite loop
const MARQUEE = [...INFO_ITEMS, ...INFO_ITEMS];

function TopInfoBar() {
  return (
    <div className="top-info-bar" role="marquee" aria-label="Restaurant highlights">
      <div className="top-info-track">
        {MARQUEE.map((item, i) => (
          <span key={i} className="top-info-item">
            {item}
            <span className="top-info-sep" aria-hidden="true">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export default TopInfoBar;
