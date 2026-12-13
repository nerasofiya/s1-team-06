<<<<<<< Updated upstream
//const isHalal = Boolean(item.halal);
//const allergens = Array.isArray(item.allergens) ? item.allergens : [];
=======
// Feature: Allergen and Halal Badges
// Owner: 2410350
>>>>>>> Stashed changes
import React from "react";
import { getItemDietaryInfo } from "./allergenHalal";

export default function AllergenHalalBadges({ item }) {
  if (!item) return null;

  const { isHalal, allergens } = getItemDietaryInfo(item);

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
