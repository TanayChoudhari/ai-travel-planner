"use client";

import { useMemo, useState } from "react";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Button,
  Chip,
  Container,
} from "@mui/material";
import TripPlanningForm from "./TripPlanningForm";

const itineraries = [
  {
    title: "Kyoto, at your own pace",
    location: "Kyoto, Japan",
    category: "Culture & slow travel",
    duration: "7 days / 6 nights",
    budget: "₹1,24,000",
    image:
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1000&q=85",
    label: "A thoughtful first draft",
  },
  {
    title: "The long way around Amalfi",
    location: "Amalfi Coast, Italy",
    category: "Coast & cuisine",
    duration: "6 days / 5 nights",
    budget: "₹98,000",
    image:
      "https://images.unsplash.com/photo-1533587851505-d119e13fa0d7?auto=format&fit=crop&w=1000&q=85",
    label: "Room to wander",
  },
  {
    title: "Bali beyond the beaches",
    location: "Bali, Indonesia",
    category: "Nature & wellbeing",
    duration: "8 days / 7 nights",
    budget: "₹76,500",
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1000&q=85",
    label: "A little more nature",
  },
];

const regions = [
  {
    name: "Asia",
    places: "Japan · India · Indonesia",
    image:
      "https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Europe",
    places: "Italy · Portugal · Iceland",
    image:
      "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Africa",
    places: "Morocco · Kenya · Namibia",
    image:
      "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "The Americas",
    places: "Peru · Mexico · Canada",
    image:
      "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Oceania",
    places: "Australia · New Zealand",
    image:
      "https://images.unsplash.com/photo-1507699622108-4be3abd695ad?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Polar journeys",
    places: "Antarctica · The Arctic",
    image:
      "https://images.unsplash.com/photo-1517783999520-f068d7431a60?auto=format&fit=crop&w=800&q=80",
  },
];

const travelStyles = [
  {
    type: "SLOW TRAVEL · ITALY",
    quote: "Leave room for the café you found by accident.",
    note: "Unhurried days, long lunches, and no checklist to chase.",
    icon: "☼",
  },
  {
    type: "NATURE BREAK · BALI",
    quote: "A full day outdoors, followed by absolutely nothing.",
    note: "A little fresh air can make a whole trip feel different.",
    icon: "⌁",
  },
  {
    type: "CULTURE FIRST · KYOTO",
    quote: "One neighborhood at a time. No rush to see it all.",
    note: "Find the stories and small moments behind a place.",
    icon: "✳",
  },
];

const guides = [
  {
    initials: "MI",
    name: "Mira",
    role: "Culture & local stories",
    description: "For curious minds and days that take the scenic route.",
    color: "lilac",
  },
  {
    initials: "AR",
    name: "Arin",
    role: "Food & city breaks",
    description: "Finds the neighborhood table worth lingering over.",
    color: "peach",
  },
  {
    initials: "NO",
    name: "Noor",
    role: "Nature & slow travel",
    description: "Builds in breathing room, green trails, and quiet stays.",
    color: "sage",
  },
];

const faqs = [
  {
    question: "How does SafarAI create my itinerary?",
    answer:
      "Tell us where you want to go, what you enjoy, and how you like to travel. SafarAI uses those preferences to suggest a flexible day-by-day starting point you can make your own.",
  },
  {
    question: "Can I change the plan after it is created?",
    answer:
      "Absolutely. Treat your itinerary as a starting point. Swap activities, change the pace, or adjust the destinations until it feels right for you.",
  },
  {
    question: "Are the trip budgets final prices?",
    answer:
      "No. Budgets shown on example itineraries are estimates for inspiration, not live quotes. Actual costs vary by dates, availability, travel style, and bookings.",
  },
  {
    question: "Can I plan a trip for a group?",
    answer:
      "Yes. You can include your group size and shared interests when you start planning, then tune the itinerary to balance everyone's must-dos and downtime.",
  },
];

