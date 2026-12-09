import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, AlertTriangle, MessageCircle, Phone } from 'lucide-react';
import { getCountryBySlug, COUNTRIES } from '../data/countries';
import { SITE_CONFIG, getWhatsAppUrl } from '../data/siteConfig';
import CountryFlag from '../components/CountryFlag';
import CtaBanner from '../components/CtaBanner';
import { useDocumentTitle } from '../hooks/useScrollReveal';
import './Pages.css';

export default function CountryPage({ onOpenEnquiry }) {
  const { slug } = useParams();
  const country = getCountryBySlug(slug);

  useDocumentTitle(
    country ? `Courier to ${country.name} | Small Express` : 'Destination | Small Express',
    country ? country.description : 'International courier destination details.'
  );

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!country) {
    return (
      <main className="page-section">
        <div className="container" style={{ textAlign: 'center', padding: '40px 20px' }}>
          <h1>Destination Not Found</h1>
          <Link to="/countries" className="btn-red" style={{ padding: '10px 22px' }}>
            <ArrowLeft size={16} /> View All Countries
          </Link>
        </div>
      </main>
    );
  }

  const waMsg = `Hello Small Express, I would like to enquire about sending a courier parcel to ${country.name}. Please share rates and free pickup details.`;

  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <Link to="/countries" className="page-breadcrumb">
            <ArrowLeft size={16} /> Back to All Countries
          </Link>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <div className="country-page-flag" style={{ width: '72px', height: '48px' }}>
              <CountryFlag code={country.code} />
            </div>
            <div>
              <h1 style={{ marginBottom: '4px' }}>Courier Service to {country.name}</h1>
              <p>{country.description}</p>
            </div>
          </div>

          <div className="detail-cta-group">
            <button
              type="button"
              className="btn-red"
              onClick={() => onOpenEnquiry?.({ country: country.name })}
            >
              Get {country.name} Rate Quote
            </button>
            <a
              href={getWhatsAppUrl(waMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
            >
              <MessageCircle size={17} /> WhatsApp Enquiry
            </a>
            <a
              href={`tel:${SITE_CONFIG.phones[0].tel}`}
              className="btn-red"
              style={{ background: '#fff', color: 'var(--red)' }}
            >
              <Phone size={16} /> Call Now
            </a>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container cat-info-grid">
          <div className="info-card">
            <h2>Shipping Highlights for {country.name}</h2>
            <ul className="info-list">
              <li>
                <CheckCircle2 size={18} />
                <span>
                  <strong>Estimated Transit:</strong> {country.transitTime}
                </span>
              </li>
              <li>
                <CheckCircle2 size={18} />
                <span>
                  <strong>Rate Advantage:</strong> {country.startingNote}
                </span>
              </li>
              <li>
                <CheckCircle2 size={18} />
                <span>
                  <strong>Free Home Pickup:</strong> Available across Hyderabad
                </span>
              </li>
            </ul>

            <h3 style={{ marginTop: '22px' }}>Frequently Sent Items to {country.name}</h3>
            <div className="pill-tags">
              {country.popularItems.map((item) => (
                <span key={item} className="pill-tag">
                  {item}
                </span>
              ))}
            </div>

            <div className="restriction-box">
              <AlertTriangle size={20} />
              <div>
                <strong>Customs Note:</strong> {country.customsTips}
              </div>
            </div>
          </div>

          <div className="info-card">
            <h3>Other Destinations</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {COUNTRIES.filter((c) => c.slug !== country.slug).map((c) => (
                <Link
                  key={c.slug}
                  to={`/countries/${c.slug}`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '10px 12px',
                    borderRadius: '12px',
                    background: 'var(--light-blue)',
                    textDecoration: 'none',
                    color: 'var(--navy-text)',
                    fontWeight: 700,
                  }}
                >
                  <div style={{ width: '38px', height: '26px', borderRadius: '4px', overflow: 'hidden' }}>
                    <CountryFlag code={c.code} />
                  </div>
                  <span>{c.name}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </main>
  );
}
