// Feature: Promotions
// Owner: 2413546

import { useState } from "react";
import { useAuth } from "../../hooks/useAuth.js";
import { usePromotions } from "./usePromotions.js";
import { formatDiscountLabel } from "./promoBanner.jsx";

export default function PromoManager({ vendor }) {
  const { user } = useAuth();
  const { promos, loading, createPromo, togglePromoActive, removePromo } =
    usePromotions(vendor?.id);

  const [code, setCode] = useState("");
  const [discountType, setDiscountType] = useState("percent");
  const [discountValue, setDiscountValue] = useState("");
  const [minSpend, setMinSpend] = useState("");
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState("");

  const isShopOwner = Boolean(
    user?.uid && vendor?.ownerUid && user.uid === vendor.ownerUid
  );

  if (!isShopOwner) {
    return null;
  }

  async function handleCreate(e) {
    e.preventDefault();
    setStatusMsg("");
    if (!code.trim()) {
      setStatusMsg("Please enter a promo code.");
      return;
    }
    if (!discountValue || Number(discountValue) <= 0) {
      setStatusMsg("Please enter a valid discount amount greater than 0.");
      return;
    }

    try {
      setSaving(true);
      await createPromo({
        code,
        discountType,
        discountValue,
        minSpend: minSpend === "" ? "0" : minSpend,
      });
      setCode("");
      setDiscountValue("");
      setMinSpend("");
      setStatusMsg("Promotion created.");
    } catch (err) {
      setStatusMsg(err.message || "Could not create promotion.");
    } finally {
      setSaving(false);
    }
  }

  const inputStyle = {
    width: "100%",
    padding: "0.5rem 0.65rem",
    border: "1px solid #d1d5db",
    borderRadius: "6px",
    fontSize: "0.9rem",
    boxSizing: "border-box",
  };

  const labelStyle = {
    display: "flex",
    flexDirection: "column",
    gap: "0.3rem",
    fontSize: "0.82rem",
    fontWeight: 600,
    color: "#374151",
  };

  const hintStyle = {
    fontSize: "0.75rem",
    fontWeight: 400,
    color: "#6b7280",
  };

  return (
    <section
      className="card"
      aria-label="Manage promotions"
      style={{ marginTop: "1.25rem", marginBottom: "1.25rem" }}
    >
      <h3 style={{ marginTop: 0, marginBottom: "0.9rem" }}>
        Manage Promotions ({vendor.name})
      </h3>

      <form
        onSubmit={handleCreate}
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: "0.85rem",
          alignItems: "start",
        }}
      >
        <label style={labelStyle}>
          <span>Promo Code</span>
          <input
            type="text"
            placeholder="e.g. COFFEE10"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            style={inputStyle}
          />
          <span style={hintStyle}>Code students type at checkout</span>
        </label>

        <label style={labelStyle}>
          <span>Discount Type</span>
          <select
            value={discountType}
            onChange={(e) => setDiscountType(e.target.value)}
            style={inputStyle}
          >
            <option value="percent">Percentage (% off)</option>
            <option value="fixed">Fixed Amount (RM off)</option>
          </select>
          <span style={hintStyle}>Choose % off or flat RM off</span>
        </label>

        <label style={labelStyle}>
          <span>
            {discountType === "percent" ? "Discount Percentage" : "Discount Amount (RM)"}
          </span>
          <input
            type="number"
            min="1"
            step="any"
            placeholder={
              discountType === "percent"
                ? "Enter % off (e.g. 10 for 10%)"
                : "Enter RM off (e.g. 2.00)"
            }
            value={discountValue}
            onChange={(e) => setDiscountValue(e.target.value)}
            required
            style={inputStyle}
          />
          <span style={hintStyle}>
            {discountType === "percent"
              ? "How many % to deduct from subtotal"
              : "How much RM to deduct from subtotal"}
          </span>
        </label>

        <label style={labelStyle}>
          <span>Minimum Spend (RM)</span>
          <input
            type="number"
            min="0"
            step="any"
            placeholder="Optional (e.g. 10.00, 0 = none)"
            value={minSpend}
            onChange={(e) => setMinSpend(e.target.value)}
            style={inputStyle}
          />
          <span style={hintStyle}>Minimum cart total needed (leave 0 for no minimum)</span>
        </label>

        <div style={{ display: "flex", flexDirection: "column", gap: "0.3rem" }}>
          <span style={{ fontSize: "0.82rem", visibility: "hidden" }}>Action</span>
          <button
            type="submit"
            disabled={saving}
            style={{
              backgroundColor: "#0f6b58",
              color: "#ffffff",
              border: "none",
              borderRadius: "6px",
              padding: "0.55rem 1rem",
              fontWeight: 600,
              cursor: saving ? "not-allowed" : "pointer",
              opacity: saving ? 0.7 : 1,
              height: "36px",
            }}
          >
            {saving ? "Saving..." : "+ Create promo"}
          </button>
        </div>
      </form>

      {statusMsg && (
        <p className="muted" style={{ marginTop: "0.65rem", marginBottom: 0 }}>
          {statusMsg}
        </p>
      )}

      <hr style={{ border: "none", borderTop: "1px solid #e5e7eb", margin: "1rem 0" }} />

      {loading ? (
        <p className="muted" style={{ margin: 0 }}>Loading shop promos...</p>
      ) : promos.length === 0 ? (
        <p className="muted" style={{ margin: 0 }}>
          No promotions created for this shop yet.
        </p>
      ) : (
        <ul
          style={{
            listStyle: "none",
            padding: 0,
            margin: 0,
            display: "flex",
            flexDirection: "column",
            gap: "0.6rem",
          }}
        >
          {promos.map((promo) => (
            <li
              key={promo.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "0.75rem",
                padding: "0.6rem 0.75rem",
                backgroundColor: "#f9fafb",
                border: "1px solid #e5e7eb",
                borderRadius: "8px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexWrap: "wrap" }}>
                <strong>{promo.code}</strong>
                <span className="muted">
                  · {formatDiscountLabel(promo)}
                  {promo.minSpend > 0 ? ` (min. RM ${Number(promo.minSpend).toFixed(2)})` : ""}
                </span>
                <span
                  style={{
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    padding: "0.15rem 0.5rem",
                    borderRadius: "999px",
                    backgroundColor: promo.active ? "#e6f2ef" : "#f3f4f6",
                    color: promo.active ? "#0f6b58" : "#6b7280",
                  }}
                >
                  {promo.active ? "Active" : "Inactive"}
                </span>
              </div>

              <div style={{ display: "flex", gap: "0.5rem" }}>
                <button
                  type="button"
                  onClick={() => togglePromoActive(promo.id, promo.active)}
                  style={{
                    backgroundColor: "#ffffff",
                    color: "#0f6b58",
                    border: "1px solid #0f6b58",
                    borderRadius: "6px",
                    padding: "0.35rem 0.75rem",
                    fontSize: "0.85rem",
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  {promo.active ? "Deactivate" : "Activate"}
                </button>
                <button
                  type="button"
                  onClick={() => removePromo(promo.id)}
                  style={{
                    backgroundColor: "#ffffff",
                    color: "#b91c1c",
                    border: "1px solid #fca5a5",
                    borderRadius: "6px",
                    padding: "0.35rem 0.75rem",
                    fontSize: "0.85rem",
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}