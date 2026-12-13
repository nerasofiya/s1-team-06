// Feature: Favourites
// Owner: 2415246

import { useSubscription } from '../../hooks/useSubscription.js'
import { subscribeToFavourites, toggleFavourite } from './favourites.js'

export function useFavourites(uid) { // one Firestore listener, two helpers any page needs
  const { data: favs, loading, error } = useSubscription(subscribeToFavourites, [uid], {})
  const keyFor = (vendorId, itemId) => `${vendorId}-${itemId}`
  const isFavourite = (vendorId, itemId) => !!favs[keyFor(vendorId, itemId)]
  const toggle = (item) => uid && toggleFavourite(uid, item)
  return { favs, loading, error, isFavourite, toggle }
}
