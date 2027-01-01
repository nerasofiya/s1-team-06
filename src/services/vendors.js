import {
  collection,
  doc,
  onSnapshot,
  query,
  where,
  addDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  writeBatch,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "../firebase.js";

const list = (s) => s.docs.map((d) => ({ id: d.id, ...d.data() }));

export async function cancelOrder(orderId) {
  const orderRef = doc(db, "orders", orderId);
  await updateDoc(orderRef, {
    status: "Cancelled",
  });
}

export function subscribeToVendor(vendorId, onData, onError) {
  return onSnapshot(
    doc(db, "vendors", vendorId),
    (snap) => onData(snap.exists() ? { id: snap.id, ...snap.data() } : null),
    onError,
  );
}

// Menus are a subcollection: vendors/{vendorId}/menu/{itemId}
// Menus are a subcollection: vendors/{vendorId}/menu/{itemId}
export function subscribeToMenu(vendorId, onData, onError, onMeta) {
  return onSnapshot(
    collection(db, "vendors", vendorId, "menu"),
    { includeMetadataChanges: true },
    (snapshot) => {
      onData(
        snapshot.docs.map((d) => ({
          id: d.id,
          vendorId,
          ...d.data(),
          pending: d.metadata.hasPendingWrites,
        })),
      );
      onMeta?.({
        fromCache: snapshot.metadata.fromCache,
        hasPendingWrites: snapshot.docs.some(
          (d) => d.metadata.hasPendingWrites,
        ),
      });
    },
    onError,
  );
}

export function subscribeToMenuSearch(vendorId, keyword, onData, onError) {
  const word = keyword.trim().toLowerCase();
  const menuRef = collection(db, "vendors", vendorId, "menu");
  const q = word
    ? query(menuRef, where("keywords", "array-contains", word))
    : menuRef;
  return onSnapshot(
    q,
    (s) => onData(s.docs.map((d) => ({ id: d.id, vendorId, ...d.data() }))),
    onError,
  );
}

// Students only see approved stalls (and the rules only allow that query).
export function subscribeToVendors(onData, onError) {
  const q = query(collection(db, "vendors"), where("approved", "==", true));
  return onSnapshot(q, (s) => onData(list(s)), onError);
}

export function subscribeToMyVendor(uid, onData, onError) {
  const q = query(collection(db, "vendors"), where("ownerUid", "==", uid));
  return onSnapshot(q, (s) => onData(list(s)[0] ?? null), onError);
}

export function subscribeToPendingVendors(onData, onError) {
  const q = query(collection(db, "vendors"), where("approved", "==", false));
  return onSnapshot(q, (s) => onData(list(s)), onError);
}

export function applyAsVendor(user, { name, location, openHours }) {
  return addDoc(collection(db, "vendors"), {
    name,
    location,
    openHours,
    isOpen: false,
    approved: false,
    ownerUid: user.uid,
    createdAt: serverTimestamp(),
  });
}

// Approve the stall AND make its owner a vendor: both or neither.
export async function approveVendor(vendor) {
  const batch = writeBatch(db);
  batch.update(doc(db, "vendors", vendor.id), { approved: true });
  batch.update(doc(db, "users", vendor.ownerUid), { role: "vendor" });
  await batch.commit();
}

export const setVendorOpen = (vendorId, isOpen) =>
  updateDoc(doc(db, "vendors", vendorId), { isOpen });

export const setVendorOpenHours = (vendorId, openHours) =>
  updateDoc(doc(db, "vendors", vendorId), { openHours });

export async function addMenuItem(vendorId, item) {
  const ref = doc(collection(db, "vendors", vendorId, "menu"));
  await setDoc(ref, {
    ...item,
    photoUrl: item.photoUrl || null,
    available: true,
  });
}
export const setItemAvailable = (vendorId, itemId, available) =>
  updateDoc(doc(db, "vendors", vendorId, "menu", itemId), { available });
export const deleteMenuItem = (vendorId, itemId) =>
  deleteDoc(doc(db, "vendors", vendorId, "menu", itemId));

// seedDemoData: change ONE line so seeded shops are approved demo shops:
//   batch.set(doc(db, 'vendors', id), { ...vendor, approved: true, ownerUid: null })
/* export async function seedDemoData(vendors = []) {
  const batch = writeBatch(db);
  for (const vendor of vendors) {
    const { id, ...data } = vendor;
    const vendorRef = id
      ? doc(db, "vendors", id)
      : doc(collection(db, "vendors"));
    batch.set(vendorRef, { ...data, approved: true, ownerUid: null });
  }
  await batch.commit();
} */

export async function seedDemoData(vendors = []) {
  const batch = writeBatch(db);
  for (const vendor of vendors) {
    const { id, menu = [], ...data } = vendor;
    const vendorRef = id
      ? doc(db, "vendors", id)
      : doc(collection(db, "vendors"));

    batch.set(vendorRef, { ...data, approved: true, ownerUid: null });

    for (const item of menu) {
      const { id: itemId, ...itemData } = item;
      const menuItemRef = itemId
        ? doc(db, "vendors", vendorRef.id, "menu", itemId)
        : doc(collection(db, "vendors", vendorRef.id, "menu"));

      batch.set(menuItemRef, {
        ...itemData,
        photoUrl: itemData.photoUrl ?? null,
        available: itemData.available ?? true,
      });
    }
  }
  await batch.commit();
}
