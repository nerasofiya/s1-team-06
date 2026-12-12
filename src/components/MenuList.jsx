import MenuItemCard from "./MenuItemCard.jsx";
import { useCart } from "../hooks/useCart.js";

// MenuList gets addToCart from context instead of an onAdd prop.
function MenuList({ items, halalOnly = false, excludedAllergens = [] }) {
  const { addToCart } = useCart();
  const filteredItems = items.filter((item) => {
    const isHalal = item.halal !== undefined ? Boolean(item.halal) : true;
    if (halalOnly && !isHalal) return false;

    const itemAllergens = Array.isArray(item.allergens)
      ? item.allergens.map((a) => String(a).toLowerCase())
      : [];

    const hasExcludedAllergen = excludedAllergens.some((excluded) =>
      itemAllergens.includes(String(excluded).toLowerCase()),
    );

    return !hasExcludedAllergen;
  });

  if (items.length === 0) {
    return <p className="muted">No items on this menu yet.</p>;
  }

  if (filteredItems.length === 0) {
    return (
      <p className="muted">
        No menu items match your halal or allergen filters.
      </p>
    );
  }

  return (
    <div className="grid">
      {filteredItems.map((item) => (
        <MenuItemCard key={item.id} item={item} onAdd={addToCart} />
      ))}
    </div>
  );
}

export default MenuList;
