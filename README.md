# SafarAI - AI Travel Planner

SafarAI is an AI-inspired travel planning experience that helps travelers turn a destination idea, budget, travel style, and personal preferences into a thoughtful trip plan.

The project is built around a simple goal: make trip planning feel personal and inspiring instead of repetitive and time-consuming.

## Project Overview

Travelers share details such as:

- Destination or travel idea
- Trip duration
- Number of travelers
- Budget
- Preferred travel style
- Travel mode
- Additional interests or accessibility needs

SafarAI presents sample itineraries, destination regions, travel styles, AI guide personalities, and frequently asked questions. The interface creates a trip brief and then helps the traveler explore ideas that match their preferences.

> The current application is a frontend-focused product prototype. The trip form currently builds a trip brief in the browser; a live AI itinerary-generation service and booking integrations have not yet been connected.

## How SafarAI Is Different

Unlike a traditional tours and travel website that primarily shows fixed packages, SafarAI starts from the traveler:

- **Personalized by preference:** Planning is shaped by pace, budget, interests, group size, and travel mode.
- **Planning-first experience:** It creates a starting point for a custom itinerary rather than presenting only ready-made tours.
- **Flexible trip ideas:** Example itineraries are designed to be adjusted instead of used as rigid packages.
- **Discovery by feeling:** Travelers can begin with a style such as slow travel, culture, nature, food, or luxury.
- **No planning spiral:** The experience organizes destination, style, budget, and duration into a single clear planning flow.
- **Transparent estimates:** Example prices are presented as budgets for inspiration, not live offers or final quotes.

## Current Features

- Responsive travel-planning landing page
- Destination and trip-brief form
- Popular destination shortcuts
- Searchable sample itinerary cards
- Region and destination discovery
- Travel-style recommendations
- AI travel guide profiles
- FAQ accordion
- Express.js backend health and welcome endpoints

## Tech Stack

### Frontend

- Next.js 16
- React 19
- JavaScript and TypeScript
- Material UI (MUI)
- Tailwind CSS 4
- Axios
- Google Fonts through Next.js

### Backend

- Node.js
- Express.js 5
- CORS
- dotenv
- Mongoose
- Nodemon

### Current Architecture

- `frontend/` contains the Next.js user interface and reusable React components.
- `backend/` contains the Node.js API, welcome route, and server health endpoint.
- Unsplash image URLs are used for destination and itinerary inspiration.

## Project Structure

```text
ai-travel-planner/
├── frontend/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.jsx
│   │   └── globals.css
│   └── components/
│       ├── LandingPage.jsx
│       ├── TripPlanningForm.jsx
│       ├── Navbar.jsx
│       └── Footer.jsx
├── backend/
│   ├── server.js
│   └── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm

### 1. Start the frontend

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:3000`.

### 2. Start the backend

In a separate terminal:

```bash
cd backend
npm install
npm run dev
```

The API runs at `http://localhost:5000` by default.

## Backend Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/` | Welcome message |
| GET | `/api/health` | Server health status |

## Environment Variables

The backend supports a port override through the environment:

```env
PORT=5000
```

Place this value in `backend/.env` when needed.
