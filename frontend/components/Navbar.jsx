import { Button, Container } from "@mui/material";
import Link from "next/link";

export default function Navbar() {
  return (
    <>
      <div className="utility-bar">
        <Container maxWidth="lg" className="market-container utility-inner">
          <span>
            <span className="utility-sparkle" aria-hidden="true">
              ✦
            </span>
            Your AI travel partner, from first thought to takeoff
          </span>
          <div className="utility-links">
            <Link href="/#faq">Planning help</Link>
            <span className="utility-separator" />
            <Link href="/#trip-search">My trip ideas</Link>
            <span className="utility-currency">INR&nbsp; ₹</span>
          </div>
        </Container>
      </div>

      <header className="market-header">
        <Container maxWidth="lg" className="market-container">
          <div className="main-nav">
            <Link className="market-brand" href="/" aria-label="SafarAI home">
              <span className="market-brand-mark">s</span>
              <span>
                Safar<span>AI</span>
              </span>
            </Link>
            <nav className="category-nav" aria-label="Travel categories">
              <Link href="/#trip-ideas">World trips</Link>
              <Link href="/#regions">India & beyond</Link>
              <Link href="/#travel-styles">Short breaks</Link>
              <Link href="/#trip-ideas">Family trips</Link>
              <Link href="/#trip-ideas">Honeymoons</Link>
              <Link href="/#guides">Solo travel</Link>
            </nav>
            <Button
              className="nav-plan-button"
              href="/#trip-search"
              variant="contained"
            >
              Plan my trip <span aria-hidden="true">↗</span>
            </Button>
          </div>
        </Container>
      </header>
    </>
  );
}
