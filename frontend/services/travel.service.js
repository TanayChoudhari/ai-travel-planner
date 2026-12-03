const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default async function generateTravelPlan(tripDetails) {
  const response = await fetch(`${API_URL}/api/travel/generate`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(tripDetails),
  });

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(
      result.message || `Travel request failed (${response.status})`,
    );
  }

  return result;
}
