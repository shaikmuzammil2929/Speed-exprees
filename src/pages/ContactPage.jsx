import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Phone, MessageCircle, Clock, CheckCircle2 } from 'lucide-react';
import { SITE_CONFIG, getWhatsAppUrl } from '../data/siteConfig';
import { CATEGORIES } from '../data/categories';
import { COUNTRIES } from '../data/countries';
import { useDocumentTitle } from '../hooks/useScrollReveal';
import './Pages.css';

export default function ContactPage() {
  useDocumentTitle(
    'Contact Us | Small Express International Courier',
    'Contact Small Express in Begumpet, Hyderabad. Call +91 9703692326 or +91 9912000883 or chat on WhatsApp for free home pickup.'
  );

  const [form, setForm] = useState({
    name: '',
    phone: '',
    country: 'USA',
    category: 'Pickles',
    message: '',
  });
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) return;
    setSent(true);
    const msg = `Hello Small Express,\nName: ${form.name}\nPhone: ${form.phone}\nDestination: ${form.country}\nCategory: ${form.category}\nMessage: ${form.message || 'Please share courier rates and pickup timing.'}`;
    window.open(getWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
  }

  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <Link to="/" className="page-breadcrumb">
            <ArrowLeft size={16} /> Back to Home
          </Link>
          <h1>Contact Small Express</h1>
          <p>
            Reach out for free home pickup, international courier rates, and packing guidance in
            Hyderabad.
          </p>
        </div>
      </section>

      <section className="page-section">
        <div className="container contact-grid">
          <div className="contact-info-cards">
            <div className="contact-item-card">
              <span className="contact-item-icon">
                <MapPin size={22} />
              </span>
              <div>
                <h3>Office Address</h3>
                <p>{SITE_CONFIG.address.line1}</p>
                <p>{SITE_CONFIG.address.line2}</p>
                <p>{SITE_CONFIG.address.cityPin}</p>
                <a
                  href={SITE_CONFIG.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: 'var(--red)', fontWeight: 700, marginTop: '6px' }}
                >
                  Open in Google Maps →
                </a>
              </div>
            </div>

            <div className="contact-item-card">
              <span className="contact-item-icon">
                <Phone size={22} />
              </span>
              <div>
                <h3>Contact Numbers</h3>
                {SITE_CONFIG.phones.map((p) => (
                  <div key={p.tel} style={{ marginBottom: '6px' }}>
                    <span style={{ fontSize: '12.5px', color: 'var(--text-body)', fontWeight: 600 }}>
                      {p.label}:
                    </span>
                    <a href={`tel:${p.tel}`} style={{ fontWeight: 700, fontSize: '16px' }}>
                      {p.display}
                    </a>
                  </div>
                ))}
              </div>
            </div>

            <div className="contact-item-card">
              <span className="contact-item-icon" style={{ color: 'var(--whatsapp)' }}>
                <MessageCircle size={22} />
              </span>
              <div>
                <h3>WhatsApp Support</h3>
                <p style={{ marginBottom: '8px' }}>
                  Instant quote &amp; pickup scheduling on WhatsApp
                </p>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp"
                  style={{ display: 'inline-flex', padding: '9px 16px', fontSize: '14px' }}
                >
                  <MessageCircle size={16} /> Chat on WhatsApp
                </a>
              </div>
            </div>

            <div className="contact-item-card">
              <span className="contact-item-icon">
                <Clock size={22} />
              </span>
              <div>
                <h3>Service Hours</h3>
                <p>Monday – Sunday: 9:00 AM to 9:00 PM</p>
                <p>Free Home Pickup across Hyderabad</p>
              </div>
            </div>
          </div>

          <div className="info-card">
            <h2>Send an Enquiry</h2>
            {sent ? (
              <div style={{ textAlign: 'center', padding: '24px 8px' }}>
                <CheckCircle2 size={46} style={{ color: 'var(--whatsapp)', margin: '0 auto 10px' }} />
                <h3>Enquiry Prepared!</h3>
                <p style={{ color: 'var(--text-body)' }}>
                  Your enquiry has been opened in WhatsApp. You can also call us directly at{' '}
                  <a href={`tel:${SITE_CONFIG.phones[0].tel}`}>{SITE_CONFIG.phones[0].display}</a>.
                </p>
                <button
                  type="button"
                  className="btn-red"
                  style={{ padding: '10px 22px' }}
                  onClick={() => setSent(false)}
                >
                  Send Another Enquiry
                </button>
              </div>
            ) : (
              <form className="modal-form" onSubmit={handleSubmit}>
                <div className="modal-row-2">
                  <label className="modal-field">
                    <span>Full Name *</span>
                    <input
                      type="text"
                      required
                      placeholder="Your name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                  </label>
                  <label className="modal-field">
                    <span>Phone Number *</span>
                    <input
                      type="tel"
                      required
                      placeholder="+91 9XXXXXXXXX"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    />
                  </label>
                </div>

                <div className="modal-row-2">
                  <label className="modal-field">
                    <span>Destination Country</span>
                    <select
                      value={form.country}
                      onChange={(e) => setForm({ ...form, country: e.target.value })}
                    >
                      {COUNTRIES.map((c) => (
                        <option key={c.slug} value={c.name}>
                          {c.name}
                        </option>
                      ))}
                      <option value="Other">Other</option>
                    </select>
                  </label>
                  <label className="modal-field">
                    <span>Item Category</span>
                    <select
                      value={form.category}
                      onChange={(e) => setForm({ ...form, category: e.target.value })}
                    >
                      {CATEGORIES.map((c) => (
                        <option key={c.slug} value={c.name}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <label className="modal-field">
                  <span>Message / Pickup Details</span>
                  <textarea
                    rows={3}
                    placeholder="Share approximate weight, items, and pickup location in Hyderabad..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                  />
                </label>

                <button type="submit" className="btn-whatsapp" style={{ padding: '12px 18px' }}>
                  <MessageCircle size={18} /> Submit &amp; Open WhatsApp
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="container">
          <div className="map-embed-wrap">
            <iframe
              title="Small Express Begumpet Hyderabad Location"
              src="https://www.google.com/maps?q=Begumpet,Hyderabad,500016&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
