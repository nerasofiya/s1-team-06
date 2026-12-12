import { useEffect, useState } from "react";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "../../firebase.js"; // adjust path if your firebase export lives elsewhere

const COMMON_ALLERGENS = ["Nuts", "Dairy", "Eggs", "Gluten", "Soy", "Seafood"];

function VendorAllergenEditor({ vendorId, item }) {
  const [halal, setHalal] = useState(
    item.halal !== undefined ? Boolean(item.halal) : true,
  );
  const [allergens, setAllergens] = useState(
    Array.isArray(item.allergens) ? item.allergens : [],
  );
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState("");
  const [errMsg, setErrMsg] = useState("");

  useEffect(() => {
    setHalal(item.halal !== undefined ? Boolean(item.halal) : true);
    setAllergens(Array.isArray(item.allergens) ? item.allergens : []);
  }, [item.id, item.halal, item.allergens]);

  function toggleAllergen(allergen) {
    setSavedMsg("");
    setAllergens((prev) =>
      prev.includes(allergen)
        ? prev.filter((a) => a !== allergen)
        : [...prev, allergen],
    );
  }

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true);
    setErrMsg("");
    setSavedMsg("");
    try {
      const itemRef = doc(db, "vendors", vendorId, "menu", item.id);
      await updateDoc(itemRef, {
        halal: Boolean(halal),
        allergens,
      });
      setSavedMsg("Saved");
    } catch (err) {
      setErrMsg(err.message || "Failed to update item");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="vendor-allergen-editor" onSubmit={handleSave}>
      <label className="vendor-halal-toggle">
        <input
          type="checkbox"
          checked={halal}
          onChange={(e) => {
            setSavedMsg("");
            setHalal(e.target.checked);
          }}
        />{" "}
        Halal
      </label>

      <div className="vendor-allergen-checks">
        {COMMON_ALLERGENS.map((allergen) => (
          <label key={allergen} className="vendor-allergen-chip">
            <input
              type="checkbox"
              checked={allergens.includes(allergen)}
              onChange={() => toggleAllergen(allergen)}
            />{" "}
            {allergen}
          </label>
        ))}
      </div>

      <button type="submit" className="btn btn-sm" disabled={saving}>
        {saving ? "Saving..." : "Save dietary info"}
      </button>

      {savedMsg && <span className="muted">{savedMsg}</span>}
      {errMsg && (
        <span className="field-error" role="alert">
          {errMsg}
        </span>
      )}
    </form>
  );
}

export default VendorAllergenEditor;
