import { Link } from 'react-router-dom';
import CarrierLogo from './CarrierLogo';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './CarrierServicesSection.css';

const CARRIER_SERVICES = [
  { id: 'dhl', title: 'DHL Service', desc: 'Express Worldwide' },
  { id: 'fedex', title: 'FedEx Service', desc: 'Priority Air Transit' },
  { id: 'ups', title: 'UPS Service', desc: 'Door-to-Door Global' },
  { id: 'dpd', title: 'DPD Service', desc: 'UK & Europe Specialist' },
  { id: 'aramex', title: 'Aramex Service', desc: 'Middle East & Global' },
  { id: 'cargo', title: 'Air Cargo Service', desc: 'Heavy & Bulk Boxes' },
];

export default function CarrierServicesSection() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section
      ref={ref}
      className={`carrier-services-section reveal ${isVisible ? 'is-visible' : ''}`}
      aria-labelledby="carrier-services-heading"
    >
      <div className="container">
        <div className="carrier-services-header">
          <div className="category-eyebrow-row">
            <span className="category-line" aria-hidden="true" />
            <span className="category-eyebrow">Global Courier Partners</span>
            <span className="category-line" aria-hidden="true" />
          </div>
          <h2 id="carrier-services-heading">Authorized International Carrier Services</h2>
          <p>
            Ship through trusted global networks with discounted Small Express rates and free home
            pickup.
          </p>
        </div>

        <div className="carrier-services-grid">
          {CARRIER_SERVICES.map((item, idx) => (
            <Link
              key={item.id}
              to="/contact"
              className={`carrier-service-card ${isVisible ? 'card-visible' : ''}`}
              style={{ transitionDelay: `${idx * 65}ms` }}
            >
              <div className="carrier-service-logo-box">
                <CarrierLogo carrier={item.id} />
              </div>
              <h3>{item.title}</h3>
              <span>{item.desc}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
