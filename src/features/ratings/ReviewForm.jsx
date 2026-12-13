// Feature: Ratings and reviews
// Owner: 2410656

import { useEffect, useState } from 'react';
import RatingStars from "./RatingStars.jsx";
import { useMyReview, saveReview, removeReview } from "./useRatings.js";

const MAX = 500;

// Show this on a collected order: <ReviewForm order={order} />
export default function ReviewForm({ order }) {
  const { review, loading } = useMyReview(order.id);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [message, setMessage] = useState('');

  // Fill the form when an existing review loads.
  useEffect(() => {
    if (review) {
      setRating(review.rating);
      setComment(review.comment);
    }
  }, [review]);

  if (order.status !== 'Collected') return null; 
  if (loading) return <p className="rv-note">Loading…</p>;

  const handleSave = async () => {
    if (rating < 1) {
      setMessage('Choose 1 to 5 stars first.');
      return;
    }
    try {
      const pending = saveReview({ order, rating, comment, existing: !!review });
      if (!navigator.onLine) {
        setMessage('Saved on this device. It will send when you are back online.');
        return; // do not wait: the write is queued
      }
      await pending;
      setMessage(review ? 'Review updated.' : 'Review posted. Thank you!');
    } catch (err) {
      setMessage(
        err.code === 'permission-denied'
          ? 'You can only review an order you collected.'
          : 'Could not save your review. Try again.'
      );
    }
  };

  const handleDelete = async () => {
    try {
      await removeReview(order.id);
      setRating(0);
      setComment('');
      setMessage('Review deleted.');
    } catch {
      setMessage('Could not delete your review. Try again.');
    }
  };

  return (
    <section className="rv-form" aria-label="Review this order">
      <h3>{review ? 'Your review' : 'How was your order?'}</h3>
      <RatingStars value={rating} onChange={setRating} />
      <label htmlFor={`rv-${order.id}`} className="rv-label">Comment (optional)</label>
      <textarea
        id={`rv-${order.id}`}
        value={comment}
        maxLength={MAX}
        rows={3}
        onChange={(e) => setComment(e.target.value)}
        placeholder="What was good? What could be better?"
      />
      <div className="rv-row">
        <span className="rv-note">{comment.length}/{MAX}</span>
        <div>
          {review && (
            <button type="button" className="rv-btn rv-ghost" onClick={handleDelete}>
              Delete review
            </button>
          )}
          <button type="button" className="rv-btn" onClick={handleSave}>
            {review ? 'Update review' : 'Post review'}
          </button>
        </div>
      </div>
      {message && <p className="rv-note" role="status">{message}</p>}
    </section>
  );
}
