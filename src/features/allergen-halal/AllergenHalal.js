// Feature: Allergen and Halal Helpers & Firestore Actions
// Owner: 2410350
import { doc, updateDoc } from "firebase/firestore";
import { db } from "../../firebase.js"; // adjust path if your firebase export lives elsewhere

export const COMMON_ALLERGENS = [
  "Nuts",
  "Dairy",
  "Eggs",
  "Gluten",
  "Soy",
  "Seafood",
];

// Normalize an item's halal status and allergens array safely
export function getItemDietaryInfo(item) {
  if (!item) {
    return { isHalal: true, allergens: [] };
  }

  return {
    isHalal: item.halal !== undefined ? Boolean(item.halal) : true,
    allergens: Array.isArray(item.allergens) ? item.allergens : [],
  };
}

// Toggle an allergen string in an array (returns a new array)
export function toggleAllergenInList(list, allergen) {
  const current = Array.isArray(list) ? list : [];
  return current.includes(allergen)
    ? current.filter((a) => a !== allergen)
    : [...current, allergen];
}

// Filter a list of menu items by halalOnly and excludedAllergens
export function filterItemsByAllergenHalal(
  items,
  { halalOnly = false, excludedAllergens = [] } = {},
) {
  if (!Array.isArray(items)) return [];

  return items.filter((item) => {
    const { isHalal, allergens } = getItemDietaryInfo(item);

    if (halalOnly && !isHalal) {
      return false;
    }

    if (excludedAllergens.length > 0) {
      const hasExcluded = excludedAllergens.some((allergen) =>
        allergens.includes(allergen),
      );
      if (hasExcluded) return false;
    }

    return true;
  });
}

// Update a vendor menu item's halal status and allergens in Firestore
export async function updateMenuItemDietary(
  vendorId,
  itemId,
  { halal, allergens },
) {
  const itemRef = doc(db, "vendors", vendorId, "menu", itemId);
  await updateDoc(itemRef, {
    halal: Boolean(halal),
    allergens: Array.isArray(allergens) ? allergens : [],
  });
}
