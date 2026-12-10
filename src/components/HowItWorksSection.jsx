import { useState } from 'react';
import {
  CalendarCheck,
  Package,
  MapPin,
  Search,
  CheckCircle2,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { SITE_CONFIG, getWhatsAppUrl } from '../data/siteConfig';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './HowItWorksSection.css';

const STEPS = [
  {
    num: '1',
    icon: CalendarCheck,
    title: 'Book Your Shipment',
    desc: 'Contact us via phone, WhatsApp, or our online form. Provide pickup address, destination, and parcel details to get an instant quote.',
  },
  {
    num: '2',
    icon: Package,
    title: 'Pickup & Packaging',
    desc: 'Our team arrives at your doorstep for free pickup. We professionally package your item for maximum protection during transit.',
  },
  {
    num: '3',
    icon: MapPin,
    title: 'Track & Receive',
    desc: 'Get a tracking ID as soon as your parcel is booked. Monitor your shipment until it reaches its destination safely.',
  },
];

export default function HowItWorksSection() {
  const [ref, isVisible] = useScrollReveal();
  const [trackingId, setTrackingId] = useState('');
  const [trackedCode, setTrackedCode] = useState('');
  const [trackError, setTrackError] = useState('');

  function handleTrackSubmit(e) {
    e.preventDefault();
    const cleaned = trackingId.trim();
    if (!cleaned) {
      setTrackError('Please enter your Tracking ID (e.g. SE123456789).');
      setTrackedCode('');
      return;
    }
    setTrackError('');
    setTrackedCode(cleaned);
  }

  return (
    <section
      ref={ref}
      id="how-it-works"
      className={`hiw-section reveal ${isVisible ? 'is-visible' : ''}`}
      aria-labelledby="hiw-heading"
    >
      {/* Part 1: How It Works */}
      <div className="hiw-process-wrap">
        <div className="container">
          <div className="hiw-header">
            <span className="hiw-pill">Simple Process</span>
            <div className="hiw-accent-bar" aria-hidden="true" />
            <h2 id="hiw-heading">
              How It <span>Works</span>
            </h2>
            <p>
              Shipping with Small Express is quick and effortless — just three simple steps to get
              your parcel on its way.
            </p>
          </div>

          <div className="hiw-steps-grid">
            {STEPS.map((step, idx) => {
              const Icon = step.icon;
              return (
                <article
                  key={step.num}
                  className={`hiw-step-card ${isVisible ? 'card-visible' : ''}`}
                  style={{ transitionDelay: `${idx * 120}ms` }}
                >
                  <div className="hiw-step-num">{step.num}</div>
                  <div className="hiw-step-icon">
                    <Icon size={26} strokeWidth={2.2} />
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      {/* Part 2: Track Your Shipment */}
      <div className="hiw-track-wrap">
        <div className="container">
          <div className="hiw-track-inner">
            <h2>Track Your Shipment</h2>
            <p className="hiw-track-sub">
              Enter your tracking ID below to get the latest status of your parcel delivery.
            </p>

            <form className="hiw-track-box" onSubmit={handleTrackSubmit}>
              <input
                type="text"
                className="hiw-track-input"
                placeholder="Enter your Tracking ID (e.g. SE123456789)"
                aria-label="Tracking ID"
                value={trackingId}
                onChange={(e) => setTrackingId(e.target.value)}
              />
              <button type="submit" className="hiw-track-btn">
                <Search size={18} />
                <span>Track Now</span>
              </button>

              {trackError && <div className="hiw-track-error">{trackError}</div>}

              {trackedCode && (
                <div className="hiw-track-result">
                  <p>
                    Tracking ID <strong>{trackedCode}</strong> ready for status lookup with our
                    dispatch desk:
                  </p>
                  <div className="hiw-track-result-actions">
                    <a
                      href={getWhatsAppUrl(
                        `Hello Small Express, please share the live tracking status for Tracking ID: ${trackedCode}`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-whatsapp hiw-result-btn"
                    >
                      <MessageCircle size={16} /> Check Status on WhatsApp
                    </a>
                    <a href={`tel:${SITE_CONFIG.phones[0].tel}`} className="btn-red hiw-result-btn">
                      <Phone size={15} /> Call {SITE_CONFIG.phones[0].display}
                    </a>
                  </div>
                </div>
              )}

              <div className="hiw-track-badges">
                <span>
                  <CheckCircle2 size={15} /> Real-time updates
                </span>
                <span>
                  <CheckCircle2 size={15} /> Instant results
                </span>
                <span>
                  <CheckCircle2 size={15} /> 24/7 available
                </span>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
