function StatusBadge({ value, variant = "status" }) {
  const normalized = (value || "").toLowerCase();
  const className =
    variant === "type"
      ? `badge badge-type-${normalized}`
      : `badge badge-status-${normalized}`;

  return <span className={className}>{value}</span>;
}

export default StatusBadge;
