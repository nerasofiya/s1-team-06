//const isHalal = Boolean(item.halal);
//const allergens = Array.isArray(item.allergens) ? item.allergens : [];
import React from "react";

export default function AllergenHalalBadges({ item }) {
  if (!item) return null;

  const isHalal = item.halal !== undefined ? Boolean(item.halal) : true;
  const allergens = Array.isArray(item.allergens) ? item.allergens : [];

  return (
    <div className="badge-group">
      {isHalal && <span className="badge-halal">✓ Halal</span>}

      {allergens.map((allergen) => (
        <span key={allergen} className="badge-allergen">
          Contains {allergen}
        </span>
      ))}
    </div>
  );
}
