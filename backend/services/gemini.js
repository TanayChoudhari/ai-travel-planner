const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const travelDetails = {
  from: "India",
  destination: "Bhutan",
  duration: "5",
  travellers: "15",
  budget: "Under 50000",
  travelStyle: "Flight",
  travelMode: "Relaxed",
  preferences: "No rush, nature, and culture-focused",
};

async function generateTravelPlan(travelDetails) {
  const prompt = `
    You are an expert AI travel planner.

    Create a detailed travel itinerary.

    Starting Location: India
    Destination: ${travelDetails.destination}
    Duration: ${travelDetails.duration} days
    Number of Travelers: ${travelDetails.travellers}
    Budget: ${travelDetails.budget} INR
    Travel Style: ${travelDetails.travelStyle}
    Travel Mode: ${travelDetails.travelMode}

    Return ONLY valid JSON in this shape:
    {
      "summary": "string",
      "dailyItinerary": [
        {
          "day": 1,
          "title": "string",
          "places": ["string"],
          "food": ["string"],
          "estimatedCost": 0
        }
      ],
      "travelSuggestions": ["string"],
      "budgetBreakdown": {
        "transport": 0,
        "stay": 0,
        "food": 0,
        "activities": 0,
        "misc": 0
      }
    }
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3.1-flash-lite",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
    },
  });

  try {
    return JSON.parse(response.text);
  } catch (err) {
    throw new Error("AI returned invalid JSON");
  }
}

module.exports = { generateTravelPlan };
