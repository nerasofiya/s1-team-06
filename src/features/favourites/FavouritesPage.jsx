// Feature: Favourites
// Owner: 2415246

import { useAuth } from '../../hooks/useAuth.js'
import { useCart } from '../../hooks/useCart.js'
import { useFavourites } from './useFavourites.js'
import MenuItemCard from '../../components/MenuItemCard.jsx'
import { Loading } from '../../components/Status.jsx'

function FavouritesPage() {
  const { user } = useAuth()
  const { addToCart } = useCart()
  const { favs, loading, toggle } = useFavourites(user?.uid)

  if (loading) return <Loading />
  
  const items = Object.values(favs)

  if (items.length === 0) {
    return (
      <section>
        <h2 className="section-title">My Favourites</h2>
        <p className="muted">No saved items found. Click the heart (🤍) on a menu item to save it here.</p>
      </section>
    )
  }

  return (
    <section>
      <h2 className="section-title">My Favourites</h2>
      <p className="muted">Click the heart again to remove, or add directly to your cart.</p>
      
      {/* Reuse the same card from the menu. */}
      <div className="grid">
        {items.map((item) => (
          <MenuItemCard 
            key={`${item.vendorId}-${item.id}`} 
            item={item} 
            onAdd={addToCart}
            isFavourite={true}
            onToggleFavourite={() => toggle(item)} 
          />
        ))}
      </div>
    </section>
  )
}

export default FavouritesPage
