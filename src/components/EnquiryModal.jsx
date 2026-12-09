import { useState, useEffect } from 'react';
import { X, MessageCircle, Phone, CheckCircle2 } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { COUNTRIES } from '../data/countries';
import { SITE_CONFIG, getWhatsAppUrl } from '../data/siteConfig';
import './EnquiryModal.css';

export default function EnquiryModal({
  isOpen,
  onClose,
  initialCategory = '',
  initialCountry = '',
}) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    category: initialCategory || 'Pickles',
    country: initialCountry || 'USA',
    weight: '',
    notes: '',
  });
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      category: initialCategory || prev.category,
      country: initialCountry || prev.country,
    }));
  }, [initialCategory, initialCountry]);

  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === 'Escape' && isOpen) onClose();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      setError('Please enter your name and phone number.');
      return;
    }
    setError('');
    setSubmitted(true);

    const msg = `Hello Small Express, I would like a quote for international courier.\nName: ${form.name}\nPhone: ${form.phone}\nCategory: ${form.category}\nDestination: ${form.country}${form.weight ? `\nApprox Weight: ${form.weight}` : ''}${form.notes ? `\nDetails: ${form.notes}` : ''}`;
    window.open(getWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
  }

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
      onClick={onClose}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close-btn"
          aria-label="Close popup"
          onClick={onClose}
        >
          <X size={20} />
        </button>

        <div className="modal-header">
          <span className="modal-tag">Free Home Pickup in Hyderabad</span>
          <h3 id="enquiry-modal-title">Get Quick Courier Quote</h3>
          <p>Lowest cost &amp; fast international delivery to USA, UK, Canada, Germany, NZ &amp; Australia.</p>
        </div>

        {submitted ? (
          <div className="modal-success">
            <CheckCircle2 size={46} className="modal-success-icon" />
            <h4>Enquiry Ready on WhatsApp!</h4>
            <p>
              If WhatsApp did not open automatically, click below or call us directly at{' '}
              <a href={`tel:${SITE_CONFIG.phones[0].tel}`}>{SITE_CONFIG.phones[0].display}</a>.
            </p>
            <button
              type="button"
              className="btn-red modal-reset-btn"
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
            >
              Done
            </button>
          </div>
        ) : (
          <form className="modal-form" onSubmit={handleSubmit}>
            {error && <div className="modal-error">{error}</div>}

            <div className="modal-row-2">
              <label className="modal-field">
                <span>Your Name *</span>
                <input
                  type="text"
                  placeholder="Enter full name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
              </label>

              <label className="modal-field">
                <span>Phone / WhatsApp *</span>
                <input
                  type="tel"
                  placeholder="+91 9XXXXXXXXX"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  required
                />
              </label>
            </div>

            <div className="modal-row-2">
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
                  <option value="Other Country">Other Country</option>
                </select>
              </label>
            </div>

            <label className="modal-field">
              <span>Approximate Weight (optional)</span>
              <input
                type="text"
                placeholder="e.g., 5 kg, 10 kg, 20 kg"
                value={form.weight}
                onChange={(e) => setForm({ ...form, weight: e.target.value })}
              />
            </label>

            <label className="modal-field">
              <span>Pickup Area / Item Notes</span>
              <textarea
                rows={2}
                placeholder="Pickup locality in Hyderabad & items to send..."
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
              />
            </label>

            <div className="modal-actions">
              <button type="submit" className="btn-whatsapp modal-submit-btn">
                <MessageCircle size={18} />
                <span>Send Enquiry via WhatsApp</span>
              </button>
              <a href={`tel:${SITE_CONFIG.phones[0].tel}`} className="btn-red modal-call-btn">
                <Phone size={17} />
                <span>Call Now</span>
              </a>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
