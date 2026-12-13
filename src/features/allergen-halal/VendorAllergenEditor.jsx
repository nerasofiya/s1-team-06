// Feature: Vendor Allergen Editor
// Owner: 2410350
import { useEffect, useState } from "react";
import {
  COMMON_ALLERGENS,
  getItemDietaryInfo,
  toggleAllergenInList,
  updateMenuItemDietary,
} from "./allergenHalal";

function VendorAllergenEditor({ vendorId, item }) {
  const initialDietary = getItemDietaryInfo(item);
  const [halal, setHalal] = useState(initialDietary.isHalal);
  const [allergens, setAllergens] = useState(initialDietary.allergens);
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState("");
  const [errMsg, setErrMsg] = useState("");

  useEffect(() => {
    const updated = getItemDietaryInfo(item);
    setHalal(updated.isHalal);
    setAllergens(updated.allergens);
  }, [item.id, item.halal, item.allergens]);

  function toggleAllergen(allergen) {
    setSavedMsg("");
    setAllergens((prev) => toggleAllergenInList(prev, allergen));
  }

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true);
    setErrMsg("");
    setSavedMsg("");
    try {
      await updateMenuItemDietary(vendorId, item.id, { halal, allergens });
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
