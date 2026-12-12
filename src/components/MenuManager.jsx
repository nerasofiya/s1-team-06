import { useState } from "react";
import { useSubscription } from "../hooks/useSubscription.js";
import {
  subscribeToMenu,
  addMenuItem,
  setItemAvailable,
  deleteMenuItem,
} from "../services/vendors.js";
import VendorAllergenEditor from "../features/allergen-halal/VendorAllergenEditor.jsx";

const ALLERGEN_OPTIONS = ["Nuts", "Dairy", "Eggs", "Gluten", "Soy", "Seafood"];
const EMPTY = {
  name: "",
  description: "",
  price: "",
  category: "",
  photoUrl: "",
  halal: true,
  allergens: [],
};

function MenuManager({ vendorId }) {
  const { data: menu } = useSubscription(subscribeToMenu, [vendorId], []);
  const [values, setValues] = useState(EMPTY);
  const [error, setError] = useState("");
  const handleChange = (e) =>
    setValues((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  async function handleAdd(e) {
    e.preventDefault();
    const price = Number(values.price);
    if (!values.name.trim() || !(price > 0))
      return setError("Name and a price above 0 are required.");
    setError("");
    try {
      await addMenuItem(vendorId, {
        ...values,
        name: values.name.trim(),
        price,
        halal: Boolean(values.halal),
        allergens: values.allergens,
      });

      setValues(EMPTY);
    } catch (err) {
      setError(err.message);
    }
  }
  function toggleNewAllergen(allergen) {
    setValues((prev) => {
      const exists = prev.allergens.includes(allergen);
      return {
        ...prev,
        allergens: exists
          ? prev.allergens.filter((a) => a !== allergen)
          : [...prev.allergens, allergen],
      };
    });
  }

  return (
    <div className="dash-grid">
      <ul className="card cart-list">
        {menu.map((item) => (
          <li key={item.id} className="cart-line menu-manager-item">
            <p className="cart-name menu-item-title">
              {item.name} · RM{Number(item.price).toFixed(2)}
            </p>

            <VendorAllergenEditor vendorId={vendorId} item={item} />

            <div className="menu-item-actions">
              <label className="menu-available-toggle">
                <input
                  type="checkbox"
                  checked={item.available}
                  onChange={(e) =>
                    setItemAvailable(vendorId, item.id, e.target.checked)
                  }
                />{" "}
                Available
              </label>
              <button
                type="button"
                className="link danger"
                onClick={() => deleteMenuItem(vendorId, item.id)}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
      <form className="card form" onSubmit={handleAdd}>
        <h3>Add an item</h3>
        {["name", "description", "price", "category", "photoUrl"].map((f) => (
          <input
            key={f}
            name={f}
            placeholder={f === "photoUrl" ? "Photo link (optional)" : f}
            type={f === "price" ? "number" : "text"}
            value={values[f]}
            onChange={handleChange}
          />
        ))}
        <label>
          <input
            type="checkbox"
            checked={values.halal}
            onChange={(e) =>
              setValues((prev) => ({ ...prev, halal: e.target.checked }))
            }
          />{" "}
          Halal item
        </label>

        <div>
          <span className="muted">Allergens:</span>
          {ALLERGEN_OPTIONS.map((allergen) => (
            <label key={allergen} style={{ marginLeft: "0.5rem" }}>
              <input
                type="checkbox"
                checked={values.allergens.includes(allergen)}
                onChange={() => toggleNewAllergen(allergen)}
              />{" "}
              {allergen}
            </label>
          ))}
        </div>

        {error && (
          <p className="field-error" role="alert">
            {error}
          </p>
        )}
        <button type="submit" className="btn">
          Add item
        </button>
      </form>
    </div>
  );
}

export default MenuManager;