function TourCard({ itinerary }) {
  return (
    <article className="tour-card">
      <div
        className="tour-image"
        role="img"
        aria-label={`Travel inspiration: ${itinerary.location}`}
        style={{ backgroundImage: `url("${itinerary.image}")` }}
      >
        <Chip label={itinerary.category} className="tour-category" size="small" />
        <span className="tour-image-label">{itinerary.label}</span>
      </div>
      <div className="tour-copy">
        <p className="tour-location">{itinerary.location}</p>
        <h3>{itinerary.title}</h3>
        <div className="tour-metadata">
          <span>
            <b aria-hidden="true">◷</b> {itinerary.duration}
          </span>
          <span>
            <b aria-hidden="true">✦</b> Made around you
          </span>
        </div>
        <div className="tour-price-row">
          <div>
            <span className="price-caption">Example budget from</span>
            <strong>{itinerary.budget}</strong>
          </div>
          <a href="#trip-search" aria-label={`Plan a trip to ${itinerary.location}`}>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </article>
  );
}

function RegionCard({ region }) {
  return (
    <a className="region-card" href="#trip-search">
      <div
        className="region-image"
        role="img"
        aria-label={`Explore ${region.name}`}
        style={{ backgroundImage: `url("${region.image}")` }}
      />
      <span className="region-shade" />
      <span className="region-copy">
        <strong>{region.name}</strong>
        <small>{region.places}</small>
      </span>
      <span className="region-arrow" aria-hidden="true">
        ↗
      </span>
    </a>
  );
}

