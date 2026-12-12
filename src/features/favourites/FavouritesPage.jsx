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

  const groups = items.reduce((acc, item) => { // group items by vendor
    const vid = item.vendorId
    if (!acc[vid]) acc[vid] = { vendorName: item.vendorName || vid, items: [] }
    acc[vid].items.push(item)
    return acc
  }, {})
  
  return (
    <section>
      <h2 className="section-title">My Favourites</h2>
      <p className="muted">Saved by shop — add a whole shop to cart in one tap.</p>

      {Object.entries(groups).map(([vid, group]) => (
        <div key={vid} style={{ marginTop: '1rem', paddingTop: '0.7rem', borderTop: '1px solid #e5e7eb' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', margin: '0 0 0.5rem' }}>
            <h3 style={{ margin: 0, flex: 1 }}>{group.vendorName}</h3>
            <button
              className="btn btn-small"
              style={{ width: '180px', flexShrink: 0, whiteSpace: 'nowrap', borderRadius: '999px' }}
              onClick={() => group.items.forEach((i) => addToCart(i))}
            >
              Add all to cart
            </button>
          </div>
          
          <div className="grid">
            {group.items.map((item) => (
              <MenuItemCard
                key={`${item.vendorId}-${item.id}`}
                item={item}
                onAdd={addToCart}
                isFavourite={true}
                onToggleFavourite={() => toggle(item)}
              />
            ))}
          </div>
        </div>
      ))}
    </section>
  )
}

export default FavouritesPage
