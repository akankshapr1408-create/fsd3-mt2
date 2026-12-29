import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ItemList from "../components/ItemList";
import { deleteItem, getItems } from "../services/item.service";

const REPORT_TYPES = ["All", "Lost", "Found"];
const CATEGORIES = [
  "All",
  "Electronics",
  "ID Card",
  "Books",
  "Bags",
  "Accessories",
  "Other",
];

function BrowseItems() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");
  const [reportType, setReportType] = useState("All");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  const loadItems = async (filters) => {
    try {
      setLoading(true);
      setError("");
      const data = await getItems(filters);
      setItems(data);
    } catch (err) {
      setError(err.message || "Failed to load items.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      loadItems({ search, reportType, category });
    }, 200);

    return () => clearTimeout(timer);
  }, [search, reportType, category]);

  const handleDelete = async (id) => {
    const confirmed = window.confirm("Are you sure you want to delete this report?");
    if (!confirmed) return;

    try {
      setDeletingId(id);
      setError("");
      await deleteItem(id);
      setItems((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      setError(err.message || "Could not delete item report.");
    } finally {
      setDeletingId(null);
    }
  };

  const handleResetFilters = () => {
    setSearch("");
    setReportType("All");
    setCategory("All");
  };

  const hasActiveFilters = search.trim() || reportType !== "All" || category !== "All";

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <h1>Browse Items</h1>
          <p className="page-subtitle">
            Search reported items by name or narrow them down by type and category.
          </p>
        </div>
        <Link to="/report" className="btn btn-primary">
          Report an Item
        </Link>
      </div>

      <div className="card filter-bar">
        <div className="filter-group filter-search">
          <label htmlFor="search">Search by Item Name</label>
          <input
            id="search"
            type="search"
            placeholder="Search charger, ID card, bottle..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <div className="filter-group">
          <label htmlFor="reportType">Type</label>
          <select
            id="reportType"
            value={reportType}
            onChange={(event) => setReportType(event.target.value)}
          >
            {REPORT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type === "All" ? "All Types" : type}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="category">Category</label>
          <select
            id="category"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat === "All" ? "All Categories" : cat}
              </option>
            ))}
          </select>
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            className="btn btn-secondary filter-reset"
            onClick={handleResetFilters}
          >
            Clear
          </button>
        )}
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {loading ? (
        <div className="card empty-state">
          <p className="muted-text">Loading reported items...</p>
        </div>
      ) : (
        <>
          <p className="result-count">
            Showing {items.length} {items.length === 1 ? "report" : "reports"}
          </p>
          <ItemList items={items} onDelete={handleDelete} deletingId={deletingId} />
        </>
      )}
    </section>
  );
}

export default BrowseItems;
