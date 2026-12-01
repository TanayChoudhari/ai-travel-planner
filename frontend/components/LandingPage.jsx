"use client";

import { useMemo, useState } from "react";
import { Button, Chip, Container, Paper, TextField } from "@mui/material";

const destinations = [
  {
    name: "Kyoto",
    country: "Japan",
    detail: "Temples, tea & quiet mornings",
    image:
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=900&q=85",
    tag: "Culture",
  },
  {
    name: "Amalfi Coast",
    country: "Italy",
    detail: "Slow days by the sea",
    image:
      "https://images.unsplash.com/photo-1533587851505-d119e13fa0d7?auto=format&fit=crop&w=900&q=85",
    tag: "Coast",
  },
  {
    name: "Marrakech",
    country: "Morocco",
    detail: "A colorful world of its own",
    image:
      "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&w=900&q=85",
    tag: "Adventure",
  },
  {
    name: "Bali",
    country: "Indonesia",
    detail: "Find your own kind of paradise",
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=900&q=85",
    tag: "Nature",
  },
];

const features = [
  {
    number: "01",
    icon: "✳",
    title: "Made for you",
    text: "An itinerary shaped around your pace, your interests, and the way you love to travel.",
  },
  {
    number: "02",
    icon: "↗",
    title: "Local, not touristy",
    text: "Discover those tucked-away places and local favorites you won't find in a generic guide.",
  },
  {
    number: "03",
    icon: "♡",
    title: "More wonder, less work",
    text: "Skip the endless tabs. Get a thoughtful plan in minutes, then spend your time dreaming.",
  },
];

function SearchMark() {
  return (
    <svg
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
    >
      <circle
        cx="10.8"
        cy="10.8"
        r="6.8"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="m16 16 4.2 4.2"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function DestinationCard({ destination }) {
  return (
    <article className="destination-card">
      <div
        className="destination-image"
        role="img"
        aria-label={`${destination.name}, ${destination.country}`}
        style={{ backgroundImage: `url("${destination.image}")` }}
      >
        <Chip label={destination.tag} size="small" className="destination-tag" />
        <span className="destination-arrow" aria-hidden="true">
          ↗
        </span>
      </div>
      <div className="destination-copy">
        <div>
          <h3>{destination.name}</h3>
          <p>{destination.country}</p>
        </div>
        <span className="destination-detail">{destination.detail}</span>
      </div>
    </article>
  );
}

export default function LandingPage() {
  const [query, setQuery] = useState("");
  const [search, setSearch] = useState("");

  const filteredDestinations = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return destinations;
    return destinations.filter((destination) =>
      `${destination.name} ${destination.country} ${destination.tag}`
        .toLowerCase()
        .includes(term),
    );
  }, [search]);

  function handleSearch(event) {
    event.preventDefault();
    setSearch(query);
    document.getElementById("destinations")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  return (
    <main>
      <section className="hero">
        <Container maxWidth="lg" className="page-container">
          <header className="site-header">
            <a className="brand" href="#" aria-label="SafarAI home">
              <span className="brand-mark">s</span>
              <span>
                Safar<span className="brand-ai">AI</span>
              </span>
            </a>
            <nav className="desktop-nav" aria-label="Main navigation">
              <a href="#destinations">Destinations</a>
              <a href="#why-safar">Why SafarAI</a>
            </nav>
            <Button className="header-cta" href="#plan" variant="outlined">
              Plan a trip <span aria-hidden="true">↗</span>
            </Button>
          </header>

          <div className="hero-content">
            <div className="hero-copy">
              <div className="eyebrow hero-eyebrow">
                <span className="eyebrow-line" />
                YOUR NEXT CHAPTER STARTS HERE
              </div>
              <h1>
                The world is
                <br />
                yours to <em>find.</em>
              </h1>
              <p className="hero-description">
                Less scrolling, more soul-stirring. Tell us what moves you —
                we&apos;ll find the places that feel like <i>you.</i>
              </p>
              <a className="text-link" href="#destinations">
                Find your somewhere <span aria-hidden="true">↓</span>
              </a>
            </div>
            <div className="hero-photo-wrap">
              <div
                className="hero-photo"
                role="img"
                aria-label="A traveler looking out across a mountain landscape"
              />
              <div className="photo-caption">
                <span className="caption-dot" />
                MADE FOR THE WAY YOU WANDER
              </div>
              <div className="photo-note">
                <span>✳</span>
                <p>
                  Your kind
                  <br />
                  of somewhere.
                </p>
              </div>
            </div>
          </div>

          <Paper
            component="form"
            elevation={0}
            className="search-panel"
            onSubmit={handleSearch}
            id="plan"
          >
            <div className="search-intro">
              <span className="search-icon">
                <SearchMark />
              </span>
              <div>
                <strong>Where to next?</strong>
                <span>Let&apos;s make it personal.</span>
              </div>
            </div>
            <div className="search-divider" />
            <TextField
              className="destination-input"
              variant="standard"
              placeholder="Try “somewhere by the sea”"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              slotProps={{
                htmlInput: {
                  "aria-label": "Search destination or travel style",
                },
                input: { disableUnderline: true },
              }}
            />
            <Button type="submit" className="search-button" variant="contained">
              Explore <span aria-hidden="true">↗</span>
            </Button>
          </Paper>
        </Container>
      </section>

      <section className="destinations-section" id="destinations">
        <Container maxWidth="lg" className="page-container">
          <div className="section-heading">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-line" />
                A LITTLE INSPIRATION
              </div>
              <h2>
                Places with a
                <br className="mobile-break" /> pull of their own.
              </h2>
            </div>
            <p className="section-aside">
              The best trips don&apos;t start with a checklist. They start with
              a feeling.
            </p>
          </div>

          {search && (
            <p className="search-result-label" aria-live="polite">
              {filteredDestinations.length
                ? `Showing places for “${search}”`
                : `No exact matches for “${search}” — try a destination or style like culture, coast, or nature.`}
            </p>
          )}

          <div className="destination-grid">
            {filteredDestinations.map((destination) => (
              <DestinationCard
                key={destination.name}
                destination={destination}
              />
            ))}
          </div>
          <div className="destination-footer">
            <span>GOOD PLACES. BETTER STORIES.</span>
            <a href="#plan">
              Find a place that feels like yours <span aria-hidden="true">↗</span>
            </a>
          </div>
        </Container>
      </section>

      <section className="features-section" id="why-safar">
        <Container maxWidth="lg" className="page-container">
          <div className="features-heading">
            <div className="eyebrow">
              <span className="eyebrow-line" />
              THE SAFARAI DIFFERENCE
            </div>
            <h2>
              Travel planning,
              <br /> with <em>a little more heart.</em>
            </h2>
            <p>
              A good trip changes your view. Planning it shouldn&apos;t change
              your mood.
            </p>
          </div>
          <div className="feature-grid">
            {features.map((feature) => (
              <article className="feature-card" key={feature.number}>
                <div className="feature-topline">
                  <span>{feature.number} / 03</span>
                  <span className="feature-icon" aria-hidden="true">
                    {feature.icon}
                  </span>
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <footer className="site-footer">
        <Container maxWidth="lg" className="page-container footer-inner">
          <a className="brand footer-brand" href="#" aria-label="SafarAI home">
            <span className="brand-mark">s</span>
            <span>
              Safar<span className="brand-ai">AI</span>
            </span>
          </a>
          <span>Go where your curiosity takes you.</span>
          <span>© 2026 SafarAI</span>
        </Container>
      </footer>
    </main>
  );
}
