export default async function Health() {
  const API_URL = process.env.API_URL || "http://localhost:5000";

  const response = await fetch(`${API_URL}/api/health`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Health check failed with status ${response.status}`);
  }

  return response.json();
}
