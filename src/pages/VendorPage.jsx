import { useMemo, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router";
import { useVendor } from "../hooks/useVendor.js";
import { filterMenuByName } from "../features.js";
import MenuSearch from "../components/MenuSearch.jsx";
import MenuList from "../components/MenuList.jsx";
import AllergenHalalFilter from "../features/allergen-halal/AllergenHalalFilter.jsx";
import { Loading, ErrorMessage } from "../components/Status.jsx";
import { useAuth } from "../hooks/useAuth.js";
import { useFavourites } from "../features/favourites/useFavourites.js";
import ReviewList from "../features/ratings/ReviewList.jsx";
import PromoBanner from "../features/promotions/promoBanner.jsx"; // ── feature Promotions · owner 2413546 ──
import PromoManager from "../features/promotions/promoManager.jsx"; // ── feature Promotions · owner 2413546 ──

function normalizeKey(value) {
  return String(value ?? "")
    .trim()
    .toLowerCase();
}

function VendorPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const { isFavourite, toggle } = useFavourites(user?.uid); // ── feature Favourites · owner 2415246 ──

  const [searchParams] = useSearchParams(); //- feture Halal Allergen Filter · owner 2410350
  const searchTerm = searchParams.get("q") || "";
  const [halalOnly, setHalalOnly] = useState(false);
  const [excludedAllergens, setExcludedAllergens] = useState([]);

  const {
    vendor,
    menu,
    loading,
    error,
    fromCache = false,
    hasPendingWrites = false,
  } = useVendor(id);

  const filteredMenu = useMemo(() => {
    const baseList = filterMenuByName(menu, searchTerm) || [];
    const excludedSet = new Set(excludedAllergens.map(normalizeKey));

    return baseList.filter((item) => {
      const isHalal = item.halal !== undefined ? Boolean(item.halal) : true;
      if (halalOnly && !isHalal) {
        return false;
      }

      if (excludedSet.size > 0 && Array.isArray(item.allergens)) {
        const hasExcluded = item.allergens.some((allergen) =>
          excludedSet.has(normalizeKey(allergen)),
        );
        if (hasExcluded) {
          return false;
        }
      }

      return true;
    });
  }, [menu, searchTerm, halalOnly, excludedAllergens]);

  const handleToggleAllergen = (allergen) => {
    const normalized = normalizeKey(allergen);
    setExcludedAllergens((prev) => {
      const prevNormalized = prev.map(normalizeKey);
      return prevNormalized.includes(normalized)
        ? prev.filter((item) => normalizeKey(item) !== normalized)
        : [...prev, allergen];
    });
  };

  const handleResetFilters = () => {
    setHalalOnly(false);
    setExcludedAllergens([]);
  };

  if (loading) return <Loading />;
  if (error)
    return (
      <ErrorMessage message={error} onRetry={() => window.location.reload()} />
    );
  if (!vendor)
    return (
      <p>
        Vendor not found. <Link to="/">Back to vendors</Link>
      </p>
    );

  const items = filteredMenu.map((item) => ({
    ...item,
    vendorName: vendor.name,
    vendorOwnerUid: vendor.ownerUid ?? null,
    isFavourite: isFavourite(vendor.id, item.id), // ── feature Favourites · owner 2415246 ──
  }));

  return (
    <section>
      <p>
        <Link to="/">← All vendors</Link>
      </p>
      <h2 className="section-title">{vendor.name}</h2>
      <p className="muted">
        {vendor.location} · {vendor.openHours}
      </p>
      <PromoBanner vendorId={vendor.id} vendorName={vendor.name} />{" "}
      {/* ── feature Promotions · owner 2413546 ── */}
      <MenuSearch />
      <AllergenHalalFilter
        halalOnly={halalOnly}
        onHalalChange={setHalalOnly}
        excludedAllergens={excludedAllergens}
        onToggleAllergen={handleToggleAllergen}
        onReset={handleResetFilters}
        fromCache={fromCache}
        hasPendingWrites={hasPendingWrites}
      />
      <MenuList items={items} onToggleFavourite={toggle} />
      <PromoManager vendor={vendor} />{" "}
      {/* ── feature Promotions · owner 2413546 ── */}
      <ReviewList vendorId={vendor.id} />
    </section>
  );
}

export default VendorPage;
