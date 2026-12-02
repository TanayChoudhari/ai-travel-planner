import { Button, Container } from "@mui/material";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="market-footer">
      <Container maxWidth="lg" className="market-container">
        <div className="footer-main">
          <div className="footer-brand-block">
            <Link className="market-brand footer-brand" href="/" aria-label="SafarAI home">
              <span className="market-brand-mark">s</span>
              <span>
                Safar<span>AI</span>
              </span>
            </Link>
            <p>Less planning noise. More stories worth bringing home.</p>
            <Link className="footer-plan-link" href="/#trip-search">
              Make your first itinerary <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div className="footer-link-column">
            <strong>Explore</strong>
            <Link href="/#regions">Destinations</Link>
            <Link href="/#trip-ideas">Trip ideas</Link>
            <Link href="/#travel-styles">Travel styles</Link>
            <Link href="/#guides">AI travel guides</Link>
          </div>
          <div className="footer-link-column">
            <strong>Plan with SafarAI</strong>
            <Link href="/#trip-search">Build an itinerary</Link>
            <Link href="/#faq">How it works</Link>
            <Link href="/#faq">Budget estimates</Link>
            <Link href="/#faq">Frequently asked questions</Link>
          </div>
          <div className="footer-enquiry">
            <strong>Have a place in mind?</strong>
            <p>Start there. We&apos;ll help you shape the rest.</p>
            <Button href="/#trip-search" variant="outlined">
              Tell us about it <span aria-hidden="true">↗</span>
            </Button>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 SafarAI</span>
          <span>Thoughtful travel begins with curiosity.</span>
          <div>
            <Link href="/#faq">Privacy</Link>
            <Link href="/#faq">Terms</Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
