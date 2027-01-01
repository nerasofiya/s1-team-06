// Feature: Allergen and Halal Filter
// Owner: 2410350
import React from "react";
import { COMMON_ALLERGENS } from "./AllergenHalal.js";
import { useAllergenMeta } from "./useAllergenMeta.js";
import { useOnlineStatus } from "../../hooks/useOnlineStatus.js";

export { COMMON_ALLERGENS };

function normalizeAllergen(item) {
  if (typeof item === "string") {
    return { id: item, label: item };
  }
  return {
    id: item?.id ?? item?.label ?? "",
    label: item?.label ?? item?.id ?? "",
  };
}

export default function AllergenHalalFilter({
  halalOnly,
  onHalalChange,
  excludedAllergens = [],
  onToggleAllergen,
  onReset,
  fromCache = false,
  hasPendingWrites = false,
}) {
  const online = useOnlineStatus();
  const { halalLabel, allergens } = useAllergenMeta();

  const sourceList =
    Array.isArray(allergens) && allergens.length > 0
      ? allergens
      : COMMON_ALLERGENS;

  const normalizedAllergens = sourceList.map(normalizeAllergen);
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
          <span>&#10003; {halalLabel || "Halal Only"}</span>
        </label>

        {hasActiveFilters && onReset && (
          <button type="button" className="filter-reset" onClick={onReset}>
            Clear filters
          </button>
        )}
      </div>

      <div className="filter-allergens">
        <span className="filter-label">Exclude allergens :</span>
        <div className="filter-chips">
          {normalizedAllergens.map((item) => {
            const active = excludedAllergens.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                className={`filter-chip ${active ? "active" : ""}`}
                onClick={() => onToggleAllergen(item.id)}
              >
                {active ? `✕ No ${item.label}` : item.label}
              </button>
            );
          })}
        </div>
      </div>

      {fromCache && (
        <p className="cache-note" role="status">
          Saved copy from your last visit.
        </p>
      )}

      {hasPendingWrites && (
        <p className="pending-note" role="status">
          Waiting to send
        </p>
      )}
    </div>
  );
}
