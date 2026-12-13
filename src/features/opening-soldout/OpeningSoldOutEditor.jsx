// Feature: Opening hours and Sold Out
// Owner: 2416464

import { useEffect, useState } from "react";
import { updateOpeningHours, toggleSoldOut } from "./openingSoldOut.js";

function OpeningSoldOutEditor({ vendor, menu = [] }) {
  const [openHours, setOpenHours] = useState(vendor?.openHours || "");
  const [status, setStatus] = useState("");

  useEffect(() => {
    setOpenHours(vendor?.openHours || "");
  }, [vendor?.id, vendor?.openHours]);

  async function handleSaveHours(e) {
    e.preventDefault();
    if (!vendor?.id) return;
    setStatus("");
    try {
      await updateOpeningHours(vendor.id, openHours);
      setStatus("Saved");
    } catch (err) {
      setStatus(err.message);
    }
  }

  async function handleToggle(item) {
    if (!vendor?.id) return;
    setStatus("");
    try {
      await toggleSoldOut(vendor.id, item);
    } catch (err) {
      setStatus(err.message);
    }
  }

  return (
    <div className="card">
      <h3>Opening Hours & Availability</h3>
      <form onSubmit={handleSaveHours}>
        <input
          type="text"
          value={openHours}
          onChange={(e) => setOpenHours(e.target.value)}
          placeholder="Opening hours (e.g. Mon-Sun 10:00-22:00)"
        />
        <button type="submit" className="btn">
          Save hours
        </button>
      </form>
      {status && <p className="muted">{status}</p>}

      <ul>
        {menu.map((item) => {
          const soldOut = item.available === false;
          return (
            <li key={item.id}>
              <span>
                {item.name} — {soldOut ? "Sold out" : "Available"}
              </span>
              <button
                type="button"
                className="btn"
                onClick={() => handleToggle(item)}
              >
                {soldOut ? "Mark available" : "Mark sold out"}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default OpeningSoldOutEditor;