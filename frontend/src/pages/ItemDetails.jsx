import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import StatusBadge from "../components/StatusBadge";
import { deleteItem, getItemById, updateItem } from "../services/item.service";

const formatDate = (dateValue) => {
  if (!dateValue) return "—";
  return new Date(dateValue).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

function ItemDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState(location.state?.message || "");
  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const loadItem = async () => {
      try {
        setLoading(true);
        setError("");
        const data = await getItemById(id);
        setItem(data);
      } catch (err) {
        setError(err.message || "Failed to load item details.");
      } finally {
        setLoading(false);
      }
    };

    loadItem();
  }, [id]);

  const handleStatusChange = async (newStatus) => {
    try {
      setUpdatingStatus(true);
      setError("");
      setMessage("");
      const updated = await updateItem(id, { status: newStatus });
      setItem(updated);
      setMessage(`Status updated to ${newStatus}.`);
    } catch (err) {
      setError(err.message || "Failed to update status.");
    } finally {
      setUpdatingStatus(false);
    }
  };

  const handleDelete = async () => {
    const confirmed = window.confirm("Delete this item report permanently?");
    if (!confirmed) return;

    try {
      setDeleting(true);
      setError("");
      await deleteItem(id);
      navigate("/browse");
    } catch (err) {
      setError(err.message || "Failed to delete report.");
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <section className="page page-narrow">
        <div className="card empty-state">
          <p className="muted-text">Loading item details...</p>
        </div>
      </section>
    );
  }

  if (error && !item) {
    return (
      <section className="page page-narrow">
        <div className="alert alert-error">{error}</div>
        <Link to="/browse" className="btn btn-secondary">
          Back to Browse Items
        </Link>
      </section>
    );
  }

  return (
    <section className="page page-narrow">
      <div className="breadcrumb">
        <Link to="/browse" className="text-link">
          &larr; Back to Browse Items
        </Link>
      </div>

      {message && <div className="alert alert-success">{message}</div>}
      {error && <div className="alert alert-error">{error}</div>}

      <div className="card details-card">
        <div className="details-header">
          <div className="badge-row">
            <StatusBadge value={item.reportType} variant="type" />
            <StatusBadge value={item.status} variant="status" />
          </div>
          <h1>{item.itemName}</h1>
          <p className="details-description">{item.description}</p>
        </div>

        <div className="details-grid">
          <div className="detail-item">
            <span className="detail-label">Category</span>
            <span className="detail-value">{item.category}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Location</span>
            <span className="detail-value">{item.location}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Report Date</span>
            <span className="detail-value">{formatDate(item.reportDate)}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Current Status</span>
            <span className="detail-value">{item.status}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Student Name</span>
            <span className="detail-value">{item.studentName}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Roll Number</span>
            <span className="detail-value">{item.rollNumber}</span>
          </div>
          <div className="detail-item detail-item-full">
            <span className="detail-label">Contact Email</span>
            <a className="detail-value text-link" href={`mailto:${item.contactEmail}`}>
              {item.contactEmail}
            </a>
          </div>
        </div>

        <div className="form-divider" />

        <div className="status-panel">
          <div>
            <h2>Update Report Status</h2>
            <p className="muted-text">
              Mark this item as claimed when someone reaches out, or returned once handed over.
            </p>
          </div>
          <div className="status-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => handleStatusChange("Claimed")}
              disabled={updatingStatus || item.status === "Claimed"}
            >
              Mark as Claimed
            </button>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => handleStatusChange("Returned")}
              disabled={updatingStatus || item.status === "Returned"}
            >
              Mark as Returned
            </button>
            {item.status !== "Open" && (
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => handleStatusChange("Open")}
                disabled={updatingStatus}
              >
                Reopen Report
              </button>
            )}
          </div>
        </div>

        <div className="details-footer">
          <span className="muted-small">
            Last updated: {formatDate(item.updatedAt)}
          </span>
          <button
            type="button"
            className="btn btn-danger-ghost btn-sm"
            onClick={handleDelete}
            disabled={deleting}
          >
            {deleting ? "Deleting..." : "Delete Report"}
          </button>
        </div>
      </div>
    </section>
  );
}

export default ItemDetails;
