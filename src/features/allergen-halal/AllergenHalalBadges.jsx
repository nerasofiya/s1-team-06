// Feature: Allergen and Halal Badges
// Owner: 2410350git add src/features/allergen-halal/
import React from "react";
import { getItemDietaryInfo } from "./AllergenHalal";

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
