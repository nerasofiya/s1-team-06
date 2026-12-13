// Feature: Ratings and reviews
// Owner: 2410656
    
import RatingStars from './RatingStars';
import { useRatings } from './useRatings';

const formatDate = (ts) =>
  ts?.toDate ? ts.toDate().toLocaleDateString('en-MY', { day: 'numeric', month: 'short', year: 'numeric' }) : 'Just now';

// Show on a shop page: <ReviewList vendorId={vendor.id} />
export default function ReviewList({ vendorId }) {
  const { reviews, average, count, loading, error } = useRatings(vendorId);

  if (loading) return <p className="rv-note">Loading reviews…</p>;
  if (error) return <p className="rv-note" role="alert">Could not load reviews: {error}</p>;

  return (
    <section className="rv-list" aria-label="Shop reviews">
      <div className="rv-summary">
        <strong className="rv-avg">{count ? average.toFixed(1) : '–'}</strong>
        <div>
          <RatingStars value={average} />
          <p className="rv-note">{count === 1 ? '1 review' : `${count} reviews`}</p>
        </div>
      </div>

      {count === 0 && <p className="rv-note">No reviews yet. Collect an order to be the first.</p>}

      <ul>
        {reviews.map((r) => (
          <li key={r.id} className="rv-item">
            <div className="rv-row">
              <strong>{r.authorName}</strong>
              <span className="rv-note">{r.pending ? 'Sending…' : formatDate(r.createdAt)}</span>
            </div>
            <RatingStars value={r.rating} size={16} />
            {r.comment && <p>{r.comment}</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}
