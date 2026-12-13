// Feature: Allergen and Halal Filter
// Owner: 2410350
import React from "react";
import { COMMON_ALLERGENS } from "./allergenHalal";

export { COMMON_ALLERGENS };

export default function AllergenHalalFilter({
  halalOnly,
  onHalalChange,
  excludedAllergens,
  onToggleAllergen,
  onReset,
}) {
  const hasActiveFilters = halalOnly || excludedAllergens.length > 0;

  return (
    <div className="filter-panel">
      <div className="filter-row">
        <label className="filter-checkbox halal-toggle">
          <input
            type="checkbox"
            checked={halalOnly}
            onChange={(e) => onHalalChange(e.target.checked)}
          />
          <span>✓ Halal Only</span>
        </label>

        {hasActiveFilters && (
          <button type="button" className="filter-reset" onClick={onReset}>
            Clear filters
          </button>
        )}
      </div>

      <div className="filter-allergens">
        <span className="filter-label">Exclude allergens:</span>
        <div className="filter-chips">
          {COMMON_ALLERGENS.map((allergen) => {
            const active = excludedAllergens.includes(allergen);
            return (
              <button
                key={allergen}
                type="button"
                className={`filter-chip ${active ? "active" : ""}`}
                onClick={() => onToggleAllergen(allergen)}
              >
                {active ? `✕ No ${allergen}` : allergen}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
