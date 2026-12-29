import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getDashboardStats } from "../services/dashboard.service";
import { getItems } from "../services/item.service";
import StatusBadge from "../components/StatusBadge";

const formatDate = (dateValue) => {
  if (!dateValue) return "—";
  return new Date(dateValue).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

function Dashboard() {
  const [stats, setStats] = useState({
    totalReports: 0,
    lostItems: 0,
    foundItems: 0,
    openReports: 0,
    returnedItems: 0,
  });
  const [recentItems, setRecentItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        setLoading(true);
        setError("");
        const [statsData, itemsData] = await Promise.all([
          getDashboardStats(),
          getItems(),
        ]);
        setStats(statsData);
        setRecentItems(itemsData.slice(0, 5));
      } catch (err) {
        setError(err.message || "Unable to load dashboard data.");
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  const statCards = [
    { label: "Total Reports", value: stats.totalReports, tone: "neutral" },
    { label: "Lost Items", value: stats.lostItems, tone: "lost" },
    { label: "Found Items", value: stats.foundItems, tone: "found" },
    { label: "Open Reports", value: stats.openReports, tone: "open" },
    { label: "Returned Items", value: stats.returnedItems, tone: "returned" },
  ];

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <h1>Campus Lost &amp; Found Portal</h1>
          <p className="page-subtitle">
            Track lost belongings, report found items, and help reunite students with their things.
          </p>
        </div>
        <div className="header-actions">
          <Link to="/browse" className="btn btn-secondary">
            Browse All
          </Link>
          <Link to="/report" className="btn btn-primary">
            Report an Item
          </Link>
        </div>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="stats-grid">
        {statCards.map((card) => (
          <div key={card.label} className={`card stat-card stat-${card.tone}`}>
            <span className="stat-label">{card.label}</span>
            <strong className="stat-value">{loading ? "—" : card.value}</strong>
          </div>
        ))}
      </div>

      <div className="card section-card">
        <div className="section-header">
          <h2>Recent Reports</h2>
          <Link to="/browse" className="text-link">
            View all reports
          </Link>
        </div>

        {loading ? (
          <p className="muted-text">Loading recent reports...</p>
        ) : recentItems.length === 0 ? (
          <div className="empty-inline">
            <p>No items have been reported yet.</p>
            <Link to="/report" className="btn btn-primary btn-sm">
              Submit First Report
            </Link>
          </div>
        ) : (
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Item</th>
                  <th>Type</th>
                  <th>Category</th>
                  <th>Location</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentItems.map((item) => (
                  <tr key={item._id}>
                    <td>
                      <Link to={`/items/${item._id}`} className="table-link">
                        {item.itemName}
                      </Link>
                    </td>
                    <td>
                      <StatusBadge value={item.reportType} variant="type" />
                    </td>
                    <td>{item.category}</td>
                    <td>{item.location}</td>
                    <td>{formatDate(item.reportDate)}</td>
                    <td>
                      <StatusBadge value={item.status} variant="status" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}

export default Dashboard;
