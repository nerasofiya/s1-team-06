// Feature: Promotions
// Owner: 2413546

import { useEffect, useState } from "react";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from "firebase/firestore";
import { db } from "../../firebase.js";

export function usePromotions(vendorId) {
  const [promos, setPromos] = useState([]);
  const [loading, setLoading] = useState(Boolean(vendorId));

  useEffect(() => {
    if (!vendorId) {
      setPromos([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    const promosQuery = query(
      collection(db, "promos"),
      where("vendorId", "==", vendorId)
    );

    const unsubscribe = onSnapshot(
      promosQuery,
      (snapshot) => {
        const list = snapshot.docs.map((d) => ({
          id: d.id,
          ...d.data(),
        }));
        setPromos(list);
        setLoading(false);
      },
      () => {
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [vendorId]);

  async function createPromo({ code, discountType, discountValue, minSpend = 0 }) {
    if (!vendorId) return;
    const normalizedCode = code.trim().toUpperCase();
    await addDoc(collection(db, "promos"), {
      vendorId,
      code: normalizedCode,
      discountType,
      discountValue: Number(discountValue),
      minSpend: Number(minSpend) || 0,
      active: true,
      createdAt: serverTimestamp(),
    });
  }

  async function togglePromoActive(promoId, currentActive) {
    await updateDoc(doc(db, "promos", promoId), {
      active: !currentActive,
    });
  }

  async function removePromo(promoId) {
    await deleteDoc(doc(db, "promos", promoId));
  }

  return {
    promos,
    loading,
    createPromo,
    togglePromoActive,
    removePromo,
  };
}