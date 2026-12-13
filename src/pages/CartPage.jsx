import { useNavigate } from "react-router";
import { useCart } from "../hooks/useCart.js";
import CartItem from "../components/CartItem.jsx";
import CheckoutForm from "../components/CheckoutForm.jsx";
import { useState } from "react";
import { useAuth } from "../hooks/useAuth.js";
import { placeOrders } from "../services/orders.js";
import PromoCheckoutBox from "../features/promotions/promoCheckoutBox.jsx"; // ── feature Promotions · owner 2413546 ──

function CartPage() {
  const { cart, total, changeQty, removeFromCart, clearCart } = useCart();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [error, setError] = useState("");
  const [appliedPromo, setAppliedPromo] = useState(null); // ── feature Promotions · owner 2413546 ──

  async function handlePlaceOrder(details) {
    setError("");
    try {
      const orderDetails = appliedPromo
        ? {
            ...details,
            promoCode: appliedPromo.code,
            discountAmount: appliedPromo.discountAmount,
          }
        : details;
      await placeOrders(user, cart, orderDetails);
      clearCart();
      setAppliedPromo(null);
      navigate("/orders");
    } catch (err) {
      setError(`Could not place the order: ${err.message}`);
    }
  }

  if (cart.length === 0) {
    return (
      <section>
        <h2 className="section-title">Your cart</h2>
        <p className="muted">
          Your cart is empty. Pick something from a menu first.
        </p>
      </section>
    );
  }

  return (
    <section>
      <h2 className="section-title">Your cart</h2>
      {error && (
        <p className="field-error" role="alert">
          {error}
        </p>
      )}
      <div className="cart-layout">
        <div className="card">
          <ul className="cart-list">
            {cart.map((line) => (
              <CartItem
                key={line.item.id}
                line={line}
                onChangeQty={changeQty}
                onRemove={removeFromCart}
              />
            ))}
          </ul>
          {/* ── feature Promotions · owner 2413546 ── */}
          <PromoCheckoutBox
            vendorId={cart[0]?.item?.vendorId}
            subtotal={total}
            appliedPromo={appliedPromo}
            onApplyPromo={setAppliedPromo}
            onClearPromo={() => setAppliedPromo(null)}
          />
          <p className="cart-total">
            Total: RM{" "}
            {Math.max(0, total - (appliedPromo?.discountAmount || 0)).toFixed(2)}
          </p>
        </div>
        <CheckoutForm
          defaultName={user?.displayName ?? ""}
          onPlaceOrder={handlePlaceOrder}
        />
      </div>
    </section>
  );
}

export default CartPage;