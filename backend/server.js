require("dotenv").config();

const express = require("express");
const cors = require("cors");

const { generateTravelPlan } = require("./services/gemini");

const app = express();

app.use(
  cors({
    origin: "http://localhost:3000",
  }),
);

app.use(express.json());

// Welcome API
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Welcome to Voyago AI API",
  });
});

// Health Check API
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    status: "Server is running",
  });
});

app.post("/api/travel/generate", async (req, res) => {
  // const result = await generateTravelPlan(req.query);
  const result = {
    success: true,
    data: {
      summary:
        "A 5-day, 4-night group trip to Bhutan (Phuentsholing/Thimphu) for 15 travelers, focusing on a relaxed cultural experience. Note: Given the Sustainable Development Fee (SDF) of $15/1200 INR per person per night for Indian nationals, staying strictly under 50,000 INR for 15 people is extremely challenging; this budget focuses on economical choices.",
      dailyItinerary: [
        {
          day: 1,
          title: "Arrival in Phuentsholing",
          places: ["Phuentsholing Gate", "Zangto Pelri Lhakhang"],
          food: ["Ema Datshi", "Local Momos"],
          estimatedCost: 30000,
          travelMode: "Bus/Private Van",
          stayOptions: [
            "Hotel Lhaki (3 star): 3500 INR",
            "Budget Lodge: 1500 INR",
          ],
          temperature: {
            celsius: 22,
            fahrenheit: 72,
          },
        },
        {
          day: 2,
          title: "Travel to Thimphu",
          places: ["Kharbandi Gompa", "Scenic Mountain Drives"],
          food: ["Red Rice", "Butter Tea"],
          estimatedCost: 45000,
          travelMode: "Private Coaster Bus",
          stayOptions: [
            "Hotel Thimphu Tower: 4000 INR",
            "Khang Residency: 3000 INR",
          ],
          temperature: {
            celsius: 18,
            fahrenheit: 64,
          },
        },
        {
          day: 3,
          title: "Thimphu City Exploration",
          places: ["Buddha Dordenma", "National Memorial Chorten"],
          food: ["Jasha Maroo", "Suja"],
          estimatedCost: 35000,
          travelMode: "Local Taxi/Van",
          stayOptions: [
            "Hotel Thimphu Tower: 4000 INR",
            "Khang Residency: 3000 INR",
          ],
          temperature: {
            celsius: 17,
            fahrenheit: 63,
          },
        },
        {
          day: 4,
          title: "Relaxed Culture and Craft",
          places: ["Motithang Takin Preserve", "Craft Bazaar"],
          food: ["Phaksha Pa", "Cheese Momos"],
          estimatedCost: 35000,
          travelMode: "Local Taxi/Van",
          stayOptions: [
            "Hotel Thimphu Tower: 4000 INR",
            "Khang Residency: 3000 INR",
          ],
          temperature: {
            celsius: 17,
            fahrenheit: 63,
          },
        },
        {
          day: 5,
          title: "Departure via Phuentsholing",
          places: ["Souvenir Shopping", "Return Journey"],
          food: ["Packed lunch box"],
          estimatedCost: 25000,
          travelMode: "Private Coaster Bus",
          stayOptions: ["N/A"],
          temperature: {
            celsius: 21,
            fahrenheit: 70,
          },
        },
      ],
      travelSuggestions: [
        "Best time to visit is March-May (Spring) or Sept-Nov (Autumn).",
        "Indian nationals require a passport or Voter ID and a permit issued at the border or online.",
        "Sustainable Development Fee (SDF) of 1200 INR per person per night is mandatory.",
        "Dress modestly; cover shoulders and knees when visiting Dzongs and temples.",
        "Travel from India: Fly to Bagdogra (IXB) and take a 4-hour road transfer to Phuentsholing.",
        "Avoid photography inside temples.",
        "Local transport: Use pre-booked private vans for a group of 15; avoid public buses for comfort.",
      ],
      budgetBreakdown: {
        transport: 120000,
        stay: 100000,
        food: 90000,
        activities: 40000,
        misc: 200000,
      },
    },
  };

  res.json({
    success: true,
    data: result,
  });

  try {
    console.log("Received travel plan request:", req.query);
    const result = await generateTravelPlan(req.query);

    res.json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error,
    });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Voyago AI Backend running on port ${PORT}`);
});
