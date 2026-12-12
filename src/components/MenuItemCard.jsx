// owner 2415246 · feature Favourites (added heart button)
// 

import { memo } from "react";
// MenuItemCard gets one item through props and reports clicks upward through onAdd.
function MenuItemCard({ item, onAdd, isFavourite, onToggleFavourite }) {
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
      <p className="muted">{item.description}</p>
      <p className="price">RM {item.price.toFixed(2)}</p>
      
      <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
        <button
          className="btn"
          disabled={!item.available}
          onClick={() => onAdd(item)}
          style={{ flex: 1 }}
        >
          {item.available ? "Add to cart" : "Sold out"}
        </button>
        
        {/* [2415246] The Heart Button */}
        {onToggleFavourite && (
          <button
            type="button"
            onClick={() => onToggleFavourite(item)}
            style={{ background: 'none', border: '1px solid #ddd', borderRadius: '4px', fontSize: '1.2rem', cursor: 'pointer', padding: '0 0.5rem' }}
            aria-label={isFavourite ? "Remove from favourites" : "Add to favourites"}
          >
            {isFavourite ? "❤️" : "🤍"}
          </button>
        )}
      </div>
    </article>
  );
}

export default memo(MenuItemCard);
