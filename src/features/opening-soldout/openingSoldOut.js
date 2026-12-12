// Feature: Opening hours and Sold Out
// Owner: 2416464

import { doc, updateDoc } from "firebase/firestore";
import { db } from "../../firebase.js";

export async function updateOpeningHours(vendorId, openHours) {
  const vendorRef = doc(db, "vendors", vendorId);
  await updateDoc(vendorRef, {
    openHours: openHours.trim(),
  });
}

export async function toggleSoldOut(vendorId, item) {
  const itemRef = doc(db, "vendors", vendorId, "menu", item.id);
  const nextAvailable = item.available === false ? true : false;
  await updateDoc(itemRef, {
    available: nextAvailable,
  });
}

export async function setItemSoldOut(vendorId, itemId, soldOut) {
  const itemRef = doc(db, "vendors", vendorId, "menu", itemId);
  await updateDoc(itemRef, {
    available: !soldOut,
  });
}