const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

async function generateTravelPlan() {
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

  const prompt = `
    You are an expert AI travel planner.

    Create a detailed travel itinerary.

    Starting Location: India
    Destination: ${travelDetails.destination}
    Duration: ${travelDetails.duration} days. Also how many nights.
    Number of Travelers: ${travelDetails.travellers}
    Budget: ${travelDetails.budget} INR
    Travel Style: ${travelDetails.travelStyle}
    Travel Mode: ${travelDetails.travelMode}
    Also show list of hotels or stay options for each day, including their estimated costs and ratings. Provide a mix of budget-friendly and mid-range options. Include any local experiences or activities that align with the travel style and preferences.
    Show total budget spending at the end.
    Show Temperature both in Celsius and Fahrenheit. 
    Based in the destination, suggest the best time to visit and the expected weather conditions during that time.
    Also provide a list of travel suggestions and tips for the destination, including cultural norms, local customs, and any important information travelers should know before visiting. Also show how to get there from India, including the best mode of transportation and any necessary travel documents or visas required for entry. If there is any way of going to the destination from India by road, please provide the route and estimated travel time. If there are any local transportation options available at the destination, please provide information on how to use them and any associated costs. Also provide a budget breakdown for the trip, including estimated costs for transportation, accommodation, food, activities, and any other expenses that may be incurred during the trip.

    Output the result in JSON format with the following structure:

    Provide the output in the following JSON format:

    Return ONLY valid JSON in this shape:
    {
      "summary": "string",
      "dailyItinerary": [
        {
          "day": 1,
          "title": "string",
          "places": ["string"],
          "food": ["string"],
          "estimatedCost": 0,
          "travelMode": "string",
          "stayOptions": ["string"],
          "temperature": {
            "celsius": 0,
            "fahrenheit": 0,
          },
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

  // const response = await ai.models.generateContent({
  //   model: "gemini-3.1-flash-lite",
  //   contents: prompt,
  //   config: {
  //     responseMimeType: "application/json",
  //   },
  // });

  // try {
  //   return JSON.parse(response.text);
  // } catch (err) {
  //   throw new Error("AI returned invalid JSON");
  // }
}

module.exports = { generateTravelPlan };
