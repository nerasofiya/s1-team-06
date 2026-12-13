// Feature: Promotions
// Owner: 2413546

import { useEffect, useState } from "react";
import { usePromotions } from "./usePromotions.js";

export function formatDiscountLabel(promo) {
  if (!promo) return "";
  if (promo.discountType === "percent") {
    return `${promo.discountValue}% off`;
  }
  return `RM ${Number(promo.discountValue).toFixed(2)} off`;
}

export function getStoredVendorPromo(vendorId) {
  if (!vendorId || typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(`campuseats_promo_${vendorId}`);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function setStoredVendorPromo(vendorId, promo) {
  if (!vendorId || typeof window === "undefined") return;
  try {
    if (!promo) {
      window.sessionStorage.removeItem(`campuseats_promo_${vendorId}`);
    } else {
      window.sessionStorage.setItem(
        `campuseats_promo_${vendorId}`,
        JSON.stringify(promo)
      );
    }
  } catch {
    // Ignore storage quota/restriction errors
  }
}

export default function PromoBanner({ vendorId, vendorName, onSelectPromo }) {
  const { promos, loading } = usePromotions(vendorId);
  const [selectedCode, setSelectedCode] = useState("");
  const activePromos = promos.filter((promo) => promo.active);

  useEffect(() => {
    const existing = getStoredVendorPromo(vendorId);
    if (existing?.code) {
      setSelectedCode(existing.code.toUpperCase());
    }
  }, [vendorId]);

  if (loading || activePromos.length === 0) {
    return null;
  }

  function handlePickPromo(promo) {
    const payload = {
      promoId: promo.id,
      code: promo.code,
      vendorId: promo.vendorId,
      discountType: promo.discountType,
      discountValue: Number(promo.discountValue),
      minSpend: Number(promo.minSpend) || 0,
    };
    setStoredVendorPromo(vendorId, payload);
    setSelectedCode(promo.code.toUpperCase());
    if (typeof onSelectPromo === "function") {
      onSelectPromo(payload);
    }
  }

  return (
    <div
      className="card"
      aria-label="Active promotions"
      style={{ marginBottom: "1rem" }}
    >
      <h3 style={{ marginBottom: "0.75rem" }}>
        Active Promotions{vendorName ? ` · ${vendorName}` : ""}
      </h3>
      <ul
        style={{
          listStyle: "none",
          padding: 0,
          margin: 0,
          display: "flex",
          flexDirection: "column",
          gap: "0.5rem",
        }}
      >
        {activePromos.map((promo) => {
          const isPicked = selectedCode === promo.code?.toUpperCase();
          return (
            <li
              key={promo.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "1rem",
              }}
            >
              <span>
                <strong>{promo.code}</strong> — {formatDiscountLabel(promo)}
                {promo.minSpend > 0
                  ? ` (min. spend RM ${Number(promo.minSpend).toFixed(2)})`
                  : ""}
              </span>
              <button
                type="button"
                onClick={() => handlePickPromo(promo)}
                style={{
                  backgroundColor: isPicked ? "#e6f2ef" : "#0f6b58",
                  color: isPicked ? "#0f6b58" : "#ffffff",
                  border: "1px solid #0f6b58",
                  borderRadius: "6px",
                  padding: "0.4rem 1rem",
                  fontWeight: 600,
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                }}
              >
                {isPicked ? "Selected ✓" : "Apply"}
              </button>
            </li>
          );
        })}
      </ul>
      {selectedCode && (
        <p className="muted" style={{ marginTop: "0.6rem", marginBottom: 0 }}>
          Promo <strong>{selectedCode}</strong> selected — go to Cart to confirm
          discount.
        </p>
      )}
    </div>
  );
}