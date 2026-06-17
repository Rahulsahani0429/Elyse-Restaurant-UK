function MarqueeText() {
  const segments = [
    "Luxury Turkish & Mediterranean Fine Dining",
    "★ 5.0 Rating",
    "Premium Charcoal Grills",
    "Fresh Daily Seafood",
    "Signature Kebabs",
    "Handcrafted Desserts",
    "16 High Street · Lyndhurst"
  ];

  const text = segments.join("  ·  ");

  return (
    <section className="marquee-section" aria-label="Elyse Restaurant highlights">
      <div className="marquee-track">
        {[...Array(4)].map((_, index) => (
          <span key={index}>
            {text.split("Signature Kebabs").map((part, partIndex) => (
              <span key={`${index}-${partIndex}`}>
                {part}
                {partIndex === 0 && <em>Signature Kebabs</em>}
              </span>
            ))}
          </span>
        ))}
      </div>
    </section>
  );
}

export default MarqueeText;
