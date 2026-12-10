import { useState } from 'react';
import { X, ZoomIn, MapPin, Instagram, ExternalLink } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './GallerySection.css';

const GALLERY_ITEMS = [
  {
    src: '/assets/gallery/international-courier.jpg',
    title: 'International Courier Services',
    subtitle: 'Worldwide air & cargo parcel delivery',
  },
  {
    src: '/assets/gallery/domestic-courier.jpg',
    title: 'Domestic Courier Services',
    subtitle: 'Fast doorstep pickup & delivery',
  },
  {
    src: '/assets/gallery/express-delivery.jpg',
    title: 'Express Delivery',
    subtitle: 'Priority time-bound international transit',
  },
  {
    src: '/assets/gallery/document-courier.jpg',
    title: 'Document Courier',
    subtitle: 'Safe & trackable university & legal papers',
  },
  {
    src: '/assets/gallery/parcel-shipping.jpg',
    title: 'Parcel Shipping',
    subtitle: 'Secure multi-layer export packaging',
  },
  {
    src: '/assets/gallery/logistics-support.jpg',
    title: 'Logistics Support',
    subtitle: 'Customs documentation & end-to-end care',
  },
];

export default function GallerySection() {
  const [ref, isVisible] = useScrollReveal();
  const [activeItem, setActiveItem] = useState(null);

  return (
    <section
      ref={ref}
      id="gallery"
      className={`gallery-section reveal ${isVisible ? 'is-visible' : ''}`}
      aria-labelledby="gallery-heading"
    >
      <div className="container">
        <div className="gallery-header">
          <div className="category-eyebrow-row">
            <span className="category-line" aria-hidden="true" />
            <span className="category-eyebrow">Our Gallery</span>
            <span className="category-line" aria-hidden="true" />
          </div>
          <h2 id="gallery-heading">Small Express Operations &amp; Services Gallery</h2>
          <p>
            A glimpse into our international courier, parcel packing, express delivery, and
            logistics support.
          </p>
        </div>

        <div className="gallery-grid">
          {GALLERY_ITEMS.map((item, idx) => (
            <button
              key={item.src}
              type="button"
              className={`gallery-card ${isVisible ? 'card-visible' : ''}`}
              style={{ transitionDelay: `${Math.min(idx * 60, 360)}ms` }}
              onClick={() => setActiveItem(item)}
              aria-label={`View ${item.title}`}
            >
              <div className="gallery-img-wrap">
                <img src={item.src} alt={item.title} loading="lazy" />
                <span className="gallery-zoom-badge" aria-hidden="true">
                  <ZoomIn size={18} />
                </span>
              </div>
              <div className="gallery-caption">
                <h3>{item.title}</h3>
                <p>{item.subtitle}</p>
              </div>
            </button>
          ))}
        </div>

        {/* Location & Instagram QR Code Strip */}
        <div className="qr-strip">
          <div className="qr-card">
            <img
              src="/assets/qr/location-qr.png"
              alt="Scan QR code for Small Express Begumpet Hyderabad location"
              className="qr-code-img"
              loading="lazy"
            />
            <div className="qr-info">
              <span className="qr-badge">
                <MapPin size={14} /> Office Location Barcode
              </span>
              <h3>Scan for Google Maps Directions</h3>
              <p>{SITE_CONFIG.address.full}</p>
              <a
                href={SITE_CONFIG.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="qr-link"
              >
                Open in Google Maps <ExternalLink size={14} />
              </a>
            </div>
          </div>

          <div className="qr-card">
            <img
              src="/assets/qr/instagram-qr.png"
              alt="Scan QR code for Small Express Instagram @smallexpress2326"
              className="qr-code-img"
              loading="lazy"
            />
            <div className="qr-info">
              <span className="qr-badge qr-badge-ig">
                <Instagram size={14} /> @smallexpress2326
              </span>
              <h3>Follow Us on Instagram</h3>
              <p>Scan the QR code or click below for updates, packing demos, and courier offers.</p>
              <a
                href={SITE_CONFIG.socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="qr-link"
              >
                Open Instagram Profile <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeItem && (
        <div
          className="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setActiveItem(null)}
        >
          <div className="gallery-lightbox-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="gallery-lightbox-close"
              aria-label="Close image preview"
              onClick={() => setActiveItem(null)}
            >
              <X size={22} />
            </button>
            <img src={activeItem.src} alt={activeItem.title} />
            <div className="gallery-lightbox-caption">
              <h3>{activeItem.title}</h3>
              <p>{activeItem.subtitle}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
