"use client";

import { useState } from "react";
import { Button, Container, MenuItem, Paper, TextField } from "@mui/material";

const initialTripDetails = {
  destination: "",
  duration: "",
  travellers: "1",
  budget: "",
  travelStyle: "",
  travelMode: "",
  preferences: "",
};

const popularDestinations = ["Japan", "Italy", "Bali", "Culture"];

export default function TripPlanningForm({ onSearch }) {
  const [tripDetails, setTripDetails] = useState(initialTripDetails);
  const [submittedTrip, setSubmittedTrip] = useState(null);
  const [error, setError] = useState("");

  function handleTripDetailChange(event) {
    const { name, value } = event.target;
    setTripDetails((currentDetails) => ({
      ...currentDetails,
      [name]: value,
    }));
    setSubmittedTrip(null);
    setError("");
  }

  function handleGenerateTrip(event) {
    event.preventDefault();
    const destination = tripDetails.destination.trim();

    if (!destination) {
      setError("Enter a destination or travel idea to continue.");
      return;
    }

    const trip = { ...tripDetails, destination };
    setTripDetails(trip);
    setSubmittedTrip(trip);
    onSearch(destination);
    document.getElementById("trip-ideas")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  function handlePopularDestination(destination) {
    setTripDetails((currentDetails) => ({
      ...currentDetails,
      destination,
    }));
    setSubmittedTrip(null);
    setError("");
    onSearch(destination);
    document.getElementById("trip-ideas")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  return (
    <Container maxWidth="lg" className="market-container search-container">
      <Paper
        component="form"
        className="trip-planner-form"
        elevation={0}
        id="trip-search"
        onSubmit={handleGenerateTrip}
      >
        <div className="trip-form-heading">
          <div>
            <p className="section-eyebrow">YOUR TRIP, YOUR WAY</p>
            <h2>Tell us what you have in mind.</h2>
          </div>
          <p>
            A few details are all we need to start shaping your next adventure.
          </p>
        </div>

        <div className="trip-form-grid">
          <TextField
            name="destination"
            label="Where do you want to go?"
            placeholder="A place or just a feeling"
            value={tripDetails.destination}
            onChange={handleTripDetailChange}
            required
            fullWidth
          />
          <TextField
            name="duration"
            label="Duration (days)"
            type="number"
            placeholder="7"
            value={tripDetails.duration}
            onChange={handleTripDetailChange}
            slotProps={{ htmlInput: { min: 1, max: 90, step: 1 } }}
            required
            fullWidth
          />
          <TextField
            name="travellers"
            label="No. of travellers"
            type="number"
            value={tripDetails.travellers}
            onChange={handleTripDetailChange}
            slotProps={{ htmlInput: { min: 1, max: 30, step: 1 } }}
            required
            fullWidth
          />
          <TextField
            name="budget"
            label="Budget"
            value={tripDetails.budget}
            onChange={handleTripDetailChange}
            select
            required
            fullWidth
          >
            <MenuItem value="Under ₹50,000">Under ₹50,000</MenuItem>
            <MenuItem value="₹50,000–₹1,00,000">₹50,000–₹1,00,000</MenuItem>
            <MenuItem value="₹1,00,000–₹2,00,000">₹1,00,000–₹2,00,000</MenuItem>
            <MenuItem value="₹2,00,000+">₹2,00,000+</MenuItem>
            <MenuItem value="Flexible">Flexible</MenuItem>
          </TextField>
          <TextField
            name="travelStyle"
            label="Travel style"
            value={tripDetails.travelStyle}
            onChange={handleTripDetailChange}
            select
            required
            fullWidth
          >
            <MenuItem value="Slow & relaxed">Slow & relaxed</MenuItem>
            <MenuItem value="Culture & food">Culture & food</MenuItem>
            <MenuItem value="Adventure">Adventure</MenuItem>
            <MenuItem value="Nature & outdoors">Nature & outdoors</MenuItem>
            <MenuItem value="Luxury">Luxury</MenuItem>
            <MenuItem value="Family-friendly">Family-friendly</MenuItem>
          </TextField>
          <TextField
            name="travelMode"
            label="Travel mode"
            value={tripDetails.travelMode}
            onChange={handleTripDetailChange}
            select
            required
            fullWidth
          >
            <MenuItem value="Flight">Flight</MenuItem>
            <MenuItem value="Train">Train</MenuItem>
            <MenuItem value="Road trip">Road trip</MenuItem>
            <MenuItem value="Cruise">Cruise</MenuItem>
            <MenuItem value="Open to suggestions">Open to suggestions</MenuItem>
          </TextField>
          <TextField
            className="trip-preferences-field"
            name="preferences"
            label="Additional preferences"
            placeholder="Tell us about must-sees, food preferences, accessibility needs, or anything else we should know."
            value={tripDetails.preferences}
            onChange={handleTripDetailChange}
            multiline
            minRows={3}
            fullWidth
          />
        </div>

        <div className="trip-form-footer">
          <p>Personalized itinerary, budget and recommendations</p>
          <Button
            type="submit"
            className="market-search-button"
            variant="contained"
          >
            Generate My AI Trip <span aria-hidden="true">↗</span>
          </Button>
        </div>

        {error && (
          <p className="trip-form-error" role="alert">
            {error}
          </p>
        )}
        {submittedTrip && (
          <div className="trip-confirmation" role="status">
            <strong>Your trip brief is ready</strong>
            <span>
              {submittedTrip.duration} days in {submittedTrip.destination} for{" "}
              {submittedTrip.travellers} traveller
              {submittedTrip.travellers === "1" ? "" : "s"} ·{" "}
              {submittedTrip.budget} · {submittedTrip.travelStyle} ·{" "}
              {submittedTrip.travelMode}
            </span>
            <small>
              Connect SafarAI&apos;s itinerary service to turn these details
              into your personalized plan.
            </small>
          </div>
        )}
      </Paper>

      <div className="search-helper">
        <span>Popular right now:</span>
        {popularDestinations.map((destination) => (
          <button
            type="button"
            key={destination}
            onClick={() => handlePopularDestination(destination)}
          >
            {destination}
          </button>
        ))}
      </div>
    </Container>
  );
}
