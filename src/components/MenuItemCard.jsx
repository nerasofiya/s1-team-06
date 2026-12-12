import { memo } from "react";
import AllergenHalalBadges from "../features/allergen-halal/AllergenHalalBadges.jsx";

// MenuItemCard gets one item through props and reports clicks upward through onAdd.
function MenuItemCard({ item, onAdd, isFavourite, onToggleFavourite }) {
  const activeFavourite = isFavourite ?? item.isFavourite;
  const soldOut = item.available === false; // ── feature Opening hours and Sold Out · owner 2416464 ──

  return (
    <article className="card menu-card">
      {item.photoUrl ? (
        <img className="photo" src={item.photoUrl} alt={item.name} />
      ) : (
        <div className="thumb" aria-hidden="true">
          {item.name.charAt(0)}
        </div>
      )}
      <p className="tag">{item.category}</p>
      <h3>{item.name}</h3>
      <AllergenHalalBadges item={item} />
      <p className="muted">{item.description}</p>
      <p className="price">RM {item.price.toFixed(2)}</p>

      <div style={{ display: "flex", gap: "0.5rem", marginTop: "0.5rem" }}>
        <button
          className="btn"
          disabled={soldOut}
          onClick={() => onAdd(item)}
          style={{ flex: 1 }}
        >
          {soldOut ? "Sold out" : "Add to cart"}
        </button>

        {/* [2415246] The Heart Button */}
        {onToggleFavourite && (
          <button
            type="button"
            onClick={() => onToggleFavourite(item)}
            style={{
              background: "none",
              border: "1px solid #ddd",
              borderRadius: "4px",
              fontSize: "1.2rem",
              cursor: "pointer",
              padding: "0 0.5rem",
            }}
            aria-label={
              activeFavourite ? "Remove from favourites" : "Add to favourites"
            }
          >
            {activeFavourite ? "❤️" : "🤍"}
          </button>
        )}
      </div>
    </article>
  );
}

export default memo(MenuItemCard);