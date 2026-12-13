// Feature: Favourites
// Owner: 2415246

import { doc, onSnapshot, setDoc, getDoc } from 'firebase/firestore'
import { db } from '../../firebase.js'

export function subscribeToFavourites(uid, onData, onError) { // listen to user's favourites and store as a map: { "itemId": { name, price, vendorId, ... } }
  return onSnapshot(doc(db, 'favourites', uid), (snap) => {
    onData(snap.exists() ? snap.data().items || {} : {})
  }, onError)
}

export async function toggleFavourite(uid, item) {
  const ref = doc(db, 'favourites', uid)
  const snap = await getDoc(ref)
  const currentItems = snap.exists() ? snap.data().items || {} : {}
  
  const key = `${item.vendorId}-${item.id}` // use a unique key combining vendor and item ID to avoid clashes

  if (currentItems[key]) {
    const newItems = { ...currentItems }
    delete newItems[key] // remove if it exists
    await setDoc(ref, { items: newItems })
  } else {
    await setDoc(ref, { // if it's not, add it
      items: { 
        ...currentItems, 
        [key]: {
          id: item.id,
          vendorId: item.vendorId,
          vendorName: item.vendorName || null,
          name: item.name,
          price: item.price,
          category: item.category,
          photoUrl: item.photoUrl || null,
          available: item.available ?? true
        }
      }
    }, { merge: true })
  }
}
