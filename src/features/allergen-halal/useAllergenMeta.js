// Feature: Halal-Allergen owner 2410350
import { useEffect, useState } from "react";

const FALLBACK_META = {
  halalLabel: "Halal Only",
  allergens: [
    { id: "nuts", label: "Nuts" },
    { id: "dairy", label: "Dairy" },
    { id: "eggs", label: "Eggs" },
    { id: "gluten", label: "Gluten" },
    { id: "soy", label: "Soy" },
    { id: "seafood", label: "Seafood" },
  ],
};

export function useAllergenMeta() {
  const [meta, setMeta] = useState(FALLBACK_META);

  useEffect(() => {
    let active = true;

    fetch("/data/allergen-halal.json")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load allergen metadata");
        return res.json();
      })
      .then((data) => {
        if (active && data && Array.isArray(data.allergens)) {
          setMeta({
            halalLabel: data.halalLabel || FALLBACK_META.halalLabel,
            allergens: data.allergens,
          });
        }
      })
      .catch(() => {
        // Offline and never cached yet: keep safe fallback list
      });

    return () => {
      active = false;
    };
  }, []);

  return meta;
}
