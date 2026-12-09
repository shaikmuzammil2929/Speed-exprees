import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './AboutSection.css';

export default function AboutSection() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section
      ref={ref}
      className={`about-section reveal ${isVisible ? 'is-visible' : ''}`}
      aria-labelledby="about-heading"
    >
      <div className="container about-grid">
        <div className={`about-image-wrap reveal-left ${isVisible ? 'is-visible' : ''}`}>
          <img
            src="/assets/about/storefront.jpg"
            alt="Small Express International Courier and Cargo Office"
            loading="lazy"
          />
        </div>

        <div className={`about-content reveal-right ${isVisible ? 'is-visible' : ''}`}>
          <span className="about-eyebrow">About Us</span>
          <h2 id="about-heading" className="about-heading">
            Your Trusted International Courier &amp; Cargo Partner
          </h2>
          <p className="about-desc">
            Small Express provides reliable, low-cost and fast international courier and cargo
            services. We deliver a wide range of household and personal items to multiple countries
            with safe handling, proper packing and on-time delivery.
          </p>
          <Link to="/about" className="btn-red about-learn-btn">
            <span>Learn More</span>
            <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}