export default function LandingPage() {
  const [search, setSearch] = useState("");

  const filteredItineraries = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return itineraries;
    return itineraries.filter((itinerary) =>
      `${itinerary.title} ${itinerary.location} ${itinerary.category}`
        .toLowerCase()
        .includes(term),
    );
  }, [search]);

  return (
    <main>
      <section className="market-hero">
        <div className="market-hero-image" aria-hidden="true" />
        <Container maxWidth="lg" className="market-container market-hero-content">
          <div className="hero-kicker">
            <span />
            YOUR NEXT ADVENTURE, MADE PERSONAL
          </div>
          <h1>
            Big world.
            <br />
            <em>Very you.</em>
          </h1>
          <p>
            Tell us what you love. We&apos;ll turn it into a trip that feels
            like it could only be yours.
          </p>
          <div className="hero-proof">
            <span><b>✦</b> Thoughtful routes</span>
            <span><b>✦</b> Your pace, always</span>
            <span><b>✦</b> No planning spiral</span>
          </div>
        </Container>
        
        <TripPlanningForm onSearch={setSearch} />

      </section>

      <section className="trust-strip" aria-label="SafarAI travel planning benefits">
        <Container maxWidth="lg" className="market-container trust-inner">
          <div className="trust-intro">
            <span className="trust-star">✳</span>
            <strong>A better kind of trip starts here</strong>
          </div>
          <div className="trust-point">
            <strong>03</strong>
            <span>Sample itineraries to explore</span>
          </div>
          <div className="trust-point">
            <strong>06</strong>
            <span>Regions to wander</span>
          </div>
          <div className="trust-point">
            <strong>03</strong>
            <span>AI planning styles to try</span>
          </div>
        </Container>
      </section>

      <section className="market-section ideas-section" id="trip-ideas">
        <Container maxWidth="lg" className="market-container">
          <div className="market-section-heading">
            <div>
              <p className="section-eyebrow">A FEW PLACES TO BEGIN</p>
              <h2>Trips worth looking forward to.</h2>
              <p className="section-description">
                Browse a few sample itineraries. Every detail can change to fit you.
              </p>
            </div>
            <a className="section-action" href="#trip-search">
              Build a trip from scratch <span aria-hidden="true">↗</span>
            </a>
          </div>

          {search && (
            <p className="market-search-status" aria-live="polite">
              {filteredItineraries.length
                ? `Showing ideas for “${search}”`
                : `No sample trips match “${search}”. Try Japan, Italy, Bali, culture, or coast.`}
            </p>
          )}

          <div className="tour-grid">
            {filteredItineraries.map((itinerary) => (
              <TourCard key={itinerary.title} itinerary={itinerary} />
            ))}
          </div>
          <p className="estimate-note">
            Example budgets are for inspiration only and are not live quotes.
          </p>
        </Container>
      </section>

      <section className="region-section" id="regions">
        <Container maxWidth="lg" className="market-container">
          <div className="market-section-heading region-heading">
            <div>
              <p className="section-eyebrow">A WORLD OF POSSIBILITIES</p>
              <h2>Where will curiosity take you?</h2>
            </div>
            <p className="region-heading-copy">
              Big-name places, small-town surprises, and all the in-between.
            </p>
          </div>
          <div className="region-grid">
            {regions.map((region) => (
              <RegionCard key={region.name} region={region} />
            ))}
          </div>
        </Container>
      </section>

      <section className="style-section" id="travel-styles">
        <Container maxWidth="lg" className="market-container">
          <div className="market-section-heading">
            <div>
              <p className="section-eyebrow">TRAVEL YOUR WAY</p>
              <h2>Start with the feeling.</h2>
              <p className="section-description">
                The best itineraries leave space for the moments you didn&apos;t plan.
              </p>
            </div>
            <span className="style-heading-mark" aria-hidden="true">✳</span>
          </div>
          <div className="style-grid">
            {travelStyles.map((style) => (
              <article className="style-card" key={style.type}>
                <div className="style-card-top">
                  <span className="style-icon" aria-hidden="true">{style.icon}</span>
                  <span className="style-type">{style.type}</span>
                </div>
                <blockquote>“{style.quote}”</blockquote>
                <p>{style.note}</p>
                <a href="#trip-search" aria-label={`Plan a ${style.type.toLowerCase()} trip`}>
                  Find your version <span aria-hidden="true">↗</span>
                </a>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="guides-section" id="guides">
        <Container maxWidth="lg" className="market-container guides-layout">
          <div className="guides-intro">
            <p className="section-eyebrow">A LITTLE HELP, A LOT OF HEART</p>
            <h2>Meet your AI travel guides.</h2>
            <p>
              Pick a planning style to get ideas that match what you&apos;re
              excited about. Your trip stays yours.
            </p>
            <Button className="guide-button" href="#trip-search" variant="contained">
              Find your travel style <span aria-hidden="true">↗</span>
            </Button>
          </div>
          <div className="guide-grid">
            {guides.map((guide) => (
              <article className="guide-card" key={guide.name}>
                <div className={`guide-avatar ${guide.color}`} aria-hidden="true">
                  {guide.initials}
                </div>
                <span className="guide-label">SAFARAI GUIDE</span>
                <h3>{guide.name}</h3>
                <strong>{guide.role}</strong>
                <p>{guide.description}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="faq-section" id="faq">
        <Container maxWidth="lg" className="market-container faq-layout">
          <div className="faq-intro">
            <p className="section-eyebrow">GOOD TO KNOW</p>
            <h2>Questions before takeoff?</h2>
            <p>Here are a few helpful things to know before you start planning.</p>
            <a href="#trip-search">Still curious? Start planning <span aria-hidden="true">↗</span></a>
          </div>
          <div className="faq-list">
            {faqs.map((faq, index) => (
              <Accordion key={faq.question} disableGutters elevation={0}>
                <AccordionSummary
                  expandIcon={<span className="faq-expand" aria-hidden="true">+</span>}
                  aria-controls={`faq-answer-${index}`}
                  id={`faq-question-${index}`}
                >
                  {faq.question}
                </AccordionSummary>
                <AccordionDetails id={`faq-answer-${index}`}>
                  {faq.answer}
                </AccordionDetails>
              </Accordion>
            ))}
          </div>
        </Container>
      </section>

      <section className="enquiry-section">
        <Container maxWidth="lg" className="market-container enquiry-inner">
          <div>
            <p className="section-eyebrow">YOUR NEXT CHAPTER IS OUT THERE</p>
            <h2>Let&apos;s make a little room for wonder.</h2>
            <p>Start with a destination. Leave with a trip that feels like yours.</p>
          </div>
          <Button href="#trip-search" className="enquiry-button" variant="contained">
            Start planning <span aria-hidden="true">↗</span>
          </Button>
        </Container>
      </section>

    </main>
  );
}
