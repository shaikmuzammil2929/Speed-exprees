import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowLeft, Phone, MessageCircle } from 'lucide-react';
import BenefitsSection from '../components/BenefitsSection';
import CtaBanner from '../components/CtaBanner';
import { SITE_CONFIG, getWhatsAppUrl } from '../data/siteConfig';
import { useDocumentTitle } from '../hooks/useScrollReveal';
import './Pages.css';

export default function AboutPage({ onOpenEnquiry }) {
  useDocumentTitle(
    'About Us | Small Express International Courier',
    'Learn about Small Express in Begumpet, Hyderabad — your trusted partner for low-cost international courier and cargo services.'
  );

  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <Link to="/" className="page-breadcrumb">
            <ArrowLeft size={16} /> Back to Home
          </Link>
          <h1>About Small Express</h1>
          <p>
            Your trusted international courier box and cargo partner in Begumpet, Hyderabad,
            connecting families and businesses to destinations worldwide.
          </p>
        </div>
      </section>

      <section className="page-section">
        <div className="container cat-info-grid">
          <div className="info-card">
            <h2>Reliable, Low-Cost &amp; Fast International Delivery</h2>
            <p style={{ color: 'var(--text-body)', marginTop: 0 }}>
              Small Express provides dependable international courier and cargo services tailored for
              NRI families, students, and businesses. From homemade pickles, sweets, and spice
              powders to books, documents, clothing, and household goods, we ensure every parcel is
              packed safely and delivered on time.
            </p>
            <ul className="info-list">
              <li>
                <CheckCircle2 size={18} />
                <span>Free doorstep home pickup across Hyderabad</span>
              </li>
              <li>
                <CheckCircle2 size={18} />
                <span>Professional export-grade vacuum &amp; leak-proof packing</span>
              </li>
              <li>
                <CheckCircle2 size={18} />
                <span>Lowest cost per-kg slabs for 5kg, 10kg, 20kg+ boxes</span>
              </li>
              <li>
                <CheckCircle2 size={18} />
                <span>Clear customs documentation &amp; tracking support</span>
              </li>
            </ul>

            <div className="detail-cta-group">
              <button
                type="button"
                className="btn-red"
                onClick={() => onOpenEnquiry()}
              >
                Request Free Pickup
              </button>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
              >
                <MessageCircle size={17} /> Chat on WhatsApp
              </a>
              <a href={`tel:${SITE_CONFIG.phones[0].tel}`} className="btn-red">
                <Phone size={16} /> Call Now
              </a>
            </div>
          </div>

          <div className="info-card">
            <img
              src="/assets/about/storefront.png"
              alt="Small Express Courier Office"
              style={{
                width: '100%',
                borderRadius: '14px',
                marginBottom: '16px',
                objectFit: 'cover',
              }}
            />
            <h3>Visit Our Hyderabad Desk</h3>
            <p style={{ margin: '0 0 10px', fontSize: '14.5px', color: 'var(--text-body)' }}>
              {SITE_CONFIG.address.full}
            </p>
            {SITE_CONFIG.phones.map((p) => (
              <a
                key={p.tel}
                href={`tel:${p.tel}`}
                style={{
                  display: 'block',
                  fontWeight: 700,
                  color: 'var(--navy)',
                  textDecoration: 'none',
                  marginBottom: '4px',
                }}
              >
                {p.display}
              </a>
            ))}
          </div>
        </div>
      </section>

      <BenefitsSection />
      <CtaBanner />
    </main>
  );
}
