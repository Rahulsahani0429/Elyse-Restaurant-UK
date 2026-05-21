const INFO_ITEMS = [
  "⭐ 4.6 Rated in Siwan",
  "75+ Reviews",
  "₹1–₹400 Per Person",
  "Dine-in Available",
  "Takeaway Available",
  "No-contact Delivery",
  "Call: 091131 69939",
  "Location: Nai Basti, Malviya Nagar, Siwan",
  "Bakery & Cafe",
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
