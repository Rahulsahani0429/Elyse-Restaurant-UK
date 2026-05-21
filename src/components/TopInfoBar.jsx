const INFO_ITEMS = [
  "⭐ 4.9 Rated Restaurant in Jaipur",
  "742+ Happy Reviews",
  "₹200–₹1,200 Per Person",
  "Open Till 11 PM",
  "Reserve Table Available",
  "📞 Call: 073401 61616",
  "📍 Hathroi Market, Ajmer Road, Jaipur",
  "🌿 Pure Veg Menu Options Available",
  "😊 LGBTQ+ Friendly · Women-Owned",
  "🎉 Happy Hours: 3 PM – 7 PM",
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
