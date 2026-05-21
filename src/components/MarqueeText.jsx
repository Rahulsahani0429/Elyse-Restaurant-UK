function MarqueeText() {
  const text = "Authentic Indian Flavours · Tandoori · Fresh Bakery · Curries · Siwan";

  return (
    <section className="marquee-section" aria-label="Kvell Bakery & Cafe highlights">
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
