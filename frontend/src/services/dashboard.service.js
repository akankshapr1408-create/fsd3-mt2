const API_BASE_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000/api"
).replace(/\/+$/, "");

export const getDashboardStats = async () => {
  const response = await fetch(`${API_BASE_URL}/dashboard`);
  const contentType = response.headers.get("content-type") || "";
  const data = contentType.includes("application/json")
    ? await response.json()
    : null;

  if (!response.ok) {
    throw new Error(data?.message || "Failed to load dashboard summary.");
  }

  return data;
};
