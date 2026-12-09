import { Truck, ShieldCheck, Zap, ArrowRight } from 'lucide-react';
import './HeroSection.css';

export default function HeroSection({ onOpenEnquiry }) {
  return (
    <section className="hero-section" aria-label="International Courier Box and Cargo Service">
      {/* Animated background layers (desktop & mobile) */}
      <div className="hero-bg hero-bg-desktop" aria-hidden="true" />
      <div className="hero-bg hero-bg-mobile" aria-hidden="true" />
      <div className="hero-overlay" aria-hidden="true" />

      <div className="container hero-content-wrap">
        <div className="hero-text-box">
          <span className="hero-badge">International</span>

          <h1 className="hero-title">
            Courier Box &amp;
            <br />
            Cargo Service
          </h1>

          <p className="hero-subtitle">
            Lowest Cost &amp; Speed Service
            <br />
            to Foreign Countries
          </p>

          <div className="hero-features">
            <div className="hero-feature-pill">
              <Truck size={18} />
              <span>Easy Pickup</span>
            </div>
            <div className="hero-feature-pill">
              <ShieldCheck size={18} />
              <span>Safe Delivery</span>
            </div>
            <div className="hero-feature-pill">
              <Zap size={18} />
              <span>Fast &amp; Reliable</span>
            </div>
          </div>

          <div className="hero-cta-row">
            <button type="button" className="btn-red hero-quote-btn" onClick={onOpenEnquiry}>
              <span>Get Free Pickup &amp; Quote</span>
              <ArrowRight size={17} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
