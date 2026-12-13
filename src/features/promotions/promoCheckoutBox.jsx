// Feature: Promotions
// Owner: 2413546

import { useEffect, useState } from "react";
import { usePromotions } from "./usePromotions.js";
import { getStoredVendorPromo, setStoredVendorPromo } from "./promoBanner.jsx";

export function calculatePromoDiscount(promo, subtotal) {
  if (!promo || !promo.active || subtotal <= 0) return 0;
  if (promo.minSpend && subtotal < Number(promo.minSpend)) return 0;

  const discount =
    promo.discountType === "percent"
      ? (subtotal * Number(promo.discountValue)) / 100
      : Number(promo.discountValue);

  return Math.min(subtotal, Math.max(0, discount));
}

export default function PromoCheckoutBox({
  vendorId,
  subtotal,
  appliedPromo,
  onApplyPromo,
  onClearPromo,
}) {
  const { promos } = usePromotions(vendorId);
  const [codeInput, setCodeInput] = useState("");
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    if (!vendorId || appliedPromo || promos.length === 0) return;
    const saved = getStoredVendorPromo(vendorId);
    if (!saved?.code) return;

    const matched = promos.find(
      (p) => p.active && p.code?.toUpperCase() === saved.code.toUpperCase()
    );
    if (!matched) return;

    setCodeInput(matched.code);
    if (!matched.minSpend || subtotal >= Number(matched.minSpend)) {
      const discountAmount = calculatePromoDiscount(matched, subtotal);
      onApplyPromo({
        promoId: matched.id,
        code: matched.code,
        vendorId: matched.vendorId,
        discountAmount,
      });
      setFeedback(`Applied ${matched.code} (-RM ${discountAmount.toFixed(2)}).`);
    } else {
      setFeedback(
        `Selected ${matched.code} — requires min. spend RM ${Number(matched.minSpend).toFixed(2)}.`
      );
    }
  }, [vendorId, promos, subtotal, appliedPromo, onApplyPromo]);

  function handleApply(e) {
    e.preventDefault();
    setFeedback("");

    const entered = codeInput.trim().toUpperCase();
    if (!entered) {
      setFeedback("Enter a promo code to apply.");
      return;
    }

    const match = promos.find(
      (p) => p.active && p.code?.toUpperCase() === entered
    );

    if (!match) {
      setFeedback("No active promo matches that code for this shop.");
      return;
    }

    if (match.minSpend && subtotal < Number(match.minSpend)) {
      setFeedback(
        `Requires a minimum spend of RM ${Number(match.minSpend).toFixed(2)}.`
      );
      return;
    }

    const discountAmount = calculatePromoDiscount(match, subtotal);
    onApplyPromo({
      promoId: match.id,
      code: match.code,
      vendorId: match.vendorId,
      discountAmount,
    });
    setFeedback(`Applied ${match.code} (-RM ${discountAmount.toFixed(2)}).`);
  }

  return (
    <div style={{ marginTop: "0.75rem" }}>
      <form onSubmit={handleApply}>
        <input
          type="text"
          placeholder="Enter promo code"
          value={codeInput}
          onChange={(e) => setCodeInput(e.target.value)}
        />
        <button type="submit">Apply</button>
        {appliedPromo && (
          <button
            type="button"
            onClick={() => {
              setStoredVendorPromo(vendorId, null);
              setCodeInput("");
              setFeedback("");
              onClearPromo();
            }}
          >
            Clear
          </button>
        )}
      </form>
      {feedback && <p className="muted">{feedback}</p>}
    </div>
  );
}