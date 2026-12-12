// owner 2415246 · feature Favourites (added onToggleFavourite and isFavourite prop)
import MenuItemCard from "./MenuItemCard.jsx";
import { useCart } from "../hooks/useCart.js";

// MenuList gets addToCart from context instead of an onAdd prop.
function MenuList({ items, onToggleFavourite }) {
  const { addToCart } = useCart();

  if (items.length === 0) {
    return <p className="muted">No items on this menu yet.</p>;
  }

  return (
    <div className="grid">
      {items.map((item) => (
        <MenuItemCard
          key={item.id}
          item={item}
          onAdd={addToCart}
          isFavourite={item.isFavourite}
          onToggleFavourite={onToggleFavourite}
        />
      ))}
    </div>
  );
}

export default MenuList;
