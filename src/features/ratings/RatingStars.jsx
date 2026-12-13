// Feature: Ratings and reviews
// Owner: 2410656
import { useState } from "react";

export default function RatingStars({ value = 0, onChange, size = 24 }) {
  const [hover, setHover] = useState(0);
  const interactive = typeof onChange === "function";
  const shown = hover || value;

  if (!interactive) {
    return (
      <span
        className="stars"
        role="img"
        aria-label={`${value.toFixed(1)} out of 5 stars`}
        style={{ fontSize: size }}
      >
        {[1, 2, 3, 4, 5].map((n) => (
          <span key={n} className={n <= Math.round(value) ? "star on" : "star"}>★</span>
        ))}
      </span>
    );
  }

  return (
    <div className="stars" role="radiogroup" aria-label="Your rating" style={{ fontSize: size }}>
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          role="radio"
          aria-checked={value === n}
          aria-label={`${n} star${n > 1 ? "s" : ""}`}
          className={n <= shown ? "star on" : "star"}
          onClick={() => onChange(n)}
          onMouseEnter={() => setHover(n)}
          onMouseLeave={() => setHover(0)}
        >
          ★
        </button>
      ))}
    </div>
  );
}