import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge";

const formatDate = (dateValue) => {
  if (!dateValue) return "—";
  return new Date(dateValue).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

function ItemList({ items, onDelete, deletingId }) {
  if (!items.length) {
    return (
      <div className="empty-state card">
        <h3>No matching reports</h3>
        <p>Try adjusting your search or filters, or submit a new item report.</p>
        <Link to="/report" className="btn btn-primary">
          Report an Item
        </Link>
      </div>
    );
  }

  return (
    <div className="item-grid">
      {items.map((item) => (
        <article className="card item-card" key={item._id}>
          <div className="item-card-top">
            <StatusBadge value={item.reportType} variant="type" />
            <StatusBadge value={item.status} variant="status" />
          </div>

          <h3 className="item-title">
            <Link to={`/items/${item._id}`}>{item.itemName}</Link>
          </h3>

          <p className="item-description">{item.description}</p>

          <dl className="item-meta">
            <div>
              <dt>Category</dt>
              <dd>{item.category}</dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>{item.location}</dd>
            </div>
            <div>
              <dt>Reported On</dt>
              <dd>{formatDate(item.reportDate)}</dd>
            </div>
            <div>
              <dt>By</dt>
              <dd>{item.studentName}</dd>
            </div>
          </dl>

          <div className="item-card-actions">
            <Link to={`/items/${item._id}`} className="btn btn-secondary btn-sm">
              View Details
            </Link>
            {onDelete && (
              <button
                type="button"
                className="btn btn-danger-ghost btn-sm"
                onClick={() => onDelete(item._id)}
                disabled={deletingId === item._id}
              >
                {deletingId === item._id ? "Deleting..." : "Delete"}
              </button>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}

export default ItemList;
