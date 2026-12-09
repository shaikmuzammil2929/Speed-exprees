import { MessageCircle, Phone } from 'lucide-react';
import { SITE_CONFIG, getWhatsAppUrl } from '../data/siteConfig';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './CtaBanner.css';

export default function CtaBanner() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section
      ref={ref}
      className={`cta-banner-section reveal ${isVisible ? 'is-visible' : ''}`}
      aria-label="Send a parcel enquiry"
    >
      <div className="container cta-banner-inner">
        <div className="cta-left">
          <img
            src="/assets/cta/parcel-box.png"
            alt="Small Express Courier Parcel Box"
            className="cta-box-img"
            loading="lazy"
          />
          <div className="cta-text">
            <h2>Ready to Send a Parcel?</h2>
            <p>Contact us today for quick pickup and safe international delivery.</p>
          </div>
        </div>

        <div className="cta-actions">
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp cta-whatsapp-btn"
          >
            <MessageCircle size={19} />
            <span>Chat on WhatsApp</span>
          </a>
          <span className="cta-divider" aria-hidden="true" />
          <a href={`tel:${SITE_CONFIG.phones[0].tel}`} className="cta-call-btn">
            <Phone size={18} />
            <span>Call Now</span>
          </a>
        </div>
      </div>
    </section>
  );
}
