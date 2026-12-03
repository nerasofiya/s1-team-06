import { useMemo } from "react";
import { Link, useParams, useSearchParams } from "react-router";
import { useVendor } from "../hooks/useVendor.js";
import { filterMenuByName } from "../features.js";
import MenuSearch from "../components/MenuSearch.jsx";
import MenuList from "../components/MenuList.jsx";
import { Loading, ErrorMessage } from "../components/Status.jsx";

function VendorPage() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const searchTerm = searchParams.get("q") || "";

  const { vendor, menu, loading, error } = useVendor(id);
  const filteredMenu = useMemo(
    () => filterMenuByName(menu, searchTerm),
    [menu, searchTerm],
  );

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
      <MenuSearch />
      <MenuList items={items} />
    </section>
  );
}

export default VendorPage;
