function MarqueeText() {
  const text = "Authentic Indian Flavours · Royal Thali · Chaat · Dosa · Beverages · Jaipur";

  return (
    <section className="marquee-section" aria-label="Rasraj Restaurant highlights">
      <div className="marquee-track">
        {[...Array(4)].map((_, index) => (
          <span key={index}>
            {text.split("Royal Thali").map((part, partIndex) => (
              <span key={`${index}-${partIndex}`}>
                {part}
                {partIndex === 0 && <em>Royal Thali</em>}
              </span>
            ))}
          </span>
        ))}
      </div>
    </section>
  );
}

export default MarqueeText;
