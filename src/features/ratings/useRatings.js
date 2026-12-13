// Feature: Ratings and reviews
// Owner: 2410656

import { useEffect, useMemo, useState } from "react";
import {
  collection, query, where, onSnapshot,
  doc, setDoc, updateDoc, deleteDoc, serverTimestamp,
} from "firebase/firestore";
import { db, auth } from "../../firebase"; 

// Pending writes have no server time yet, so treat them as newest.
const millis = (r) => r.createdAt?.toMillis?.() ?? Number.MAX_SAFE_INTEGER;

// All reviews for one shop, live. Also returns the average and count.
export function useRatings(vendorId) {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!vendorId) 
        return undefined;
    setLoading(true);

    const q = query(collection(db, "reviews"), where("vendorId", "==", vendorId));

    const unsubscribe = onSnapshot(
      q,
      (snap) => {
        const rows = snap.docs.map((d) => ({
          id: d.id,
          ...d.data(),
          pending: d.metadata.hasPendingWrites,
        }));
        rows.sort((a, b) => millis(b) - millis(a));
        setReviews(rows);
        setLoading(false);
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      }
    );
    return unsubscribe; 
  }, [vendorId]);

  const { average, count } = useMemo(() => {
    const total = reviews.reduce((sum, r) => sum + r.rating, 0);
    return { average: reviews.length ? total / reviews.length : 0, count: reviews.length };
  }, [reviews]);

  return { reviews, average, count, loading, error };
}

// The signed-in student's review for one order (doc id = order id, so one per order).
export function useMyReview(orderId) {
  const [review, setReview] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!orderId) return undefined;
    const unsubscribe = onSnapshot(
      doc(db, "reviews", orderId),
      (snap) => {
        setReview(snap.exists() ? { id: snap.id, ...snap.data() } : null);
        setLoading(false);
      },
      () => setLoading(false)
    );
    return unsubscribe;
  }, [orderId]);

  return { review, loading };
}

// order must be a collected order of the current user: { id, vendorId }
export function saveReview({ order, rating, comment, existing }) {
  const user = auth.currentUser;
  const ref = doc(db, "reviews", order.id);
  const text = comment.trim();

  // Not awaited by the caller when offline: Firestore queues the write.
  if (existing) return updateDoc(ref, { rating, comment: text });
  return setDoc(ref, {
    orderId: order.id,
    uid: user.uid,
    vendorId: order.vendorId,
    authorName: user.displayName || "Student",
    rating,
    comment: text,
    createdAt: serverTimestamp(),
  });
}

export const removeReview = (orderId) => deleteDoc(doc(db, "reviews", orderId));